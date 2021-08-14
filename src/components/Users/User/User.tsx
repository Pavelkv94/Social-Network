import { UserOfSearchType } from '../../../redux/usersReducer';
import profileLogo from '../../../assets/images/profileLogo.png'
import style from './User.module.css'
import { NavLink } from 'react-router-dom';
import React from 'react';
import { Avatar, Button } from 'antd';
import { UserOutlined } from '@ant-design/icons';

type UserPropsType = {
    user: UserOfSearchType
    followingProgress: Array<number | null>
    followThunkCreator: (userId: number) => void
    unFollowThunkCreator: (userId: number) => void

}
export const colorArray = ['silver', 'darkorange', 'greenyellow', 'deepskyblue', 'teal', 'orange', 'brown', 'cornflowerblue', 'orangered', 'darkcyan', 'indigo'];

export const User = React.memo((props: UserPropsType) => {


    let u = props.user;
    return (<div key={u.id} className={style.userInfo}>

        <div>
            <NavLink to={`/profile/${u.id}`}>
                {u.photos.small != null
                    ? <Avatar size={128} src={u.photos.small} />
                    // <img src={u.photos.small} alt="avatar" className={style.userLogo} />
                    : <Avatar size={128} icon={<UserOutlined />} style={{ backgroundColor: colorArray[Math.floor(Math.random() * 10)] }} />}

                {/* <img src={u.photos.small != null ? u.photos.small : profileLogo} alt="avatar" className={style.userLogo} /> */}
            </NavLink>
        </div>

        <b>{u.name}</b>
        <div>{u.status !== null && u.status.substr(0, 25)}</div>

        <div>
            {u.followed
                ? <Button
                    disabled={props.followingProgress.some(id => id === u.id)}
                    onClick={() => {
                        props.unFollowThunkCreator(u.id)

                    }}>UNFOLLOW</Button>
                : <Button
                    type="primary"
                    disabled={props.followingProgress.some(id => id === u.id)}
                    onClick={() => {
                        props.followThunkCreator(u.id)
                    }}>FOLLOW</Button>
            }
        </div>


    </div>)
})







