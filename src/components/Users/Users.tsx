import { FilterType, followThunkCreator, getUsersThunkCreator, unFollowThunkCreator, UsersOfSearchType } from '../../redux/usersReducer';
import style from './Users.module.css'
import { Paginator } from './Paginator'
import { User } from './User/User';
import { UsersSearchForm } from './UsersSearchForm';
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getCurrentPage, getFollowingInProgress, getIsFetching, getPageSize, getTotalUserCount, getUsers, getUsersFilter } from '../../redux/usersSelectors';
import { Redirect, useHistory } from 'react-router-dom';
import * as queryString from 'querystring'
import { Pagination } from 'antd';
import { ReduxStateType } from '../../redux/redux-store';


type UsersType = {

}
export const Users = React.memo((props: UsersType) => {

    const totalUsersCount = useSelector(getTotalUserCount)
    const currentPage = useSelector(getCurrentPage)
    const pageSize = useSelector(getPageSize)
    const users = useSelector(getUsers)
    const followingProgress = useSelector(getFollowingInProgress)
    const filter = useSelector(getUsersFilter)
    const isFetching = useSelector(getIsFetching)

    const isAuth = useSelector<ReduxStateType, boolean>(state => state.auth.isAuth)

    const dispatch = useDispatch();
    //используем хистори для синхронизации url
    const history = useHistory();
    //!--------------------------------------------------------------------------------------------------------------------
    //!_-сначала при рендере загружаются пустые фильтры, потом срабатывают ЮЗэфекты, и мы распарсиваем строку
    //! находим значения и отправляем асинхронную санку в бизнес   dispatch(getUsersThunkCreator(actualPage, pageSize, actualFilter))
    //!- но мы достаем пустой фильтр, ----
    //этот ЮЗэффект на основе адреса синхронизирует данные
    useEffect(() => {
        //достаем из url строку
        const search = history.location.search;
        //распарсим ее с помощью библиотеки query-string
        const parsed = queryString.parse(search.substr(1)) as { term: string, page: string, friend: string }

        //Актуальные значения
        let actualPage = currentPage;
        let actualFilter = filter;

        //если мы не вводили фильтр то берутся значения по умолчанию из bll иначу берем акруальные значения
        if (!!parsed.page) actualPage = +parsed.page
        if (!!parsed.term) actualFilter = { ...actualFilter, term: parsed.term as string }
        if (!!parsed.friend) actualFilter = { ...actualFilter, friend: parsed.friend === "null" ? null : parsed.friend === "true" ? true : false }

        dispatch(getUsersThunkCreator(actualPage, pageSize, actualFilter))
    }, [])
    //!-- можно сделать проверку если пустой фильтр то вторую синхронизацию мы не делаем.
    //!-- но в бизнес мы задиспатчили актуальыне значения, раз они там актуальные то они придут снова сюда через юзСелектор и синхронизаторы опять запустятся
    //этот ЮЗэффект синхронизирует адрес
    useEffect(() => {
        //синхронизируем url
        history.push({
            pathname: "/users",
            search: `?term=${filter.term}&friend=${filter.friend}&page=${currentPage}`
        })
    }, [filter, currentPage])
    //!--------------------------------------------------------------------------------------------------------------------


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

    if (!isAuth) {
        return <Redirect to="/login" />
    }
    return <div className={style.container}>
        {isFetching ? <div></div> :
            <div>
                <div className={style.topBlock}>
                    <UsersSearchForm onFilterChanged={onFilterChanged} />

                    <Pagination
                        className={style.paginator}
                        defaultCurrent={currentPage}
                        total={totalUsersCount}
                        onChange={onPageChanged}
                        showSizeChanger={false}
                    />
                </div>


                {/* <Paginator
                    currentPage={currentPage}
                    pageSize={pageSize}
                    totalItemsCount={totalUsersCount}
                    onPageChanged={onPageChanged} /> */}

                <div className={style.usersGrid}>
                    {
                        users.map(u => <User
                            key={u.id}
                            user={u}
                            followingProgress={followingProgress}
                            followThunkCreator={follow}
                            unFollowThunkCreator={unfollow}
                        />
                        )
                    }</div>
                <Pagination
                    className={style.paginator}
                    defaultCurrent={currentPage}
                    total={totalUsersCount}
                    onChange={onPageChanged}
                    showSizeChanger={false}
                />
            </div>}


    </div>
})

