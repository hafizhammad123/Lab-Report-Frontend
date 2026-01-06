import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import Cookies from 'js-cookie'

const PatientProtal = () => {

    let getDataCookies = Cookies.get("patientdata")
    let userData = JSON.parse(getDataCookies)
    let type = userData.userType

    return (
        <>
            {type == "Patient" ? < Outlet /> : <Navigate to={"/"} />}
        </>

    )
}

export default PatientProtal