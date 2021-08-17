import { notification } from 'antd';
import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { ChatMessageType } from '../../../redux/chat-reducer';
import { ReduxStateType } from '../../../redux/redux-store';


export const Notify = () => {
    const messages = useSelector<ReduxStateType, ChatMessageType[]>(state => state.chat.messages)

    const openNotification = (placement: any) => {
        notification.info({
            message: `New Message`,
            placement,
        });
    };
    useEffect(() => {
        openNotification('bottomRight')
    }, [messages])
    return (<>

    </>)
}