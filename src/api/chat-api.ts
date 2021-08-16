import { ChatMessageType } from "../components/Dialogs/Chat/Chat";
import { ProfileDataType } from "../redux/profileReducer";
import { PhotosType } from "../redux/usersReducer";
import { APIResponseType, instance } from "./api";

type SubscriberType = (messages: ChatMessageType[]) => void

let subscribers = [] as SubscriberType[]

let socket: WebSocket | null;

const closeHandler = () => {
    setTimeout(() => {
        createSocket();
    }, 3000);
}

const messageHandler = (e: MessageEvent) => {
    //распарсим наши сообщения и засунем в subscribers
    const newMessages = JSON.parse(e.data);
    subscribers.forEach(s => s(newMessages))
}


function createSocket() {
    //если вебсокет уже был то перед тем как делать новйы делаем отписку(делаем cleanup)
    if (socket !== null) {
        //отписываемся
        socket?.removeEventListener('close', closeHandler);
        //закрываем вебсокет
        socket?.close()
    }
    socket = new WebSocket("wss://social-network.samuraijs.com/handlers/ChatHandler.ashx")

    //это событие срабатывает если сокет закрывается(падает инет) и мы можем сделать реконнект
    socket?.addEventListener('close', closeHandler)
    socket?.addEventListener('message', messageHandler)
}


export const chatAPI = {
    //подписаться на новые сообщения
    subscribe(callback: SubscriberType) {
        subscribers.push(callback);
        //вернем функцию которую если вызвать то мы отпишемся(unsubscribe)
        //значит отфильтруем наши subscribers и оставим только те которые подписаны
        return () => {
            subscribers = subscribers.filter(s => s !== callback)
        }
    },
    //та же самая фкнцкия отписки (2й вариант)
    unSubscribe(callback: SubscriberType) {
        subscribers = subscribers.filter(s => s !== callback)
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
        subscribers = [];
        socket?.removeEventListener('close', closeHandler);
        socket?.removeEventListener('message', messageHandler);
        socket?.close()

    }
}