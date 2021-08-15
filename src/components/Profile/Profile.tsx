import React from 'react';
import { useSelector } from 'react-redux';
import { Redirect } from 'react-router-dom';
import { ProfileDataType } from '../../redux/profileReducer';
import { ReduxStateType } from '../../redux/redux-store';
import { MyPostsContainer } from './MyPosts/MyPostsContainer';
import { ProfileInfo } from './ProfileInfo/ProfileInfo';
export type ProfileType = {
  profile: ProfileDataType | null
  isOwner: boolean
  status: string
  getUserProfileThunkCreator: (userId: number | null) => void
  updateStatus: (status: string) => void
  savePhoto: (e: any) => void
  saveProfile: (formData: ProfileDataType) => any
}

export const Profile = React.memo((props: ProfileType) => {

  const isAuth = useSelector<ReduxStateType, boolean>(state => state.auth.isAuth)

  if (!isAuth) {
    return <Redirect to="/login" />
  }
  return (
    <div className="container">
      <ProfileInfo
        profile={props.profile}
        status={props.status}
        updateStatus={props.updateStatus}
        savePhoto={props.savePhoto}
        saveProfile={props.saveProfile}
        isOwner={props.isOwner}
      />
      <hr />
      {!props.isOwner ? <MyPostsContainer /> : <div style={{ fontSize: "24px", textDecoration: "underline", opacity: "0.8" }}>There are no posts yet...</div>}

    </div>
  )
})