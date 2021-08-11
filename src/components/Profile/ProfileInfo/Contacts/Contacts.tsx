import React from "react"


export const Contacts = React.memo(({ contactTitle, contactValue }: any) => {
    return (<div>
        <b>{contactTitle}</b> : {contactValue}
    </div>)
})