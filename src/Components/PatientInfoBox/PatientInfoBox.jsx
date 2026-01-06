import { Box, Stack, Typography } from '@mui/material'
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined';
import useMediaQuery from "@mui/material/useMediaQuery";
import Cookies from 'js-cookie';

const PatientInfoBox = ({patientDetail}) => {

    let cookie = Cookies.get("patientdata")
    let getPatientinfo = JSON.parse(cookie)
    console.log(getPatientinfo)
    console.log("patient Deatail check", patientDetail)
    let data = patientDetail ? patientDetail : getPatientinfo

    let {patientName, age, patientNumber, mrNumber} = data
    console.log(data)


    const isMobile = useMediaQuery("(max-width:600px)");
    return (<>

        <Stack flexDirection={"row"} justifyContent={"center"}>
            <Box p={"20px"} mt={"20px"} sx={{ bgcolor: "#E82629", width: "90%", height: "auto", borderRadius: "20px" }}>

                <Stack flexDirection={"row"} gap={"40px"}>
                    <Box>
                        <Stack flexDirection={"row"} justifyContent={"center"} alignItems={"center"} sx={{ borderRadius: "50%", bgcolor: "White", width: "60px", height: "60px" }}>
                            <PersonOutlinedIcon sx={{ fontSize: "35px", color: "#E82629" }} />
                        </Stack>
                    </Box>
                    <Box>
                        <Typography sx={{ fontSize: "14px", color: "white", fontWeight: '100' }}>•Patient Name</Typography>
                        <Typography mt={isMobile && '-1px'} sx={{ fontSize: isMobile && "16px", color: "white", textTransform: "uppercase", fontWeight: "700" }}>{patientName}</Typography>
                    </Box>
                </Stack>

                <Stack flexDirection={isMobile ? "column" : "row"} justifyContent={"center"} gap={isMobile ? "05px" : "40px"} mt={"30px"}>
                    <Stack p={isMobile ? "10px" : "15px"} flexDirection={"column"} justifyContent={"center"} sx={{ bgcolor: '#ff8c90ff', width: isMobile ? "auto" : "30%", height: isMobile ? "auto" : '90px', borderRadius: "10px" }}>
                        <Box>
                            <Typography sx={{ color: "white", fontSize: "16px" }}>Age</Typography>
                        </Box>

                        <Box>
                            <Typography sx={{ color: "white", fontSize: "20px", fontWeight: "700" }}>{age}</Typography>
                        </Box>
                    </Stack>

                    <Stack p={isMobile ? "10px" : "15px"} flexDirection={"column"} justifyContent={"center"} sx={{ bgcolor: '#ff8c90ff', width: isMobile ? "auto" : "30%", height: isMobile ? "auto" : '90px', borderRadius: "10px" }}>
                        <Box>
                            <Typography sx={{ color: "white", fontSize: "16px" }}>Contact</Typography>
                        </Box>

                        <Box>
                            <Typography sx={{ color: "white", fontSize: "20px", fontWeight: "700" }}>{patientNumber}</Typography>
                        </Box>
                    </Stack>

                    <Stack p={isMobile ? "10px" : "15px"} flexDirection={"column"} justifyContent={"center"} sx={{ bgcolor: '#ff8c90ff', width: isMobile ? "auto" : "30%", height: isMobile ? "auto" : '90px', borderRadius: "10px" }}>
                        <Box>
                            <Typography sx={{ color: "white", fontSize: "16px" }}>Mr Number</Typography>
                        </Box>

                        <Box>
                            <Typography sx={{ color: "white", fontSize: "20px", fontWeight: "700" }}>{mrNumber}
                            </Typography>
                        </Box>
                    </Stack>


                </Stack>


            </Box>
        </Stack>


    </>)
}

export default PatientInfoBox