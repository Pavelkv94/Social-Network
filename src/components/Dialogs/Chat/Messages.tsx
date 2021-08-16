import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { ReduxStateType } from '../../../redux/redux-store';
import { ChatMessageType } from './Chat';
import d from "./Chat.module.css"
import { Message } from './Message';

export const Messages: React.FC = React.memo(() => {

    const messages = useSelector<ReduxStateType, ChatMessageType[]>(state => state.dialogsPage.messages)

    return (
        <div className={d.messagesContainer}>
            {messages.map((m: ChatMessageType) => <Message message={m} key={m.userId} />)}

        </div>
    )
})
