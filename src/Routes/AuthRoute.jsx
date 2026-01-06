import React, { useEffect, useState } from 'react'
import { Outlet, Navigate } from 'react-router-dom'
import Cookies from 'js-cookie'

const AuthRoute = () => {

    const [type, setType] = useState("")
    let getDataCookies = Cookies.get("patientdata")
    useEffect(() => {
        if (getDataCookies) {
            let userData = JSON.parse(getDataCookies)
            setType(userData.userType)
        }
    }, [])

console.log(type)
    return (

        <>

            {type == "Patient" ? <Navigate to={'/home'}/> : type == "Admin" ? <Navigate to={"/Admin/home"}/> : <Outlet/>}


        </>
    )
}

export default AuthRoute