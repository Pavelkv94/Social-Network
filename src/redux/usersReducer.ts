import { updateObjectInArray } from './../utils/helpers/objects-helpers';
import { AxiosResponse } from "axios";
import { Dispatch } from "react";
import { APIResponseType, ResultCodeENum } from "../api/api";
import { BaseThunkType, InferActionsTypes } from './redux-store';
import { usersAPI } from '../api/users-api';
export type LocationType = {
  city: string;
  country: string;
};
export type PhotosType = {
  small: string
  large: string
}
export type UserOfSearchType = {
  id: number;
  photos: PhotosType
  followed: boolean;
  name: string;
  status: string;
};
export type UsersOfSearchType = Array<UserOfSearchType>;
export type UsersStateType = {
  users: UsersOfSearchType
  pageSize: number
  totalUsersCount: number
  currentPage: number
  isFetching: boolean
  followingInProgress: Array<number | null>
  filter: { term: string, friend: null | boolean }
};
export type FilterType = typeof initialState.filter
type ActionsTypes = InferActionsTypes<typeof actions>
export type ThunkType = BaseThunkType<ActionsTypes>

let initialState: UsersStateType = {
  users: [],
  pageSize: 50,
  totalUsersCount: 5,
  currentPage: 1,
  isFetching: false,
  followingInProgress: [],
  filter: {
    term: "",
    friend: null
  }
};

export const usersReducer = (
  state: UsersStateType = initialState,
  action: ActionsTypes
): UsersStateType => {
  switch (action.type) {
    case "SOCIAL-NETWORK/USERS/FOLLOW":
      return {
        ...state,
        users: updateObjectInArray(state.users, action.userId, 'id', { followed: true })
        //  state.users.map((u) => {
        //   //map  то же самое что и users: [...state.users]
        //   if (u.id === action.userId) {
        //     return { ...u, followed: true };
        //   }
        //   return u;
        // }),
      };

    case "SOCIAL-NETWORK/USERS/UNFOLLOW":
      return {
        ...state,
        users: updateObjectInArray(state.users, action.userId, 'id', { followed: false })
        // state.users.map((u) => {
        //   //map  то же самое что и users: [...state.users]
        //   if (u.id === action.userId) {
        //     return { ...u, followed: false };
        //   }
        //   return u;
        // }),
      };

    case "SOCIAL-NETWORK/USERS/SET-USERS": {
      return { ...state, users: action.users };
    };
    case "SOCIAL-NETWORK/USERS/SET-FILTER": {
      return { ...state, filter: action.payload };
    };
    case "SOCIAL-NETWORK/USERS/SET-CURRENT-PAGE": {
      return { ...state, currentPage: action.currentPage };
    }
    case "SOCIAL-NETWORK/USERS/SET-TOTAL-COUNT": {
      return { ...state, totalUsersCount: action.totalUsersCount };
    }
    case "SOCIAL-NETWORK/USERS/TOGGLE-IS-FETCHING": {
      return { ...state, isFetching: action.isFetching }
    }
    case "SOCIAL-NETWORK/USERS/TOGGLE-IS-FOLLOWING-PROGRESS": {
      return {
        ...state,
        followingInProgress: action.isFetching
          ? [...state.followingInProgress, action.userId]
          : state.followingInProgress.filter(id => id !== action.userId)
      }
    }
    default:
      return state;
  }
};

//TODO----------------------создаем ACTION-CREATORS----------
export const actions = {
  //follow friends
  followSuccess: (userId: number) => {
    return {
      type: "SOCIAL-NETWORK/USERS/FOLLOW",
      userId: userId,
    } as const;
  },
  //unfollow friends
  unfollowSuccess: (userId: number) => {
    return {
      type: "SOCIAL-NETWORK/USERS/UNFOLLOW",
      userId: userId,
    } as const;
  },
  //засунуть пользователей которых мы найдем в стейт
  setUsers: (users: UsersOfSearchType) => {
    return {
      type: "SOCIAL-NETWORK/USERS/SET-USERS",
      users: users,
    } as const;
  },
  //фильтр
  setFilter: (filter: FilterType) => {
    return {
      type: "SOCIAL-NETWORK/USERS/SET-FILTER",
      payload: filter,
    } as const;
  },
  //установить текущую страницу
  setCurrentPage: (currentPage: number) => {
    return {
      type: "SOCIAL-NETWORK/USERS/SET-CURRENT-PAGE",
      currentPage: currentPage
    } as const;
  },
  //установить общее кол-во пользователей с сервера
  setTotalCount: (totalUsersCount: number) => {
    return {
      type: "SOCIAL-NETWORK/USERS/SET-TOTAL-COUNT",
      totalUsersCount: totalUsersCount
    } as const;
  },
  //создаем прелоадер
  toggleIsFetching: (isFetching: boolean) => {
    return {
      type: "SOCIAL-NETWORK/USERS/TOGGLE-IS-FETCHING",
      isFetching: isFetching
    } as const;
  },
  //отключаем кнопку фоловинга при нажатии
  toggleIsFollowingProgress: (isFetching: boolean, userId: number) => {
    return {
      type: "SOCIAL-NETWORK/USERS/TOGGLE-IS-FOLLOWING-PROGRESS",
      isFetching,
      userId
    } as const;
  },
}

//todo Создаем ThunkCreator

export const getUsersThunkCreator = (page: number, pageSize: number, filter: FilterType): ThunkType => {
  //через замыкание
  return async (dispatch: Dispatch<ActionsTypes>) => {
    dispatch(actions.toggleIsFetching(true));
    dispatch(actions.setCurrentPage(page));
    dispatch(actions.setFilter(filter))

    let data = await usersAPI.getUsers(page, pageSize, filter.term, filter.friend)
    dispatch(actions.toggleIsFetching(false));
    dispatch(actions.setUsers(data.items));
    dispatch(actions.setTotalCount(data.totalCount));
  }
}

const followUnfollowFlow = async (
  dispatch: Dispatch<ActionsTypes>,
  userId: number,
  apiMethod: (userId: number | null) => Promise<AxiosResponse<APIResponseType>>,
  actionCreator: (userId: number) => ActionsTypes) => {

  dispatch(actions.toggleIsFollowingProgress(true, userId));

  let response = await apiMethod(userId)

  if (response.data.resultCode === ResultCodeENum.Success) {
    dispatch(actionCreator(userId));
  }
  dispatch(actions.toggleIsFollowingProgress(false, userId));
}

export const followThunkCreator = (userId: number): ThunkType => {

  return async (dispatch: Dispatch<ActionsTypes>) => {
    let apiMethod = usersAPI.getFollow.bind(usersAPI);
    let actionCreator = actions.followSuccess;

    await followUnfollowFlow(dispatch, userId, apiMethod, actionCreator)
  }
}

export const unFollowThunkCreator = (userId: number): ThunkType => {

  return async (dispatch: Dispatch<ActionsTypes>) => {
    let apiMethod = usersAPI.getUnFollow.bind(usersAPI);
    let actionCreator = actions.unfollowSuccess;

    await followUnfollowFlow(dispatch, userId, apiMethod, actionCreator)
  }
}