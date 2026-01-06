import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { Box, Stack } from '@mui/material';
import Button from '../Buttons/Buttons';
import Buttons from '../Buttons/Buttons';
import useMediaQuery from "@mui/material/useMediaQuery";
import PendingButton from '../Buttons/PendingButton';
import axios from 'axios';
import { BaseUrl } from '../../utils';
import Cookies from 'js-cookie';
import { useEffect, useState } from 'react';
import AiModal from '../../Admin/Components/AiModal';

export default function AccordionUsage() {

    const isMobile = useMediaQuery("(max-width:600px)");


    const [reports, setReport] = useState([])
    const [selectedReport, setSelectedReport] = useState("")
    const [open, setOpen] = useState(false)

    let patinetData = Cookies.get("patientdata")
    let patinet = JSON.parse(patinetData)

    console.log(patinet)

    useEffect(() => {
        getReports()
    }, [])

    const handleCheckAI = (report) => {
        setSelectedReport(report);
        setOpen(true);
    };

    console.log(selectedReport)


    let getReports = async () => {
        try {
            let response = await axios.get(`${BaseUrl}/testSlip/getProtalReports/${patinet._id}`)
            console.log(response.data)
            alert(response.data.message)
            setReport(response.data.response)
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
    let report = false



    return (
        <Box m={"50px"}>
            <AiModal open={open} setOpen={setOpen} reportOCR={selectedReport}/>
            
            <Accordion

                sx={{
                    backgroundColor: "#ffffff",
                    borderRadius: "14px",
                    mb: 2,
                    overflow: "hidden",
                    border: "1px solid #ffffffff",
                    boxShadow: "0px 4px 12px rgba(211,47,47,0.15)",
                    transition: "all 0.3s ease",
                    "&:hover": {
                        boxShadow: "0px 6px 18px rgba(211,47,47,0.25)"
                    }
                }}
            >

                <AccordionSummary
                    expandIcon={<ExpandMoreIcon sx={{ color: "#ff4848ff" }} />}
                    sx={{
                        backgroundColor: "#ffffffff",
                        color: "Black",
                        padding: "12px 18px",
                        "& .MuiTypography-root": {
                            fontWeight: 600,
                            letterSpacing: "0.5px"
                        }
                    }}
                >
                    <Typography>Lab Reports</Typography>
                </AccordionSummary>

                {reports.map((report) => {

                    let setData = new Date(report.invoice)
                    let dateInvoice = setData.toLocaleDateString()

                    let setReportDate = new Date(report.report)
                    let dateReport = setReportDate.toLocaleDateString()
                    return <>

                        {
                            isMobile ?


                                <AccordionDetails
                                    sx={{
                                        backgroundColor: "#FFF7F7",
                                        color: "#000000ff",
                                        fontWeight: 500,
                                        padding: "5px 5px",
                                        fontFamily: "sans-serif",
                                        display: isMobile ? "column" : "flex",
                                        justifyContent: "space-between",
                                        gap: "10px"

                                    }}
                                >

                                    <Typography sx={{ fontSize: isMobile && "12px" }} >{report.testName}</Typography>
                                    <Typography sx={{ fontSize: isMobile && "12px" }} >Invoice Date: <strong>{dateInvoice}</strong> </Typography>
                                    <Typography sx={{ fontSize: isMobile && "12px" }} >Reporting Date: <strong>{dateReport}</strong> </Typography>

                                  

                                   
                                    {report ?
                                        <>
                                            <Stack mt={"10px"} mb={'20px'} justifyContent={"center"}>
                                                <Buttons reportLink={report.reportFile} />
                                           

                                            
                                                <button style={{border:"none", background: "linear-gradient(135deg, #c31432, #360b0cff)", color:"white", padding:"10px", marginTop:"10px",borderRadius:"10px", fontSize:"16px", fontWeight:"700"}} onClick={() => handleCheckAI(report.ocrText)}>Check Report AI</button>
                                            </Stack>
                                        </>
                                        :
                                        <Stack mt={"10px"} mb={'20px'} justifyContent={"center"}>
                                            <PendingButton />
                                        </Stack>

                                    }
                                </AccordionDetails>
                                :
                                <AccordionDetails
                                    sx={{
                                        backgroundColor: "#FFF7F7",
                                        color: "#000000ff",
                                        fontWeight: 500,
                                        padding: "5px 5px",
                                        fontFamily: "sans-serif",
                                        display: "flex",
                                        justifyContent: "space-between",
                                        gap: "10px"

                                    }}
                                >

                                    <Typography sx={{ fontSize: isMobile && "12px" }} >{report.testName} Invoice Date: <strong>{dateInvoice}</strong> Reporting Date: <strong>{dateReport}</strong></Typography>
                                    {report.status == "completed" ?
                                        <>
                                            <Stack mt={"10px"} mb={'20px'} justifyContent={"center"}>
                                                <Buttons reportLink={report.reportFile} />
                                        
                                                <button style={{border:"none", background: "linear-gradient(135deg, #c31432, #360b0cff)", color:"white", padding:"10px", marginTop:"10px",borderRadius:"10px", fontSize:"16px", fontWeight:"700"}} onClick={() => handleCheckAI(report.ocrText)}>Check Report AI</button>
                                            </Stack>
                                        </>

                                        :
                                        <Stack mt={"10px"} mb={'20px'} justifyContent={"center"}>
                                            <PendingButton />
                                        </Stack>

                                    }
                                </AccordionDetails>

                        }

                    </>
                })}

            </Accordion>


              
        </Box>
    );
}
