import { Box, Button, Stack, Typography } from "@mui/material"
import { Navbar } from "../../../Components"
import axios from "axios"
import { BaseUrl } from "../../../utils"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import Layout from "../../../Components/Layout"


const AllPetientRegister = () => {

    const navigate = useNavigate()

    useEffect(() => {
        getRegisterPatientData()
    }, [])


    const [registerpatient, setResgiterPatient] = useState([])


    let getRegisterPatientData = async () => {
        try {
            let response = await axios.get(`${BaseUrl}/auth/getRegisterPatient`)
            console.log(response.data.getData)
            setResgiterPatient(response.data.getData)
            console.log(registerpatient)
        } catch (error) {
            if (error.response) {
                // Patient already exists
                alert(error.response.data.message);

            } else {
                // Other server error
                alert(error.message);
                console.log(error.message)
                console.log(error)
            }
        }
    }
    return (
        <>

            <Layout>

                <Navbar heading="All Patients List" />
                <Box sx={{ mb: "20px" }}></Box>

                {registerpatient.map((patient) => {

                    return <Stack sx={{ p: "10px", mb: "-5px" }} flexDirection={"row"} justifyContent={'center'}>
                        <Stack sx={{ p: "20px", width: "90%", bgcolor: "white", borderRadius: "10px" }} flexDirection={"row"} justifyContent={'space-between'}>
                            <Box>
                                <Typography >{patient.patientName}</Typography>
                                <Typography sx={{ fontWeight: "bold" }}>{patient.patientNumber}</Typography>
                            </Box>

                            <Button onClick={() => navigate(`/Admin/patientDetail/${patient._id}`)} sx={{ bgcolor: "red" }} variant="contained">Patient Detail</Button>
                        </Stack>
                    </Stack>

                })}

            </Layout>


        </>
    )
}

export default AllPetientRegister