import React from 'react';
import { NavLink } from 'react-router-dom';
import hed from './Header.module.css';
import { HeaderPropsType } from './HeaderContainer';

export const Header = React.memo((props: HeaderPropsType) => {
    return (
        <header className={hed.header}>
            <img src="https://i.ibb.co/yV486Q1/logo.png" alt="Logo" />
            <span className={hed.title}>Free Land</span>

            <div className={hed.loginBlock}>
                {props.isAuth
                    ? <div>{props.email} - <button onClick={props.logout}>LogOut</button></div> :
                    <NavLink to='/login'>Login</NavLink>}
            </div>
        </header>)
})


