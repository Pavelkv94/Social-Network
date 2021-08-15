import React from "react"
import s from "./Music.module.css"


export const Music = React.memo((props: any) => {
    return (
        <div>
            Music
            <audio src="" controls className={s.player} />
        </div>
    )
})