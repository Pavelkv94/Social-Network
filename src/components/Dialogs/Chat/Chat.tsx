import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { startMessagesListening, stopMessagesListening } from '../../../redux/dialogsReducer';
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

    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(startMessagesListening())
        //Делаем отписку
        return ()=>{
            dispatch(stopMessagesListening())
        }
    }, [])




    return (
        <div className={d.chatContainer}>
            <Messages />
            <AddMessageForm />

        </div>
    )
})

