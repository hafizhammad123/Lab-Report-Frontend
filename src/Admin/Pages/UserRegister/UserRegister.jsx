import { Stack, Box, Typography, TextField, Button } from '@mui/material'
import useMediaQuery from "@mui/material/useMediaQuery";
import axios from 'axios';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BaseUrl } from '../../../utils';
import Layout from '../../../Components/Layout';

const UserRegister = () => {

    const isMobile = useMediaQuery("(max-width:600px)");
    const navigate = useNavigate()



    const [patientName, setPatientName] = useState("");
    const [patientNumber, setPatientNumber] = useState("");
    const [age, setAge] = useState("");
    const [mrNumber, setMrNumber] = useState("");
    const [password, setPassword] = useState("");

    useEffect(() => {
        setMrNumber('12345678910')
        console.log("hello")
    }, [password])

    const InputData = async () => {

        try {
            if (!patientName || !patientNumber || !age || !mrNumber || !password) {
                alert("Please Enter all valid fields")
            } else {
                let patientData = {
                    patientName, patientNumber, age, mrNumber, password, userType: "Patient"
                }
                console.log(patientData)
                let RegisterResponse = await axios.post(`${BaseUrl}/auth/registerPatient`, patientData)
                console.log(RegisterResponse)
                alert(RegisterResponse.data.message)

                setPatientName("")
                setPatientNumber("")
                setPassword("")
                setAge("")
                setMrNumber("")
            }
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
                <Stack flexDirection={"row"} justifyContent={"center"} alignItems={"center"} height={"100vh"}>
                    <Box>
                        <Stack p={"20px"} sx={{ bgcolor: "white", borderRadius: "10px" }} flexDirection={"row"} width={isMobile ? "290px" : "700px"} justifyContent={"space-evenly"} alignItems={"center"}>
                            <Stack>
                                <Box component={"img"} src='https://emr.duhs.edu.pk/assets/images/Maskgroup.jpg' width={"350px"} sx={{ borderRadius: "10px", display: isMobile && "none" }}></Box>
                            </Stack>
                            <Stack ml={isMobile ? "0px" : "30px"}>

                                <Stack flexDirection={"row"} justifyContent={"center"}>
                                    <Box component={"img"} src='https://kldc.pk/wp-content/uploads/2024/12/LOgo-1536x504-1.png' width={"200px"}></Box>
                                </Stack>

                                <Typography sx={{ color: 'gray', fontWeight: "600", textAlign: 'center' }} variant='h5'>Karachi Lab Patient Portal</Typography>
                                <Typography sx={{ color: "black", fontWeight: "100", textAlign: 'center', mt: "30px" }}>Register  to Karachi Lab Patient Portal</Typography>


                                <TextField
                                    sx={{ mt: "20px" }}
                                    label="Enter Patient Name"
                                    variant="outlined"
                                    value={patientName}
                                    onChange={(e) => setPatientName(e.target.value)}

                                />

                                <TextField
                                    sx={{ mt: "20px" }}
                                    label="Enter Phone Number"
                                    variant="outlined"
                                    value={patientNumber}
                                    onChange={(e) => setPatientNumber(e.target.value)}
                                />

                                <TextField
                                    sx={{ mt: "20px" }}
                                    label="Enter Age"
                                    variant="outlined"
                                    value={age}
                                    onChange={(e) => setAge(e.target.value)}
                                />

                                <TextField
                                    sx={{ mt: "10px" }}
                                    label="Patient Mr Number"
                                    variant="outlined"
                                    value={mrNumber}
                                    onChange={(e) => setMrNumber(e.target.value)}
                                />

                                <TextField
                                    sx={{ mt: "10px" }}
                                    label="Enter Password"
                                    variant="outlined"
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />


                                <Button onClick={InputData} sx={{ borderRadius: "10px", bgcolor: "red", color: "white", mt: "30px" }}>Register Patient</Button>

                                <Typography onClick={() => navigate("/Admin/home")} sx={{ color: "red", mt: '10px', cursor: "pointer", textAlign: 'center', fontWeight: "700" }}>Go to home</Typography>

                            </Stack>
                        </Stack>
                    </Box>
                </Stack>
            </Layout>




        </>
    )
}

export default UserRegister