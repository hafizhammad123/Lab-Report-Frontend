import { Stack, Box, Typography, TextField, Button, CircularProgress } from '@mui/material'
import useMediaQuery from "@mui/material/useMediaQuery";
import axios from 'axios';
import { useState } from 'react';
import { BaseUrl } from '../../utils';
import { useNavigate } from 'react-router-dom';
import Cookies from 'js-cookie';
import Layout from '../../Components/Layout';

const Login = () => {

  const isMobile = useMediaQuery("(max-width:600px)");
  const navigate = useNavigate()

  const [mrNumber, setMrNumber] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false)




  let login = async () => {
    if (!mrNumber || !password) {
     
      return alert("Please Enter all valid feilds") 
    }
    try {
      setLoading(true)
      let loginInput = {
        mrNumber, password
      }
      let response = await axios.post(`${BaseUrl}/auth/login`, loginInput)
      console.log(response.data)
      alert(response.data.message)

      let patientdata = response.data.checkPassword

      Cookies.set("patientdata", JSON.stringify(patientdata));
      setLoading(false)


      if (response.data.success && response.data.checkPassword.userType == "patient") {
        navigate('/home')
      } else {
        navigate('/Admin/home')
      }

    } catch (error) {
      setLoading(false)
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
              <Typography sx={{ color: "black", fontWeight: "100", textAlign: 'center', mt: "30px" }}>Sign in to Karachi Lab Patient Portal</Typography>

              <TextField
                sx={{ mt: "20px" }}
                label="Enter Mr-Number"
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

              <Button onClick={login} sx={{ borderRadius: "10px", bgcolor: "red", color: "white", mt: "30px" }}> {loading ? <CircularProgress sx={{ color: "white" }} /> : "Login"}</Button>

            </Stack>
          </Stack>
        </Box>
      </Stack>
    </Layout>

  )
}

export default Login