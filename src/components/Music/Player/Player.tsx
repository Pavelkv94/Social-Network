import React, { useState, useRef, useEffect } from 'react'
import Controls from './Controls';
// import Details from './Details';

function Player(props: any) {
    const audioEl = useRef(null);
    const [isPlaying, setIsPlaying] = useState(false);

    useEffect(() => {
        if (isPlaying) {
            //@ts-ignore
            audioEl.current.play();}
            //  else {
            //     audioEl.current.pause();
            // }

        });

    const SkipSong = (forwards = true) => {
        if (forwards) {
            props.setCurrentSongIndex(() => {
                let temp = props.currentSongIndex;
                temp++;

                if (temp > props.songs.length - 1) {
                    temp = 0;
                }

                return temp;
            });
        } else {
            props.setCurrentSongIndex(() => {
                let temp = props.currentSongIndex;
                temp--;

                if (temp < 0) {
                    temp = props.songs.length - 1;
                }

                return temp;
            });
        }
    }

    return (
        <div className="c-player">
            <audio src={props.songs[1].src} ref={audioEl}></audio>
            <h4>Playing now</h4>
            {/* <Details song={props.songs[props.currentSongIndex]} /> */}
            <Controls isPlaying={isPlaying} setIsPlaying={setIsPlaying} SkipSong={SkipSong} />
            {/* <p>Next up: <span>{props.songs[1].title} by {props.songs[props.nextSongIndex].artist}</span></p> */}
        </div>
    )
}

export default Player;