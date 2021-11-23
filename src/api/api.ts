import axios from "axios";

export type UserType = {
    id: string
    name: string
}
export type UserMessageType = {
    id: string
    message: string
}

export const instance = axios.create({
    withCredentials: true,
    baseURL: "https://social-network.samuraijs.com/api/1.0/",
    headers: { "API-KEY": "d97a07a4-ff33-4e06-9242-469ab6bb62a7" }

});
//авторизация
export enum ResultCodeENum {
    Success = 0,
    Error = 1,
    captcha = 10
}
export enum ResultCodeForCaptcha {
    CaptchaIsRequired = 10
}


export type GetItemsType = {
    items: Array<UserType>
    totalCount: number
    error: string | null
}
export type APIResponseType<D = {}, RC = ResultCodeENum> = {
    data: D
    messages: Array<string>
    resultCode: RC
}

