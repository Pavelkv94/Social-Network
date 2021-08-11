import React from "react"

type SettingProps = {
    savePhoto: (file: any) => void
}

export const Setting = React.memo((props: any) => {
    // debugger
    // const onMainPhotoSelected = (e:any) => {
    //     if (e.target.files.length) {
    //         props.savePhoto(e.target.files[0]);
    //     }
    // }


    return (
        <div>
            Setting

        </div>
    )
})