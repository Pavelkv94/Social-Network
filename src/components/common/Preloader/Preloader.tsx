import React from 'react';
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