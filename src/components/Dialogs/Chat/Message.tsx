import Avatar from 'antd/lib/avatar/avatar';
import React from 'react';
import d from "./Chat.module.css"
import { UserOutlined } from '@ant-design/icons';

type MessageType = {

}


export const Message: React.FC<MessageType> = React.memo((props) => {
    const message: any = [];
    return (
        <div className={d.message}>
            <Avatar icon={<UserOutlined />} />
            sss
            <hr />
        </div>
    )
})
