import { Field, Form, Formik } from "formik";
import React from "react";
import { useSelector } from "react-redux";
import { FilterType } from "../../redux/usersReducer";
import { getUsersFilter } from "../../redux/usersSelectors";
import s from './Users.module.css'
import {
    SearchOutlined
} from '@ant-design/icons';
import { Button, Tooltip } from 'antd';

type PropsType = {
    onFilterChanged: (filter: FilterType) => void
}
type FormType = {
    term: string
    friend: "true" | "false" | "null"
}
export const UsersSearchForm: React.FC<PropsType> = React.memo((props) => {

    const filter = useSelector(getUsersFilter)


    const submit = (values: FormType, { setSubmitting }: { setSubmitting: (isSubmitting: boolean) => void }) => {
        const filter: FilterType = {
            term: values.term,
            friend: values.friend === "null" ? null : values.friend === "true" ? true : false
        }
        props.onFilterChanged(filter)
        setSubmitting(false)
    }
    //валидатор
    const usersSearchFormValidate = (values: any) => {
        const errors = {};
        return errors;
    }

    return (<div>

        <Formik
            enableReinitialize
            initialValues={{ term: filter.term, friend: String(filter.friend) as "true" | "false" | "null" }}
            validate={usersSearchFormValidate}
            onSubmit={submit}
        >
            {({ isSubmitting }) => (
                <Form>
                    <Field type="text" name="term" className={s.inputFormikStyle} placeholder="Enter the name..."/>
                    <Field name="friend" as="select" className={s.selectFormikStyle} >
                        <option value="null">All</option>
                        <option value="true">Only followed</option>
                        <option value="false">Only Unfollowed</option>
                    </Field>

                    <button type="submit" disabled={isSubmitting} className={s.btnSearch}>
                        <SearchOutlined /> Search
                    </button>
                </Form>
            )}
        </Formik>
    </div>)
})
