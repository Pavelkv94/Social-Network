import { FilterType, followThunkCreator, getUsersThunkCreator, unFollowThunkCreator, UsersOfSearchType } from '../../redux/usersReducer';
import style from './Users.module.css'
import { Paginator } from './Paginator'
import { User } from './User/User';
import { UsersSearchForm } from './UsersSearchForm';
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getCurrentPage, getFollowingInProgress, getPageSize, getTotalUserCount, getUsers, getUsersFilter } from '../../redux/usersSelectors';
import { useHistory } from 'react-router-dom';

type UsersType = {

}
export const Users = React.memo((props: UsersType) => {

    const totalUsersCount = useSelector(getTotalUserCount)
    const currentPage = useSelector(getCurrentPage)
    const pageSize = useSelector(getPageSize)
    const users = useSelector(getUsers)
    const followingProgress = useSelector(getFollowingInProgress)
    const filter = useSelector(getUsersFilter)

    const dispatch = useDispatch();
    const history = useHistory();

    useEffect(() => {
        history.push({
            pathname: "/users",
            search: `?term=${filter.term}&friend=${filter.friend}`
        })
    }, [filter])

    useEffect(() => {
        dispatch(getUsersThunkCreator(currentPage, pageSize, filter))
    }, [])

    const onPageChanged = (pageNumber: number) => {
        dispatch(getUsersThunkCreator(pageNumber, pageSize, filter))
    }
    const onFilterChanged = (filter: FilterType) => {
        //Для того чтобы при введении нового значения поиска сбрасывалась пагинация currentpage ставим 1
        dispatch(getUsersThunkCreator(1, pageSize, filter))
    }
    const follow = (userId: number) => {
        dispatch(followThunkCreator(userId))
    }
    const unfollow = (userId: number) => {
        dispatch(unFollowThunkCreator(userId))
    }

    return <div className={style.container}>
        <UsersSearchForm onFilterChanged={onFilterChanged} />
        <Paginator
            currentPage={currentPage}
            pageSize={pageSize}
            totalItemsCount={totalUsersCount}
            onPageChanged={onPageChanged} />
        {
            users.map(u => <User
                key={u.id}
                user={u}
                followingProgress={followingProgress}
                followThunkCreator={follow}
                unFollowThunkCreator={unfollow}
            />
            )
        }
    </div>
})

