import React from 'react';
import { ProfileDataType } from '../../redux/profileReducer';
import { MyPostsContainer } from './MyPosts/MyPostsContainer';
import { ProfileInfo } from './ProfileInfo/ProfileInfo';
import t from "./../../assets/LogoLibrary/facebook_profile_image.png"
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
      <MyPostsContainer />
    </div>
  )
})