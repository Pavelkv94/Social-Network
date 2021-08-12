import { FilterType, UsersOfSearchType } from '../../redux/usersReducer';
import style from './Users.module.css'
import { Paginator } from './Paginator'
import { User } from './User/User';
import { UsersSearchForm } from './UsersSearchForm';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getCurrentPage, getFollowingInProgress, getPageSize, getTotalUserCount, getUsers } from '../../redux/usersSelectors';

type UsersType = {
    //totalUsersCount: number
    // pageSize: number
    // currentPage: number
    // users: UsersOfSearchType
    // followingProgress: Array<number | null>
    onFilterChanged: (filter: FilterType) => void
    onPageChanged: (pageNumber: number) => void
    followThunkCreator: (userId: number) => void
    unFollowThunkCreator: (userId: number) => void

}
export const Users = React.memo((props: UsersType) => {

    const totalUsersCount = useSelector(getTotalUserCount)
    const currentPage = useSelector(getCurrentPage)
    const pageSize = useSelector(getPageSize)
    const users = useSelector(getUsers)
    const followingProgress = useSelector(getFollowingInProgress)

    const dispatch = useDispatch();
    
    return <div className={style.container}>
        <UsersSearchForm onFilterChanged={props.onFilterChanged} />
        <Paginator
            currentPage={currentPage}
            pageSize={pageSize}
            totalItemsCount={totalUsersCount}
            onPageChanged={props.onPageChanged} />
        {
            users.map(u => <User
                key={u.id}
                user={u}
                followingProgress={followingProgress}
                followThunkCreator={props.followThunkCreator}
                unFollowThunkCreator={props.unFollowThunkCreator}
            />
            )
        }
    </div>
})

