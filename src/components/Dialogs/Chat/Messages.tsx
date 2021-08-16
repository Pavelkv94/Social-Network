import React, { useEffect, useState } from 'react';
import { ChatMessageType } from './Chat';
import d from "./Chat.module.css"
import { Message } from './Message';

export const Messages: React.FC<{ socket: WebSocket | null }> = React.memo(({ socket }) => {

    const [messages, setMessages] = useState<ChatMessageType[]>([])

    useEffect(() => {

        let messageHandler = (e: MessageEvent) => {
            console.log(e.data)
            let newMessages = JSON.parse(e.data);
            setMessages((prevMessages) => [...prevMessages, ...newMessages])
        }

        socket?.addEventListener('message', messageHandler)
//возвращаем функцию cleanup
        return () => {
            socket?.removeEventListener('message', messageHandler)
        }
    }, [socket])


    return (
        <div className={d.messagesContainer}>
            {messages.map((m: ChatMessageType) => <Message message={m} key={m.userId} />)}

        </div>
    )
})
