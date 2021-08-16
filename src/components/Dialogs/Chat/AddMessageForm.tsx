import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { sendMessage } from '../../../redux/dialogsReducer';
import d from "./Chat.module.css"

export const AddMessageForm: React.FC = React.memo(() => {
    const [message, setMessage] = useState("")
    // const [readyStatus, setReadyStatus] = useState<"pending" | "ready">('pending')

    const dispatch = useDispatch();

    const sendMessageHandler = () => {
        if (!message) {
            return
        }
        dispatch(sendMessage(message))
        setMessage("")
    }
    return (
        <div className={d.dialogs}>
            <div>
                <textarea onChange={(e) => { setMessage(e.currentTarget.value) }}></textarea>
            </div>

            <div>
                <button disabled={false} onClick={sendMessageHandler}>send</button>
            </div>


        </div>
    )
})

