import React, { useState } from 'react';
import d from "./Chat.module.css"
import { socket } from './Messages';


type AddMessageFormType = {

}


export const AddMessageForm: React.FC<AddMessageFormType> = React.memo((props) => {
    let [message, setMessage] = useState("")

    const sendMessage = () => {
        if (!message) {
            return
        }
        socket.send(message)
        setMessage("")
    }
    return (
        <div className={d.dialogs}>
            <div>
                <textarea onChange={(e) => { setMessage(e.currentTarget.value) }}></textarea>
            </div>

            <div>
                <button onClick={sendMessage}>send</button>
            </div>


        </div>
    )
})

