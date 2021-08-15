import React, { useEffect } from 'react';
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

   

    return (
        <div className={d.chatContainer}>
            <Messages />
            <AddMessageForm />

        </div>
    )
})

