import React, { useEffect, useState } from 'react';
import { ChatMessageType } from './Chat';
import d from "./Chat.module.css"
import { Message } from './Message';

type MessagesType = {

}
export const socket = new WebSocket("wss://social-network.samuraijs.com/handlers/ChatHandler.ashx");

export const Messages: React.FC<MessagesType> = React.memo((props) => {

    const [messages, setMessages] = useState<ChatMessageType[]>([])

    useEffect(() => {
       
        socket.onmessage = function (e: MessageEvent) {
            let newMessages = JSON.parse(e.data)
            setMessages((prevMessages) => [...prevMessages, ...newMessages])
        }
    }, [])

    const sendMessage = () => {

    }
    return (
        <div className={d.messagesContainer}>
            {messages.map((m: ChatMessageType) => <Message message={m} key={m.userId} />)}

        </div>
    )
})
