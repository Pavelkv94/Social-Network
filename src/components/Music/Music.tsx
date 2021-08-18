import React, { useRef, useState } from "react"
import { useEffect } from "react"
import { useSelector } from "react-redux"
import { Redirect } from "react-router-dom"
import { ReduxStateType } from "../../redux/redux-store"
import s from "./Music.module.css"
import Player from "./Player/Player"


export const Music = React.memo((props: any) => {

    const aref = useRef<any>()
    useEffect(() => {
        aref.current.play()
    })
    const back1 = {
        backgroundImage: `url(https://lastfm.freetls.fastly.net/i/u/770x0/7626d8c8b9c245fe81d0594d780e69a4.jpg)`,
        backgroundSize: 'cover'
    };
    const back2 = {
        backgroundImage: `url(https://lastfm.freetls.fastly.net/i/u/ar0/9b1fdcf14d07c163fedb3fef40b168e3.jpg)`,
        backgroundSize: 'cover'
    };
    const back3 = {
        backgroundImage: `url(https://cdns-images.dzcdn.net/images/artist/b572425cc8160b89a5267215c3a57659/500x500.jpg)`,
        backgroundSize: 'cover'
    };
    const songs = [
        {
            src: './sound.mp3',
            backStyle: back1,
            description: 'Violet Orlandi - Ai Mori - Down With The Sickness - Disturbed cover'
        },
        {
            src: './sound.mp3',
            backStyle: back2,
            description: 'Black Pistol Fire - Level'
        },
        {
            src: './sound.mp3',
            backStyle: back3,
            description: 'Black Pistol Fire - Bad Blood'
        }]

    //*-----------------
    // const [currentSongIndex, setCurrentSongIndex] = useState(0);
    // const [nextSongIndex, setNextSongIndex] = useState(0);

    // useEffect(() => {
    //     setNextSongIndex(() => {
    //         if (currentSongIndex + 1 > songs.length - 1) {
    //             return 0;
    //         } else {
    //             return currentSongIndex + 1;
    //         }
    //     });
    // }, [currentSongIndex]);

    //*-----------------


    const [audio, setAudio] = useState<string>("")
    const [description, setDescription] = useState<string>("")
    const isAuth = useSelector<ReduxStateType, boolean>(state => state.auth.isAuth)

    if (!isAuth) {
        return <Redirect to="/login" />
    }

    return (
        <div className={s.musicContainer}>
            <b style={{ color: "red" }}>IN DEVELOPING...</b>
            <div className={s.compositions}>
                {songs.map(m => <div className={s.track} style={m.backStyle} onClick={() => { setAudio(m.src); setDescription(m.description) }} key={Math.random()}></div>)}
            </div>
            <div className={s.playerBlock}>
                <audio src='./../../assets/audio/2.mp3' controls className={s.player} ref={aref} />
                <div>{description}</div>
            </div>

            {/* <Player
                currentSongIndex={currentSongIndex}
                setCurrentSongIndex={setCurrentSongIndex}
                nextSongIndex={nextSongIndex}
                songs={songs}
            /> */}


        </div>
    )
})