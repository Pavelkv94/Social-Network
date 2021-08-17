
import { ChatMessageAPIType } from "../components/Dialogs/Chat/Chat";

export type StatusType = 'pending' | 'ready' | 'error'

type MessagesReceivedSubscriberType = (messages: ChatMessageAPIType[]) => void
type StatusChangedSubscriberType = (status: StatusType) => void

type EventsNames = 'messages-received' | 'status-changed'

const subscribers = {
    'messages-received': [] as MessagesReceivedSubscriberType[],
    'status-changed': [] as StatusChangedSubscriberType[]
}

let socket: WebSocket | null;

//событие когда канал закрылся и делаем реконнект
const closeHandler = () => {
    setTimeout(() => {
        createSocket();
    }, 3000);
}
//событие когда ошибка
const errorHandler = () => {
    notyfySubscribersAboutStatus('error')
    console.log('Error, refresh Page')
}

const messageHandler = (e: MessageEvent) => {
    //распарсим наши сообщения и засунем в subscribers
    const newMessages = JSON.parse(e.data);
    subscribers['messages-received'].forEach(s => s(newMessages))
}
//событие когда канал открылся
const openHandler = () => {
    notyfySubscribersAboutStatus('ready')
}

//выносим одинаковые строки кода в одну функцию зачистки
const cleanUp = () => {
    socket?.removeEventListener('close', closeHandler);
    socket?.removeEventListener('message', messageHandler)
    socket?.removeEventListener('open', openHandler)
    socket?.removeEventListener('error', errorHandler)
}
//уведомляем подписчика
const notyfySubscribersAboutStatus = (status: StatusType) => {
    subscribers['status-changed'].forEach(s => s(status))
}

function createSocket() {
    //если вебсокет уже был то перед тем как делать новйы делаем отписку(делаем cleanup)
    if (socket !== null) {
        //отписываемся
        cleanUp();
        //закрываем вебсокет
        socket?.close()
    }
    socket = new WebSocket("wss://social-network.samuraijs.com/handlers/ChatHandler.ashx")

    notyfySubscribersAboutStatus('pending');

    //это событие срабатывает если сокет закрывается(падает инет) и мы можем сделать реконнект
    socket?.addEventListener('close', closeHandler)
    socket?.addEventListener('message', messageHandler)
    socket?.addEventListener('open', openHandler)
    socket?.addEventListener('error', errorHandler)

}


export const chatAPI = {
    //подписаться на новые сообщения
    subscribe(eventName: EventsNames, callback: MessagesReceivedSubscriberType | StatusChangedSubscriberType | null) {

        //@ts-ignore
        subscribers[eventName].push(callback);
        //вернем функцию которую если вызвать то мы отпишемся(unsubscribe)
        //значит отфильтруем наши subscribers и оставим только те которые подписаны
        return () => {
            //@ts-ignore
            subscribers[eventName] = subscribers[eventName].filter(s => s !== callback)
        }
    },
    //та же самая фкнцкия отписки (2й вариант)
    unSubscribe(eventName: EventsNames, callback: MessagesReceivedSubscriberType | StatusChangedSubscriberType | null) {
        //@ts-ignore
        subscribers[eventName] = subscribers[eventName].filter(s => s !== callback)
    },
    sendMessage(message: string) {
        socket?.send(message)
    },
    //создаем метод для создания Ws тоннеля
    start() {
        createSocket()
    },
    //создаем метод для закрытия Ws тоннеля и отписки
    stop() {
        subscribers['messages-received'] = [];
        subscribers['status-changed'] = [];
        cleanUp();
        socket?.close()

    }
}