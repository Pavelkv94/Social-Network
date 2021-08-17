import { Action, applyMiddleware, combineReducers, compose, createStore, Store } from "redux";
import { dialogsReducer } from "./dialogsReducer";
import { profileReducer } from "./profileReducer";
import { sidebarReducer } from "./sidebarReducer";
import { usersReducer } from "./usersReducer";
import { authReducer } from "./authReducer";
import thunkMiddleware, { ThunkAction } from "redux-thunk";
import { reducer as formReducer } from 'redux-form';
import { appReducer } from "./appReducer";
import chatReducer from "./chat-reducer";

export type InferActionsTypes<T> = T extends { [keys: string]: (...args: any[]) => infer U } ? U : never

export type BaseThunkType<A extends Action = Action, R = Promise<void>> = ThunkAction<R, ReduxStateType, unknown, A>


//Обьединяем наши редьюсеры
let rootReducer = combineReducers({
    profilePage: profileReducer,
    //dialogsPage: dialogsReducer,
    sidebarPage: sidebarReducer,
    usersPage: usersReducer,
    auth: authReducer,
    form: formReducer,
    app: appReducer,
    chat: chatReducer
});

export type RootReducerType = typeof rootReducer;
export type ReduxStateType = ReturnType<RootReducerType>;//AppStateType

//todo старый стор
// export let store: Store = createStore(rootReducer, applyMiddleware(thunkMiddleware));

//todo новый стор с REDUX_DEVTOOLS
export const composeEnhancers =
    (window && (window as any).__REDUX_DEVTOOLS_EXTENSION_COMPOSE__) || compose;
//отдаем редьюсеры стору
export const store: Store = createStore(rootReducer, composeEnhancers(applyMiddleware(thunkMiddleware)));

//@ts-ignore
window.store = store;