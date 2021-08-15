import React from 'react';
import d from "./Chat.module.css"
import { Message } from './Message';

type MessagesType = {

}


export const Messages: React.FC<MessagesType> = React.memo((props) => {
    const messages: any = [1,2,3,4,5,6,7,8,9];
    return (
        <div className={d.messagesContainer}>
            {messages.map((m: any) => <Message />)}

        </div>
    )
})
