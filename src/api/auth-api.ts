import { APIResponseType, instance, ResultCodeENum, ResultCodeForCaptcha } from "./api";
//generyc
type MeResponseTypes<T> = {
    resultCode: ResultCodeENum | ResultCodeForCaptcha
    messages: Array<string>
    data: T
}
type DataMeResponseType = {
    id: number,
    email: string
    login: string
}
type DataLoginResponseType = {
    userId: number
}
type DataLogoutResponseType = {}

export const authAPI = {
    me() {
        return instance.get<MeResponseTypes<DataMeResponseType>>(`auth/me`).then(res => res.data);
    },
    login(email: string, password: string, rememberMe: boolean = false, captcha: null | string = null) {
        return instance.post<APIResponseType<DataLoginResponseType, ResultCodeENum | ResultCodeForCaptcha>>(`auth/login`, { email, password, rememberMe }).then(res => res.data);
    },
    logout() {
        return instance.delete<MeResponseTypes<DataLogoutResponseType>>(`auth/login`).then(res => res.data);;
    }
}