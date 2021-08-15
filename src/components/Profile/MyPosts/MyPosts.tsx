import React from 'react';
import { Field, InjectedFormProps, reduxForm } from 'redux-form';
import { PostDataType } from '../../../redux/profileReducer';
import mypost from './MyPosts.module.css'
import { Post } from './Post/Post';
import { maxLengthCreator, requiredField } from '../../../utils/validators/validators'
import { Textarea } from '../../common/FormsControl/FormControl';
import { Button } from 'antd';





type MyPostType = {
    posts: Array<PostDataType>
    addPost: (text: string) => void

}

type NewPostType = {
    newPost: string
}

const maxLength10 = maxLengthCreator(10);

const AddNewPostForm = (props: InjectedFormProps<NewPostType>) => {
    return (

        <form onSubmit={props.handleSubmit}>
            <div>
                <Field component={Textarea} name="newPost" placeholder="Enter your comment" validate={[requiredField, maxLength10]} className={mypost.textArea} />
            </div>
            <div>
                <button >Add Post</button>
            </div>
        </form>
    )
}

const AddNewPostFormRedux = reduxForm<NewPostType>({ form: "addNewPost" })(AddNewPostForm)

export const MyPosts = React.memo((props: MyPostType) => {


    const postElement = props.posts.map(p => <Post message={p.message} src={p.src} key={p.id} name={p.name} />)

    //const newPostElement = React.createRef<HTMLTextAreaElement>();
    const addPost = (values: NewPostType) => {
        props.addPost(values.newPost)
    }

    return (
        <div className={mypost.block}>
            <h3>My posts</h3>
            <div className={mypost.post}>
                <h3>Wow, I liked this video so much! I learned a lot! Animation with Javascript, accessing html elements by class name and looping over them, animation delay and nth-child different timings
                    Thanks! Keep doing an amazing work 😄</h3>
                <iframe
                    width="560"
                    height="315"
                    style={{ margin: "0 auto" }}
                    src="https://www.youtube.com/embed/abo0x86sQb4"
                    title="YouTube video player"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                ></iframe>

                <br />
                <AddNewPostFormRedux onSubmit={addPost} />
                <div style={{ padding: "20px" }}>{postElement}</div>


            </div>






        </div>
    )
})