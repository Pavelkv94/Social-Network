import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { StatusType } from '../../../api/chat-api';
import { startMessagesListening, stopMessagesListening } from '../../../redux/chat-reducer';
import { ReduxStateType } from '../../../redux/redux-store';
import { AddMessageForm } from './AddMessageForm';
import d from "./Chat.module.css"
import { Messages } from './Messages';

type ChatType = {

}
export type ChatMessageAPIType = {
    message: string
    photo: string
    userId: number
    userName: string
}


export const Chat: React.FC<ChatType> = React.memo((props) => {

    const dispatch = useDispatch();
    const status = useSelector<ReduxStateType, StatusType>(state => state.chat.status)

    useEffect(() => {
        dispatch(startMessagesListening())
        //Делаем отписку
        return () => {
            //!error не срабатывает chatAPI.stop()
            dispatch(stopMessagesListening());
        }
    }, [])


    return (
        <div className={d.chatContainer}>
            {status === 'error'
                && <div>Some Error occuped. Please refresh your page.</div>
            }
            <>
                <Messages />
                <AddMessageForm />
            </>


        </div>
    )
})

