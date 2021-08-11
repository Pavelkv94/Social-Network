import { FilterType, UsersOfSearchType } from '../../redux/usersReducer';
import style from './Users.module.css'
import { Paginator } from './Paginator'
import { User } from './User/User';
import { UsersSearchForm } from './UsersSearchForm';
import React from 'react';

type UsersType = {
    totalUsersCount: number
    pageSize: number
    currentPage: number
    users: UsersOfSearchType
    followingProgress: Array<number | null>
    onFilterChanged: (filter: FilterType) => void
    onPageChanged: (pageNumber: number) => void
    followThunkCreator: (userId: number) => void
    unFollowThunkCreator: (userId: number) => void

}
export const Users = React.memo((props: UsersType) => {
    return <div className={style.container}>
        <UsersSearchForm onFilterChanged={props.onFilterChanged} />
        <Paginator
            currentPage={props.currentPage}
            pageSize={props.pageSize}
            totalItemsCount={props.totalUsersCount}
            onPageChanged={props.onPageChanged} />
        {
            props.users.map(u => <User
                key={u.id}
                user={u}
                followingProgress={props.followingProgress}
                followThunkCreator={props.followThunkCreator}
                unFollowThunkCreator={props.unFollowThunkCreator}
            />
            )
        }
    </div>
})

