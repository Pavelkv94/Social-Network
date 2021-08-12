import { connect, useSelector } from 'react-redux';
import { ReduxStateType } from '../../redux/redux-store';
import {
    UsersOfSearchType, getUsersThunkCreator, followThunkCreator,
    unFollowThunkCreator,
    FilterType
} from '../../redux/usersReducer';
import React from 'react';
import { Users } from './Users';
import { Preloader } from '../common/Preloader/Preloader';
import { compose } from 'redux';
import { getCurrentPage, getFollowingInProgress, getIsFetching, getPageSize, getTotalUserCount, getUsers, getUsersFilter } from '../../redux/usersSelectors';


type MapStateToPropsType = {
    users: UsersOfSearchType
    pageSize: number
    totalUsersCount: number
    currentPage: number
    isFetching: boolean
    followingProgress: Array<number | null>
    filter: FilterType
}

type UsersAPIType = {
    filter: FilterType
    totalUsersCount: number
    pageSize: number
    currentPage: number
    users: UsersOfSearchType
    isFetching: boolean
    followingProgress: Array<number | null>
    getUsersThunkCreator: (currentPage: number, pageSize: number, filter: FilterType) => void
    followThunkCreator: (userId: number) => void
    unFollowThunkCreator: (userId: number) => void

}



export class UsersAPiComponent extends React.Component<UsersAPIType>{

    componentDidMount() {

        this.props.getUsersThunkCreator(this.props.currentPage, this.props.pageSize, this.props.filter);
    }

    onPageChanged = (pageNumber: number) => {
        const { pageSize, filter } = this.props
        this.props.getUsersThunkCreator(pageNumber, this.props.pageSize, filter);
    };

    onFilterChanged = (filter: FilterType) => {
        const { pageSize } = this.props
        //Для того чтобы при введении нового значения поиска сбрасывалась пагинация currentpage ставим 1
        this.props.getUsersThunkCreator(1, pageSize, filter);
    }

    render() {

        return <>
            <h2>Samurais</h2>
            {this.props.isFetching ? <Preloader /> : null}
            <Users
                //totalUsersCount={this.props.totalUsersCount}
                // pageSize={this.props.pageSize}
                // currentPage={this.props.currentPage}
                onPageChanged={this.onPageChanged}
                onFilterChanged={this.onFilterChanged}
                // users={this.props.users}
                // followingProgress={this.props.followingProgress}
                followThunkCreator={this.props.followThunkCreator}
                unFollowThunkCreator={this.props.unFollowThunkCreator}

            />
        </>
    }
}
//todo старый mapStateToProps
// let mapStateToProps = (state: ReduxStateType): MapStateToPropsType => {
//     return {
//         users: state.usersPage.users,
//         pageSize: state.usersPage.pageSize,
//         totalUsersCount: state.usersPage.totalUsersCount,
//         currentPage: state.usersPage.currentPage,
//         isFetching: state.usersPage.isFetching,
//         followingProgress: state.usersPage.followingInProgress
//     }
// };

//todo используем селекторы
let mapStateToProps = (state: ReduxStateType): MapStateToPropsType => {
    return {
        users: getUsers(state),
        pageSize: getPageSize(state),
        totalUsersCount: getTotalUserCount(state),
        currentPage: getCurrentPage(state),
        isFetching: getIsFetching(state),
        followingProgress: getFollowingInProgress(state),
        filter: getUsersFilter(state)
    }
};


export default compose<React.ComponentType>(
    connect(mapStateToProps, {
        getUsersThunkCreator,
        followThunkCreator,
        unFollowThunkCreator,
    })
)(UsersAPiComponent)

//! классовая компонента
// export class UsersAPiComponent extends React.Component<UsersAPIType>{

//     componentDidMount() {

//         this.props.getUsersThunkCreator(this.props.currentPage, this.props.pageSize, this.props.filter);
//     }

//     onPageChanged = (pageNumber: number) => {
//         const { pageSize, filter } = this.props
//         this.props.getUsersThunkCreator(pageNumber, this.props.pageSize, filter);
//     };

//     onFilterChanged = (filter: FilterType) => {
//         const { pageSize } = this.props
//         //Для того чтобы при введении нового значения поиска сбрасывалась пагинация currentpage ставим 1
//         this.props.getUsersThunkCreator(1, pageSize, filter);
//     }

//     render() {

//         return <>
//             {this.props.isFetching ? <Preloader /> : null}
//             <Users totalUsersCount={this.props.totalUsersCount}
//                 pageSize={this.props.pageSize}
//                 currentPage={this.props.currentPage}
//                 onPageChanged={this.onPageChanged}
//                 onFilterChanged={this.onFilterChanged}
//                 users={this.props.users}
//                 followingProgress={this.props.followingProgress}
//                 followThunkCreator={this.props.followThunkCreator}
//                 unFollowThunkCreator={this.props.unFollowThunkCreator}

//             />
//         </>
//     }
// }
// //todo старый mapStateToProps
// // let mapStateToProps = (state: ReduxStateType): MapStateToPropsType => {
// //     return {
// //         users: state.usersPage.users,
// //         pageSize: state.usersPage.pageSize,
// //         totalUsersCount: state.usersPage.totalUsersCount,
// //         currentPage: state.usersPage.currentPage,
// //         isFetching: state.usersPage.isFetching,
// //         followingProgress: state.usersPage.followingInProgress
// //     }
// // };

// //todo используем селекторы
// let mapStateToProps = (state: ReduxStateType): MapStateToPropsType => {
//     return {
//         users: getUsers(state),
//         pageSize: getPageSize(state),
//         totalUsersCount: getTotalUserCount(state),
//         currentPage: getCurrentPage(state),
//         isFetching: getIsFetching(state),
//         followingProgress: getFollowingInProgress(state),
//         filter: getUsersFilter(state)
//     }
// };


// export default compose<React.ComponentType>(
//     connect(mapStateToProps, {
//         getUsersThunkCreator,
//         followThunkCreator,
//         unFollowThunkCreator,
//     })
// )(UsersAPiComponent)
