import { ProfileType } from "../components/Profile/Profile";
import { ProfileDataType } from "../redux/profileReducer";
import { PhotosType } from "../redux/usersReducer";
import { APIResponseType, instance } from "./api";

type SavePhotoResponseDataType = {
    photos: PhotosType
}


export const profileAPI = {
    getProfile(userId: number | null) {
        return instance.get<ProfileDataType>(`profile/` + userId);
    },
    getStatus(userId: number | null) {
        return instance.get<string>(`profile/status/` + userId)
    },
    updateStatus(status: string) {
        return instance.put<APIResponseType>(`profile/status`, { status: status });
    },
    savePhoto(photoFile: File) {
        let formData = new FormData();
        formData.append("image", photoFile);
        return instance.put<APIResponseType<SavePhotoResponseDataType>>(`profile/photo`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
    },
    saveProfile(profile: ProfileDataType) {
        return instance.put<APIResponseType>(`profile`, profile);
    }
}