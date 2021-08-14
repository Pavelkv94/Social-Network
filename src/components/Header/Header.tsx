import React from 'react';
import { NavLink } from 'react-router-dom';
import s from './Header.module.css';
import { HeaderPropsType } from './HeaderContainer';
import { Button, Col, Layout, Row } from 'antd';
import {
    MenuUnfoldOutlined,
    MenuFoldOutlined,
    UserOutlined,
    PoweroffOutlined
} from '@ant-design/icons';
import { useSelector } from 'react-redux';
import { ReduxStateType } from '../../redux/redux-store';
import Avatar from 'antd/lib/avatar/avatar';

const { Header } = Layout;

export const AppHeader = React.memo((props: HeaderPropsType) => {

    const avatarSrc = useSelector<ReduxStateType, string | undefined>(state => state.profilePage.profileData?.photos.small)
    const isAuth = useSelector<ReduxStateType, boolean>(state => state.auth.isAuth)

    return (
        <Header className="site-layout-background" style={{ padding: 0 }}>
            <Row>
                <Col span={2}>
                    {React.createElement(props.collapsed ? MenuUnfoldOutlined : MenuFoldOutlined, {
                        className: 'trigger',
                        onClick: props.callback,
                        style: { color: "white", width: "20px", height: "20px", margin: "10px" }
                    })}
                </Col>
                <Col span={2}></Col>
                <Col span={10} className={s.titleContainer}>
                    <span>
                        {/* <img src="https://i.ibb.co/yV486Q1/logo.png" alt="" width="60px" /> */}
                        <h1 className={s.title}><span className={s.letter}>F</span>ree<span className={s.letter}>L</span>and</h1>
                    </span>
                </Col>
                <Col span={1}></Col>
                <Col span={4}> {isAuth && <div style={{ color: "white" }}>{props.email}</div>}</Col>
                <Col span={1}>
                    {isAuth && <Avatar style={{ backgroundColor: '#87d068' }} icon={<UserOutlined />} src={avatarSrc && avatarSrc} />}
                </Col>

                <Col span={4}>
                    {isAuth
                        ? <div><Button onClick={props.logout} type="primary"
                            icon={<PoweroffOutlined />} >LogOut</Button></div> :
                        <Button><NavLink to='/login'>Login</NavLink></Button>}
                </Col>

            </Row>


        </Header>
    )
})


