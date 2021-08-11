import React from "react"
import d from "./../Dialogs.module.css"


export type MessageType = {
    mes: string
}

export const Message = React.memo((props: MessageType) => {
    return (
        <div className={d.message}>{props.mes}</div>
    )
})

