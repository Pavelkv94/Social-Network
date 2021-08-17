import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { StatusType } from '../../../api/chat-api';
import { sendMessage } from '../../../redux/chat-reducer';
import { ReduxStateType } from '../../../redux/redux-store';
import d from "./Chat.module.css"

export const AddMessageForm: React.FC = React.memo(() => {
    const [message, setMessage] = useState("")
    // const [readyStatus, setReadyStatus] = useState<"pending" | "ready">('pending')

    const dispatch = useDispatch();

    const status = useSelector<ReduxStateType, StatusType>(state => state.chat.status)
    const sendMessageHandler = () => {
        if (!message) {
            return
        }
        dispatch(sendMessage(message))
        setMessage('')
    }
    return (
        <div className={d.addMessage}>
            <div>
                <textarea onChange={(e) => { setMessage(e.currentTarget.value) }}></textarea>
            </div>

            <div>
                <button disabled={status !== 'ready'} onClick={sendMessageHandler}>send</button>
            </div>


        </div>
    )
})

