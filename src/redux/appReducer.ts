import { Dispatch } from "redux";
import { getAuthUserDataThunkCreator } from "./authReducer";
import { InferActionsTypes } from "./redux-store";

let initialState = {
    initialized: false
}
export type InitialAuthType = typeof initialState;

// export type InitializedSuccessType = ReturnType<typeof actions.initializedSuccess>
type ActionsType = InferActionsTypes<typeof actions>

export const appReducer = (state: InitialAuthType = initialState, action: ActionsType): InitialAuthType => {
    switch (action.type) {
        case "SOCIAL-NETWORK/APP/SET-INITIALIZED":
            return {
                ...state,
                initialized: true
            }
        default: return state;
    }
}

export const actions = {
    initializedSuccess: () => ({
        type: "SOCIAL-NETWORK/APP/SET-INITIALIZED"
    } as const)
}


export const initializeApp = () => (dispatch: Dispatch<ActionsType>) => {
    //@ts-ignore  //!<<<<=================================================== 
    let promise = dispatch(getAuthUserDataThunkCreator());

    Promise.all([promise]).then(() => {
        dispatch(actions.initializedSuccess());
    })

}
