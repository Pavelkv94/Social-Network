import { message, notification } from 'antd';
import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { ChatMessageType } from '../../../redux/chat-reducer';
import { ReduxStateType } from '../../../redux/redux-store';


export const Notify = () => {
    const messages = useSelector<ReduxStateType, ChatMessageType[]>(state => state.chat.messages)
    const userId = useSelector<ReduxStateType, number | null>(state => state.auth.id)

    const openNotification = (placement: any) => {
        notification.info({
            message: `New Message`,
            description: messages[messages.length - 1].message,
            placement,

        });
    };
    useEffect(() => {
        messages[messages.length - 1].userId !== userId &&
            openNotification('bottomRight')
    }, [messages])
    return (<>

    </>)
}