import { connect } from 'react-redux';
import { Dispatch } from 'redux';
import { PostDataType,  actions } from '../../../redux/profileReducer';
import { ReduxStateType } from '../../../redux/redux-store';
import { MyPosts } from './MyPosts';

type MapStateToPropsType = {
    posts: Array<PostDataType>
}

let mapStateToProps = (state: ReduxStateType): MapStateToPropsType => {
    return {
        posts: state.profilePage.postData,
    }
};

export const MyPostsContainer = connect(mapStateToProps, {  addPost: actions.addPostActionCreator })(MyPosts);