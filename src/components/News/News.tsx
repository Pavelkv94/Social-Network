import { Empty } from "antd"
import React from "react"
import { useSelector } from "react-redux"
import { Redirect } from "react-router-dom"
import { ReduxStateType } from "../../redux/redux-store"


export const News = React.memo((props: any) => {
    const isAuth = useSelector<ReduxStateType, boolean>(state => state.auth.isAuth)

    if (!isAuth) {
        return <Redirect to="/login" />
    }
    return (
        <div style={{ alignItems: "center" }}>
            <b style={{ color: "red" }}>IN DEVELOPING...</b>
            <Empty />
        </div>
    )
})