import React, { useEffect, useState } from 'react';
import d from "./Chat.module.css"



type AddMessageFormType = {

}


export const AddMessageForm: React.FC<{ socket: WebSocket | null }> = React.memo(({ socket }) => {
    const [message, setMessage] = useState("")
    const [readyStatus, setReadyStatus] = useState<"pending" | "ready">('pending')

    useEffect(() => {


        let openHandler = () => {
            setReadyStatus("ready")
        }
        socket?.addEventListener('open', openHandler)
        //возвращаем функцию cleanup
        return () => {
            //делаем отписку
            socket?.removeEventListener('open', openHandler)
        }
    }, [socket])

    const sendMessage = () => {
        if (!message) {
            return
        }
        socket?.send(message)
        setMessage("")
    }
    return (
        <div className={d.dialogs}>
            <div>
                <textarea onChange={(e) => { setMessage(e.currentTarget.value) }}></textarea>
            </div>

            <div>
                <button disabled={socket == null || readyStatus !== "ready"} onClick={sendMessage}>send</button>
            </div>


        </div>
    )
})

