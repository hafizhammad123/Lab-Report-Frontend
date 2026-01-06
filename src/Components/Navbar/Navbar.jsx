import { Box, Button, Container, Stack, Typography } from "@mui/material"
import PersonIcon from '@mui/icons-material/Person';
import FileUploadIcon from '@mui/icons-material/FileUpload';
import useMediaQuery from "@mui/material/useMediaQuery";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import LockIcon from '@mui/icons-material/Lock';

const Navbar = ({ heading, headingPD, headingUR, btn, userActive, DetailActive }) => {

    const navigate = useNavigate()

    let logout = () => {
        Cookies.remove("patientdata")
        navigate('/')
    }

    const isMobile = useMediaQuery("(max-width:600px)");
    return (<>
        <Box>
            <Stack flexDirection={"row"} justifyContent={"space-between"} sx={{ bgcolor: "#E82629", p: "5px" }}>
                <Box>
                    <Box component={"img"} src="https://kldc.pk/wp-content/uploads/2024/12/LOgo-1536x504-1.png" width={"225px"}></Box>
                </Box>
                {userActive ?

                    <Stack justifyContent={"center"}>
                        <Button onClick={logout} sx={{ mr: "10px", bgcolor: "white", color: "red" }} variant="contained"><LockIcon sx={{ color: "red", mr: "10px" }} />Log Out</Button>
                    </Stack>


                    :
                    <Stack flexDirection={"row"} alignItems={"center"}>
                        {DetailActive ?
                            <Button onClick={() => navigate("/Admin/home")} sx={{ mr: "10px", bgcolor: "white", color: "red" }} variant="contained"><FileUploadIcon sx={{ color: "red", mr: "10px" }} />Go to home</Button>


                            :
                            <>
                                <Box>
                                    {!btn &&
                                        <Button onClick={logout} sx={{ mr: "10px", bgcolor: "white", color: "red" }} variant="contained"><LockIcon sx={{ color: "red", mr: "10px" }} />Log Out</Button>
                                    }
                                </Box>
                                <Box>
                                    {!btn &&
                                        <Button onClick={() => navigate("/Admin/userRegister")} sx={{ mr: "10px", bgcolor: "white", color: "red" }} variant="contained"><PersonIcon sx={{ color: "red", mr: "10px" }} /> Patient Register</Button>


                                    }

                                </Box>

                                <Box>
                                    {btn ?
                                        <Button onClick={() => navigate("/Admin/home")} sx={{ mr: "10px", bgcolor: "white", color: "red" }} variant="contained"><FileUploadIcon sx={{ color: "red", mr: "10px" }} />{btn}</Button>

                                        :

                                        <Button onClick={() => navigate("/Admin/uploadReports")} sx={{ mr: "10px", bgcolor: "white", color: "red" }} variant="contained"><FileUploadIcon sx={{ color: "red", mr: "10px" }} /> Upload Reports</Button>
                                    }

                                </Box>
                            </>
                        }


                    </Stack>
                }

            </Stack>

            {headingPD || headingUR ?

                <Typography ml={isMobile ? "20px" : "80px"} mt={"30px"} variant="h4" sx={{ color: "#495057", fontSize: isMobile && "20px", }}>{!headingPD ? headingUR : headingPD}</Typography>
                :
                <Typography ml={isMobile ? "20px" : "80px"} mt={"30px"} variant="h4" sx={{ color: "#495057", fontSize: isMobile && "20px", }}>{!heading ? "Labs and Diagnostic Reports" : heading}</Typography>

            }



        </Box>
    </>)
}

export default Navbar