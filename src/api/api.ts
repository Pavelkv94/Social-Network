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
    // headers: { "API-KEY": "22fb0358-8da6-4e56-907c-49cc186ecf5f" }
    headers: { "API-KEY": "b20f5e3d-a28f-499e-83db-c685e310ced2" }
    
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

