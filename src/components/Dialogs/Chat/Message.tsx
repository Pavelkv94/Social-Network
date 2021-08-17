import Avatar from 'antd/lib/avatar/avatar';
import React from 'react';
import d from "./Chat.module.css"
import { UserOutlined } from '@ant-design/icons';
import { ChatMessageAPIType } from './Chat';

type MessageType = {
    message: ChatMessageAPIType
}


export const Message: React.FC<MessageType> = React.memo((props) => {

    console.log("messages")

    return (
        <div className={d.message}>
            <Avatar icon={<UserOutlined />} src={props.message.photo} />
            <div>{props.message.userName}</div>
            <div>{props.message.message}</div>
            <hr />
        </div>
    )
})
