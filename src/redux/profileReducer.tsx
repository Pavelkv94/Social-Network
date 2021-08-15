import { Dispatch } from "redux";
import { FormAction, stopSubmit } from "redux-form";
import { ResultCodeENum } from "../api/api";
import { profileAPI } from "../api/profile-api";
import { BaseThunkType, InferActionsTypes } from "./redux-store";

export type ContactsType = {
    "facebook": string | null
    "website": string | null
    "vk": string | null
    "twitter": string | null
    "instagram": string | null
    "youtube": string | null
    "github": string | null
    "mainLink": string | null
}
type PhotosType = {
    "small": string
    "large": string
}
export type ProfileDataType = {
    "aboutMe": string | null
    "contacts": ContactsType
    "lookingForAJob": boolean
    "lookingForAJobDescription": string | null
    "fullName": string | null
    "userId": number
    "photos": PhotosType
} | null
export type PostDataType = {
    id: string
    message: string
    src: string
    name: string
}
export type ProfileStateType = {
    postData: Array<PostDataType>
    profileData: ProfileDataType
    status: string
}
type ActionsType = InferActionsTypes<typeof actions>
type ThunkType = BaseThunkType<ActionsType | FormAction>

let initialState: ProfileStateType = {
    postData: [
        { id: "1", message: "Awesome video, keep up the incredible work! :)", src: "https://www.b17.ru/foto/uploaded/b69a564c47110acefb8c986f768210ac.jpg", name: "Dart Vader" },
        { id: "2", message: "Thank you so much sir! All the best to you!", src: "https://klike.net/uploads/posts/2019-03/1551511784_4.jpg", name: "The Rock" },
        { id: "4", message: "One of the number 1 creative and innovative people is online tutorials master of Web-Dev", src: "https://pictureholiday.ru/wp-content/uploads/2018/05/lrdh7n2l4l0.jpg", name: "King of the Ring" },
        { id: "5", message: "This is amazing...", src: "https://www.meme-arsenal.com/memes/be50e6ba99654b5455027dcc82beb5b3.jpg", name: "Yamaha" },
    ],
    profileData: null,
    status: "",
}

export const profileReducer = (state: ProfileStateType = initialState, action: ActionsType): ProfileStateType => {
    switch (action.type) {
        case "SOCIAL-NETWORK/PROFILE/ADD-POST":
            let newPost: PostDataType = {
                id: "5",
                message: action.postMessage,
                src: "https://cs7.pikabu.ru/post_img/big/2018/10/20/9/154004999513599819.jpg",
                name: "Han Solo"
            };
            return {
                ...state,
                postData: [newPost, ...state.postData ], //используем спрэд-оператор вместо push
            }
        case "SOCIAL-NETWORK/PROFILE/SET-USER-PROFILE":
            return {
                ...state,
                profileData: action.profile
            }
        case "SOCIAL-NETWORK/PROFILE/SET-STATUS":
            return {
                ...state,
                status: action.status
            }
        case "SOCIAL-NETWORK/PROFILE/SAVE-PHOTO":
            return {
                ...state,
                //@ts-ignore
                profileData: { ...state.profileData, photos: action.photos }
            }
        default: return state;
    }
}
export const actions = {
    //------------------- создаем ACTION - CREATORS----------
    addPostActionCreator: (newPostText: string) => {
        return {
            type: "SOCIAL-NETWORK/PROFILE/ADD-POST",
            postMessage: newPostText
        } as const
    },
    setUserProfile: (profile: ProfileDataType) => {
        return {
            type: "SOCIAL-NETWORK/PROFILE/SET-USER-PROFILE",
            profile,
        } as const
    },
    setStatus: (status: string) => {
        return {
            type: "SOCIAL-NETWORK/PROFILE/SET-STATUS",
            status,
        } as const
    },
    savePhotoAC: (photos: PhotosType) => {
        return {
            type: "SOCIAL-NETWORK/PROFILE/SAVE-PHOTO",
            photos
        } as const
    }
}




//TODO----------------------создаем Thunk-CREATORS----------

export const getUserProfileThunkCreator = (userId: number | null) =>
    async (dispatch: Dispatch) => {
        let response = await profileAPI.getProfile(userId)
        dispatch(actions.setUserProfile(response.data));
    }
export const getUserStatus = (userId: number | null): ThunkType =>
    async (dispatch: Dispatch<ActionsType>) => {
        let response = await profileAPI.getStatus(userId)
        dispatch(actions.setStatus(response.data));
    }

export const updateUserStatus = (status: string): ThunkType =>
    async (dispatch: Dispatch<ActionsType>) => {
        try {
            let response = await profileAPI.updateStatus(status)
            if (response.data.resultCode === ResultCodeENum.Success) {
                dispatch(actions.setStatus(status));
            }
        }
        //!test
        catch {
            console.log('ERROR')
        }
    }

export const savePhotoTC = (file: File): ThunkType =>
    async (dispatch: Dispatch<ActionsType>) => {
        let response = await profileAPI.savePhoto(file)
        if (response.data.resultCode === ResultCodeENum.Success) {
            dispatch(actions.savePhotoAC(response.data.data.photos));
        }
    }

export const saveProfileTC = (profile: ProfileDataType): ThunkType =>
    async (dispatch: Dispatch<ActionsType>, getState) => {
        const userId = getState().auth.id
        let response = await profileAPI.saveProfile(profile)
        debugger
        if (response.data.resultCode === 0) {
            //@ts-ignore            //!<========================================
            dispatch(getUserProfileThunkCreator(userId))
        } else {
            //@ts-ignore
            dispatch(stopSubmit("edit-profile", { _error: response.data.messages[0] }));
            return Promise.reject(response.data.messages[0]);
        }

    }
