import { Layout, Menu } from 'antd';
import {
    UserOutlined,
    MessageOutlined,
    UsergroupDeleteOutlined,
    NotificationOutlined,
    HeartOutlined,
} from '@ant-design/icons';
import React from 'react';
import { NavLink } from 'react-router-dom';
import classes from './Navbar.module.css'
import { useSelector } from 'react-redux';
import { ReduxStateType } from '../../redux/redux-store';


export const Navbar = React.memo(() => {
    const isAuth = useSelector<ReduxStateType, boolean>(state => state.auth.isAuth)

    return (<>
        <div className={classes.empty}></div>
        {isAuth && <Menu theme="dark" mode="inline" defaultSelectedKeys={['1']}>
            <Menu.Item key="1" icon={<UserOutlined />}>
                <NavLink to="/profile" > Profile</NavLink>
            </Menu.Item>
            <Menu.Item key="2" icon={<MessageOutlined />}>
                <NavLink to="/dialogs" >Messages</NavLink>
            </Menu.Item>
            <Menu.Item key="3" icon={<UsergroupDeleteOutlined />}>
                <NavLink to="/users" >People</NavLink>
            </Menu.Item>
            <Menu.Item key="4" icon={<NotificationOutlined />}>
                <NavLink to="/news" >News</NavLink>
            </Menu.Item>
            <Menu.Item key="5" icon={<HeartOutlined />}>
                <NavLink to="/music" >Music</NavLink>
            </Menu.Item>

        </Menu>}

    </>
        // <nav className={classes.nav} >
        //     <div className={classes.item} ><NavLink to="/profile" activeClassName={classes.active}> Profile</NavLink></div>
        //     <div className={classes.item}><NavLink to="/dialogs" activeClassName={classes.active}>Messages</NavLink></div>
        //     <div className={classes.item}><NavLink to="/news" activeClassName={classes.active}>News</NavLink></div>
        //     <div className={classes.item}><NavLink to="/music" activeClassName={classes.active}>Music</NavLink></div>
        //     <br />
        //     <div className={classes.item}><NavLink to="/users" activeClassName={classes.active}>Users</NavLink></div>
        //     <br />
        //     <div className={classes.item}><NavLink to="/setting" activeClassName={classes.active}>Setting</NavLink></div>
        // </nav >
    )
})