import { Dispatch } from "redux"
import { chatAPI } from "../api/chat-api"
import { ChatMessageType } from "../components/Dialogs/Chat/Chat"
import { InferActionsTypes } from "./redux-store"
import { ThunkType } from "./usersReducer"

export type DialogsStateType = {
    messages: ChatMessageType[]
}

//export type SendMessageType = ReturnType<typeof sendMessageCreator>
type ActionsType = InferActionsTypes<typeof actions>

let initialState: DialogsStateType = {
    messages: [],

}

export const dialogsReducer = (state: DialogsStateType = initialState, action: ActionsType): DialogsStateType => {

    switch (action.type) {
        case "SOCIAL-NETWORK/DIALOGS/MESSAGES-RECEIVED":
            return {
                ...state,
                messages: [...state.messages, ...action.payload.messages]
            }
        default: return state;
    }
}

//TODO----------------------создаем ACTION-CREATORS----------
export const actions = {

    messagesReceived: (messages: ChatMessageType[]) => {
        return {
            type: "SOCIAL-NETWORK/DIALOGS/MESSAGES-RECEIVED",
            payload: { messages }
        } as const
    }
}

//TODO----------------------THUNK-CREATORS----------
let _newMessageHandler: ((messages: ChatMessageType[]) => void) | null = null;

const newMessageHandlerCreator = (dispatch: Dispatch) => {
    if (_newMessageHandler !== null) {
        return _newMessageHandler
    }
    _newMessageHandler = (messages: ChatMessageType[]) => {
        dispatch(actions.messagesReceived(messages))
    }
    return _newMessageHandler
}

export const startMessagesListening = (): ThunkType => async (dispatch) => {
    chatAPI.start()
    chatAPI.subscribe(newMessageHandlerCreator(dispatch))
}

export const stopMessagesListening = (): ThunkType => async (dispatch) => {
    chatAPI.unSubscribe(newMessageHandlerCreator(dispatch))
}

export const sendMessage = (message: string): ThunkType => async (dispatch) => {
    chatAPI.sendMessage(message)
    chatAPI.stop()
}