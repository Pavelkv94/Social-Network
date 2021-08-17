import { message } from "antd"
import { Dispatch } from "redux"
import { v1 } from "uuid"
import { chatAPI } from "../api/chat-api"
import { ChatMessageAPIType } from "../components/Dialogs/Chat/Chat"
import { InferActionsTypes } from "./redux-store"
import { ThunkType } from "./usersReducer"

export type ChatMessageType = ChatMessageAPIType & { id: string }

export type DialogsStateType = {
    messages: ChatMessageType[]
    status: StatusType
}

//export type SendMessageType = ReturnType<typeof sendMessageCreator>
type ActionsType = InferActionsTypes<typeof actions>
export type StatusType = 'pending' | 'ready' | 'error'
let initialState: DialogsStateType = {
    messages: [],
    status: 'pending' || 'ready'
}

export const dialogsReducer = (state: DialogsStateType = initialState, action: ActionsType): DialogsStateType => {

    switch (action.type) {
        case "SOCIAL-NETWORK/DIALOGS/MESSAGES-RECEIVED":
            return {
                ...state,

                messages: [...state.messages, ...action.payload.messages
                    //генерируем уникальные айдишники и добавляем их
                    .map(m => ({ ...m, id: v1() }))
                ].
                    //оставляем для рендера только 100 последних сообщений
                    filter((m, index, array) => index >= array.length - 100)
            }
        case "SOCIAL-NETWORK/DIALOGS/STATUS-CHANGED":
            return {
                ...state,
                status: action.payload.status
            }
        default: return state;
    }
}

//TODO----------------------создаем ACTION-CREATORS----------
export const actions = {

    messagesReceived: (messages: ChatMessageAPIType[]) => {
        return {
            type: "SOCIAL-NETWORK/DIALOGS/MESSAGES-RECEIVED",
            payload: { messages }
        } as const
    },
    statusChanged: (status: StatusType) => {
        return {
            type: "SOCIAL-NETWORK/DIALOGS/STATUS-CHANGED",
            payload: { status }
        } as const
    }
}

//TODO----------------------THUNK-CREATORS----------
let _newMessageHandler: ((messages: ChatMessageAPIType[]) => void) | null = null;
const newMessageHandlerCreator = (dispatch: Dispatch) => {
    if (_newMessageHandler !== null) {
        return _newMessageHandler
    }
    _newMessageHandler = (messages: ChatMessageAPIType[]) => {
        dispatch(actions.messagesReceived(messages))
    }
    return _newMessageHandler
}

let _statusChangedHandler: ((status: StatusType) => void) | null = null;
const statusChangedHandlerCreator = (dispatch: Dispatch) => {
    if (_statusChangedHandler !== null) {
        return _statusChangedHandler
    }
    _statusChangedHandler = (status: StatusType) => {
        dispatch(actions.statusChanged(status))
    }
    return _newMessageHandler
}

export const startMessagesListening = (): ThunkType => async (dispatch) => {
    chatAPI.start()
    chatAPI.subscribe('messages-received', newMessageHandlerCreator(dispatch))
    chatAPI.subscribe('status-changed', statusChangedHandlerCreator(dispatch))
}

export const stopMessagesListening = (): ThunkType => async (dispatch) => {
    chatAPI.unSubscribe('messages-received', newMessageHandlerCreator(dispatch))
    chatAPI.unSubscribe('status-changed', statusChangedHandlerCreator(dispatch))
    chatAPI.stop()
}

export const sendMessage = (message: string): ThunkType => async (dispatch) => {
    chatAPI.sendMessage(message)

}