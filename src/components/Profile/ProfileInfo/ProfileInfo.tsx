import { ContactsType, ProfileDataType } from '../../../redux/profileReducer';
import { Preloader } from '../../common/Preloader/Preloader';
import p from './ProfileInfo.module.css'
import { ProfileStatus } from './ProfileStatus';
import { Contacts } from './Contacts/Contacts'
import React, { ChangeEvent, useState } from 'react';
import { ProfileReduxDataForm } from './ProfileDataForm/ProfileDataForm'
type PropsType = {
  profile: ProfileDataType | null
  isOwner: boolean
  status: string
  updateStatus: (userId: string) => void
  savePhoto: (e: any) => void
  saveProfile: (formData: ProfileDataType) => any
}


export function ProfileInfo(props: PropsType) {
  let [editMode, setEditMode] = useState<boolean>(false);

  if (!props.profile) { return <Preloader /> }


  const onMainPhotoSelected = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length) {
      props.savePhoto(e.target.files[0]);
  }
  }



  const onSubmit = (formData: ProfilerDataType) => {
    //@ts-ignore
    props.saveProfile(formData).then(
      () => {
        setEditMode(false);
      }
    );
  }



  return (
    <div className={p.content}>
      <img src="https://demo.qodeinteractive.com/central/wp-content/uploads/2013/05/header.jpg" alt="Background" />
      <ProfileStatus status={props.status} updateStatus={props.updateStatus} />
      <img
        src={props.profile.photos.large
          ? props.profile.photos.large
          : "https://okeygeek.ru/wp-content/uploads/2020/03/no_avatar.png"}
        alt="ava"
        style={{ width: "300px", marginLeft: "20px" }}
      />
      {!props.isOwner && <input type={"file"} onChange={onMainPhotoSelected} />}

      {editMode
        //@ts-ignore
        ? <ProfileReduxDataForm initialValues={props.profile} onSubmit={onSubmit} profile={props.profile} />
        : <ProfileData profile={props.profile} isOwner={props.isOwner} goToEditMode={() => { setEditMode(true) }} />}


    </div>

  )
}

type ProfilerDataType = {
  profile: ProfileDataType
  isOwner: boolean
  goToEditMode: () => void
}

export const ProfileData = ({ profile, isOwner, goToEditMode }: any) => {
  return (<div>
    {!isOwner && <div><button onClick={goToEditMode}
      disabled//!--------------------------------------------------------------------
    >edit</button></div>}
    <div>
      <b>Full name</b>: {profile.fullName}
    </div>
    <div>
      <b>Looking for a job</b>: {profile.lookingForAJob ? "yes" : "no"}
    </div>
    {profile.lookingForAJob &&
      <div>
        <b>My professional skills</b>: {profile.lookingForAJobDescription}
      </div>
    }
    <div>
      <div>
        <b>About me</b>: {profile.aboutMe}
      </div>
    </div><b>Contacts:</b>
    {
      Object.keys(profile?.contacts).map(key => {
        return <Contacts key={key} contactTitle={key} contactValue={profile.contacts[key as keyof ContactsType]} />
      })}


  </div>)
}
