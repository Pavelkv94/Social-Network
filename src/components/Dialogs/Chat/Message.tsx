import Avatar from 'antd/lib/avatar/avatar';
import React from 'react';
import d from "./Chat.module.css"
import { UserOutlined } from '@ant-design/icons';
import { ChatMessageAPIType } from './Chat';
import { NavLink } from 'react-router-dom';

type MessageType = {
    user: ChatMessageAPIType

}


export const Message: React.FC<MessageType> = React.memo((props) => {

    return (
        <div className={d.message}>
            <NavLink to={`/profile/${props.user.userId}`}>  <Avatar icon={<UserOutlined />} src={props.user.photo} size={40} /></NavLink>
            <div className={d.messageContent}>
                <div className={d.userName}>{props.user.userName}</div>
                <div>{props.user.message}</div>
            </div>
            <hr />
        </div>
    )
})
