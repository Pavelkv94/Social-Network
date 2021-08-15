import React from 'react';
import d from "./Chat.module.css"


type AddMessageFormType = {

}


export const AddMessageForm: React.FC<AddMessageFormType> = React.memo((props) => {

    return (
        <div className={d.dialogs}>
            <div>
                <textarea ></textarea>
            </div>

            <div>
                <button>send</button>
            </div>


        </div>
    )
})

