import React from 'react';
import { Field, InjectedFormProps, reduxForm } from "redux-form";
import { CreateField, GetStringKeys, Input } from './../common/FormsControl/FormControl'
import { requiredField } from "../../utils/validators/validators";
import { connect, useDispatch, useSelector } from "react-redux";
import { login } from './../../redux/authReducer'
import { Redirect } from "react-router-dom";
import s from "./Login.module.css"
import { ReduxStateType } from '../../redux/redux-store';
import { Button } from 'antd';

//type LoginFormValuesTypeKeys = GetStringKeys<LoginFormValuesType>
type LoginFormOwnProps = {
    captchaUrl: string | null
}

const LoginForm: React.FC<InjectedFormProps<LoginFormValuesType, LoginFormOwnProps> & LoginFormOwnProps>
    = ({ handleSubmit, error, captchaUrl }) => {
        return (
            <div className={s.loginFormContainer}>
                <div className={s.description}>
                    <p>To log in get registered
                        <a href={'https://social-network.samuraijs.com/'}
                            target={'_blank'}> here
                        </a>
                    </p>
                    <p>or use common test account credentials:</p>
                    <p>Email: <em>pppyoqaqd@emltmp.com</em></p>
                    <p>Password: <em>123456789</em></p>
                </div>
                <form onSubmit={handleSubmit}>
                    {CreateField("Email", 'email', [requiredField], Input)}
                    {CreateField("Password", "password", [requiredField], Input, { type: "password" })}
                    {CreateField(null, "rememberMe", [], Input, { type: "checkbox" }, "remember me")}

                    {captchaUrl && <img src={captchaUrl} />}
                    {captchaUrl && CreateField("Symbols from image", "captcha", [requiredField], Input, {})}


                    {error && <div className={s.formSummaryError}>
                        {error}
                    </div>
                    }
                    <div>
                        <button >Login</button>
                    </div>
                </form>
            </div>
        )
    }

const LoginReduxForm = reduxForm<LoginFormValuesType, LoginFormOwnProps>({ form: 'login' })(LoginForm)

// type MapStatePropsType = {
// captchaUrl: string | null
// isAuth: boolean
// }
// type MapDispatchPropsType = {
//login: (email: string, password: string, rememberMe: boolean, captcha: string) => void
// }

export type LoginFormValuesType = {
    captcha: string
    rememberMe: boolean
    password: string
    email: string
}


export const Login: React.FC = () => {
    const captchaUrl = useSelector<ReduxStateType, string | null>(state => state.auth.captchaUrl)
    const isAuth = useSelector<ReduxStateType, boolean>(state => state.auth.isAuth)

    const dispatch = useDispatch();


    const onSubmit = (formData: LoginFormValuesType) => {
        dispatch(login(formData.email, formData.password, formData.rememberMe, formData.captcha))
    }

    if (isAuth) {
        return <Redirect to={"/profile"} />
    }

    return <div className={s.loginContainer}>
        <LoginReduxForm onSubmit={onSubmit} captchaUrl={captchaUrl} />
        <div className={s.loginImg}></div>
    </div>
}
// const mapStateToProps = (state: ReduxStateType): MapStatePropsType => ({
//     captchaUrl: state.auth.captchaUrl,
//     isAuth: state.auth.isAuth
// })

// export default connect(mapStateToProps, { login })(Login);
