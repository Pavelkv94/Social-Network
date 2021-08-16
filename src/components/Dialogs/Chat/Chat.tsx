import React, { useEffect, useState } from 'react';
import { AddMessageForm } from './AddMessageForm';
import d from "./Chat.module.css"
import { Messages } from './Messages';

type ChatType = {

}
export type ChatMessageType = {
    message: string
    photo: string
    userId: number
    userName: string
}


export const Chat: React.FC<ChatType> = React.memo((props) => {
    //создаем вебсокет(изначально пустой)
    //const [socket, setSocket] = useState<WebSocket | null>(null)
    let socket = new WebSocket("wss://social-network.samuraijs.com/handlers/ChatHandler.ashx")
    //сетаем вебсокет в стейт
    useEffect(() => {
        let socket: WebSocket;
        const closeHandler = () => {
            setTimeout(() => {
                createSocket();
            }, 3000);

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
        }
        createSocket();
    }, [])




    return (
        <div className={d.chatContainer}>
            <Messages socket={socket} />
            <AddMessageForm socket={socket} />

        </div>
    )
})

