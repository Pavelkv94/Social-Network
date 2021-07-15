import { Dispatch } from "react";
import { FormAction, stopSubmit } from "redux-form";
import { ResultCodeENum } from "../api/api";
import { authAPI } from "../api/auth-api";
import { securityAPI } from "../api/security-api";
import { BaseThunkType, InferActionsTypes } from "./redux-store";



let initialState = {
    id: null as (number | null),
    login: null as string | null,
    email: null as string | null,
    isAuth: false,
    captchaUrl: null as string | null// if null, then captcha is not required
}
export type InitialAuthType = typeof initialState;
type ActionsType = InferActionsTypes<typeof actions>
type ThunkType = BaseThunkType<ActionsType | FormAction>
export type CapthaType = ReturnType<typeof actions.getCaptchaUrlSuccess>
export type setAuthUserDataType = ReturnType<typeof actions.setAuthUserData>

export const authReducer = (state: InitialAuthType = initialState, action: ActionsType): InitialAuthType => {
    switch (action.type) {
        case "SOCIAL-NETWORK/AUTH/SET-USER-DATA":
            return {
                ...state,
                ...action.payload,
            }
        case 'SOCIAL-NETWORK/AUTH/GET_CAPTCHA_URL_SUCCESS':
            return {
                ...state,
                ...action.payload
            }
        default: return state;
    }
}

export const actions = {
    getCaptchaUrlSuccess: (captchaUrl: string) => ({
        type: 'SOCIAL-NETWORK/AUTH/GET_CAPTCHA_URL_SUCCESS',
        payload: { captchaUrl }
    } as const),
    setAuthUserData: (id: null | number, login: null | string, email: null | string, isAuth: boolean) => ({
        type: "SOCIAL-NETWORK/AUTH/SET-USER-DATA",
        payload: { id, login, email, isAuth }
    } as const)
}


//todo TC
export const getAuthUserDataThunkCreator = () => async (dispatch: Dispatch<ActionsType>) => {
    let response = await authAPI.me()
    if (response.resultCode === ResultCodeENum.Success) {
        let { id, login, email } = response.data;
        dispatch(actions.setAuthUserData(id, login, email, true));
    }

}

export const login = (email: string, password: string, rememberMe: boolean, captcha: string):ThunkType => async (dispatch) => {
    let data = await authAPI.login(email, password, rememberMe, captcha);
    if (data.resultCode === ResultCodeENum.Success) {
        // success, get auth data
        dispatch(getAuthUserDataThunkCreator())
    } else {
        if (data.resultCode === ResultCodeENum.captcha) {
            dispatch(getCaptchaUrl());
        }

        let message = data.messages.length > 0 ? data.messages[0] : "Some error";
        dispatch(stopSubmit("login", { _error: message }));
    }
}

export const getCaptchaUrl = ():ThunkType => async (dispatch) => {
    const data = await securityAPI.getCaptchaUrl()
    const captchaUrl = data.url
    dispatch(actions.getCaptchaUrlSuccess(captchaUrl))
}
export const logout = ():ThunkType => async (dispatch: Dispatch<ActionsType>) => {
    let response = await authAPI.logout()
    if (response.resultCode === ResultCodeENum.Success) {
        dispatch(actions.setAuthUserData(null, null, null, false));
    }

}