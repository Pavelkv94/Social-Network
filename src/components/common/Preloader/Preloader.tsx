import React from 'react';
import style from './Preloader.module.css'
import preloader from '../../../assets/images/preloader.svg'
import { Spin, Space } from 'antd';

export function Preloader() {
    return (
        <Space size="large">
            <Spin size="large" tip="loading..." />
        </Space>
        // <div className={style.preloader}>
        //     <img src={preloader} />
        // </div>
    )
}