import { Button } from 'antd';
import React, { KeyboardEventHandler, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { StatusType } from '../../../api/chat-api';
import { sendMessage } from '../../../redux/chat-reducer';
import { ReduxStateType } from '../../../redux/redux-store';
import d from "./Chat.module.css"

const emoji = require("emoji-dictionary");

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
        setMessage("")
    }
    // useEffect(() => {

    // }, [message])
    //@ts-ignore
    const onKeyPressHandler = (e: KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.charCode === 13) {
            dispatch(sendMessage(e.currentTarget.value))
            setMessage("")
        }
    }
    return (
        <div className={d.addMessage}>
            <div>
                <textarea onChange={(e) => { setMessage(e.currentTarget.value) }} placeholder="Enter your message..." onKeyPress={onKeyPressHandler} value={message}></textarea>
            </div>

            <div className={d.sendBlock}>
                <Button type="primary" onClick={sendMessageHandler} disabled={status !== 'ready'}>Send</Button>
                {/* <button disabled={status !== 'ready'} onClick={sendMessageHandler}>send</button> */}
                <div className={d.emojiBlock}>
                    {emoji.unicode.map((m: any) => <div className={d.smile} onClick={() => setMessage(message+m)}>{m}</div>)}
                </div>
            </div>


        </div>
    )
})

