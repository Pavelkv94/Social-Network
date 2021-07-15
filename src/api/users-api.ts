import { AxiosResponse } from "axios"
import { instance, GetItemsType, APIResponseType } from "./api"



export const usersAPI = {
    getUsers(currentPage: number = 1, pageSize: number = 10) {
        return instance.get<GetItemsType>(`users?page=${currentPage}&count=${pageSize}`
        ).then((response: AxiosResponse<any>) => response.data)
    },
    getFollow(userId: number | null) {
        return instance.post<APIResponseType>(`follow/${userId}`, {}
        )
    },
    getUnFollow(userId: number | null) {
        return instance.delete(`follow/${userId}`
        )
    },

}