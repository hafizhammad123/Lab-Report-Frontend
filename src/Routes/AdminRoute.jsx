import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import Cookies from 'js-cookie'

const AdminRoute = () => {

    let getDataCookies = Cookies.get("patientdata")
    let userData = JSON.parse(getDataCookies)
    let type = userData.userType

    return (
        <>
            {type == "Admin" ? < Outlet /> : <Navigate to={"/home"}/>}
        </>
    )
}

export default AdminRoute