import { ContactsType, ProfileDataType } from '../../../redux/profileReducer';
import { Preloader } from '../../common/Preloader/Preloader';
import p from './ProfileInfo.module.css'
import { ProfileStatus } from './ProfileStatus';
import { Contacts } from './Contacts/Contacts'
import React, { ChangeEvent, useEffect, useRef, useState } from 'react';
import { ProfileReduxDataForm } from './ProfileDataForm/ProfileDataForm'
import { Card, Button } from 'antd';
import { EditOutlined, EllipsisOutlined, SettingOutlined } from '@ant-design/icons';
import { profile } from 'console';
import { useDispatch, useSelector } from 'react-redux';
import { getUsers } from '../../../redux/usersSelectors';
import { getUsersThunkCreator } from '../../../redux/usersReducer';
import { Avatar, Image } from 'antd';
import { UserOutlined } from '@ant-design/icons';
import { NavLink } from 'react-router-dom';
import { Input } from 'antd';
import { colorArray } from '../../Users/User/User';



type PropsType = {
  profile: ProfileDataType | null
  isOwner: boolean
  status: string
  updateStatus: (userId: string) => void
  savePhoto: (e: any) => void
  saveProfile: (formData: ProfileDataType) => any
}


export function ProfileInfo(props: PropsType) {
  const inRef = useRef<HTMLInputElement>(null);
  let [editMode, setEditMode] = useState<boolean>(false);
  const users = useSelector(getUsers)
  const dispatch = useDispatch();

  useEffect(() => {

    dispatch(getUsersThunkCreator(Math.floor(Math.random() * 100), 10, { term: "", friend: false }))
  }, [])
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

      <div className={p.profilePhoto}>
        <Card
          className={p.card}

          cover={
            <img
              src={props.profile.photos.large
                ? props.profile.photos.large
                : "https://okeygeek.ru/wp-content/uploads/2020/03/no_avatar.png"}
              alt="ava"
              className={p.avatar}
            />
          }
          actions={[
            <SettingOutlined key="setting" onClick={() => inRef && inRef.current && inRef.current.click()} style={props.isOwner ? { display: "none" } : {}} />,
            <EllipsisOutlined key="ellipsis" />,
          ]}
        >
          <b className={p.name}>{props.profile.fullName}</b>
          <br />
          <span className={p.status}><span className={p.statusTitle}> Status:</span> <ProfileStatus status={props.status} updateStatus={props.updateStatus} /></span>

        </Card>


        <input
          ref={inRef}
          type={'file'}
          style={{ display: 'none' }}
          onChange={onMainPhotoSelected}
        />
      </div>

      <div className={p.profileInfo}>

        {editMode
          //@ts-ignore
          ? <ProfileReduxDataForm initialValues={props.profile} onSubmit={onSubmit} profile={props.profile} />
          : <ProfileData profile={props.profile} isOwner={props.isOwner} goToEditMode={() => { setEditMode(true) }} />}
      </div>

      <div className={p.friends}>
        <Card
          className={p.card}
          actions={[
            <NavLink to="/users" > <EllipsisOutlined key="ellipsis" /></NavLink>,
          ]}
        >
          <span className={p.titlePeople}>Maybe you know them:</span>
          {users.map((u) => <NavLink to={`/profile/${u.id}`}><div className={p.user}><Avatar icon={<UserOutlined />} src={u.photos.small} style={{ backgroundColor: colorArray[Math.floor(Math.random() * 10)] }} /> {u.name}</div></NavLink>)}

        </Card>
      </div>
    </div>

  )
}

type ProfilerDataType = {
  profile: ProfileDataType
  isOwner: boolean
  goToEditMode: () => void
}

export const ProfileData = ({ profile, isOwner, goToEditMode }: any) => {
  return (
    <Card
      className={`${p.card} ${p.profileInfo}`}
      actions={[
        // <SettingOutlined key="setting" onClick={goToEditMode} style={props.isOwner ? { display: "none" } : {}}/>,
        <EditOutlined key="edit" onClick={goToEditMode} style={isOwner ? { display: "none" } : {}} />,

      ]}
    >
      <div>
        {/* {!isOwner && <div><button onClick={goToEditMode} >edit</button></div>} */}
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

          </div>   <br />
        </div ><b style={{ fontStyle: "italic", textDecoration: "underline" }}>Contacts:</b>
        {
          Object.keys(profile?.contacts).map(key => {
            return <Contacts key={key} contactTitle={key} contactValue={profile.contacts[key as keyof ContactsType]} />
          })}


      </div>
    </Card>
  )
}



