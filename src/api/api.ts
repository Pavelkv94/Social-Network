import axios from "axios";
import { UserType } from "../redux/dialogsReducer";


export const instance = axios.create({
    withCredentials: true,
    baseURL: "https://social-network.samuraijs.com/api/1.0/",
    headers: { "API-KEY": "a75ca69e-11c9-4fb1-b265-ac7ff31550a1" }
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

