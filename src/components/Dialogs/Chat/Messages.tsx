import React, { useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import { ChatMessageType } from '../../../redux/chat-reducer';
import { ReduxStateType } from '../../../redux/redux-store';
import d from "./Chat.module.css"
import { Message } from './Message';


export const Messages: React.FC<{}> = React.memo(() => {

    const messages = useSelector<ReduxStateType, ChatMessageType[]>(state => state.chat.messages)
    //делаем перемотку скролл
    const messagesAnchorRef = useRef<HTMLDivElement>(null);
    //делаем так чтобы если мы не внизу скролла автоскролл не срабатывает
    const [isAutoScroll, setIsAutoScroll] = useState(false)
    //делаем так чтобы если мы не внизу скролла автоскролл не срабатывает
    const scrollHandler = (e: React.UIEvent<HTMLDivElement, UIEvent>) => {
        const element = e.currentTarget;
        if (Math.abs((element.scrollHeight - element.scrollTop) - element.clientHeight) < 300) {
            !isAutoScroll && setIsAutoScroll(true)
        } else {
            isAutoScroll && setIsAutoScroll(false)
        }
    }
    //при получении новых сообщений будем перематыватсья вниз
    useEffect(() => {
        if (isAutoScroll) {
            messagesAnchorRef.current?.scrollIntoView({ behavior: "smooth" })
        }

    }, [messages])

    return (
        <div className={d.messagesContainer} onScroll={scrollHandler}>
            {messages.map((m) => <Message message={m} key={m.id} />)}

            <div ref={messagesAnchorRef}></div>
        </div>
    )
})
