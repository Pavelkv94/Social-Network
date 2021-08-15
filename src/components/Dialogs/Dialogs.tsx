import React from 'react';
import { useSelector } from 'react-redux';
import { Redirect } from 'react-router-dom';
import { UserMessageType, UserType } from '../../redux/dialogsReducer';
import { ReduxStateType } from '../../redux/redux-store';
import { Chat } from './Chat/Chat';
import d from "./Dialogs.module.css"

export type DialogsType = {

}


const Dialogs: React.FC<DialogsType> = React.memo((props) => {
    const isAuth = useSelector<ReduxStateType, boolean>(state => state.auth.isAuth)

    if (!isAuth) {
        return <Redirect to="/login" />
    }

    return (
        <div className={d.dialogs}>
            Dialogs
            <Chat />
        </div>
    )
})

export default Dialogs