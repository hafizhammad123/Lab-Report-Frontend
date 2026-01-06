import React, { useEffect, useState } from 'react'
import { Navbar } from '../../../Components'
import { Box, Button, Stack, Typography } from '@mui/material'
import UploadReportModal from '../../Components/ModalUploadReports/ModalUploadReports'
import axios from 'axios'
import { BaseUrl } from '../../../utils'
import Layout from '../../../Components/Layout'

const UploadReports = () => {

    const [open, setOpen] = useState(false)
    const [getAllReports, setGetAllReports] = useState([])
    const [currentData, setCurrentData] = useState({})

    useEffect(() => {
        getAllReportsData()
    }, [])

    const getAllReportsData = async () => {
        try {
            let response = await axios.get(`${BaseUrl}/testSlip/getAllReportsData`)
            console.log(response.data.response)
            setGetAllReports(response.data.response)
            alert(response.data.message)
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
                <Navbar headingUR={"Upload Reports"} btn={"Go To Home"} />

                {getAllReports.map((reports) => {

                    let { patientName, testName, patientPhoneNumber, invoice, report, status, mrNumber, _id ,password} = reports

                    let jsDateInvoice = new Date(invoice)
                    let InvoiceDate = jsDateInvoice.toLocaleString()

                    let jsDatereport = new Date(report)
                    let reportDate = jsDatereport.toLocaleString()

                    return (
                        <Stack sx={{ p: "10px", mb: "-5px" }} flexDirection={"row"} justifyContent={'center'}>
                            <Stack sx={{ p: "20px", width: "90%", bgcolor: "white", borderRadius: "10px" }} flexDirection={"row"} justifyContent={'space-between'}>
                                <Box>
                                    <Typography >Patient Name : {patientName}</Typography>
                                    <Typography >Test Name : {testName}</Typography>
                                    <Typography >Phone Number : {patientPhoneNumber}</Typography>
                                    <Typography sx={{ fontWeight: "bold" }}>Invoice Date: {InvoiceDate} </Typography>
                                    <Typography sx={{ fontWeight: "bold" }}>Report Date: {reportDate}</Typography>
                                </Box>
                                <Box>
                                    {status == "pending" ?
                                        <>
                                            <Button onClick={() => { setOpen(true), setCurrentData({ patientName, testName, patientPhoneNumber, _id, mrNumber, password }) }} sx={{ bgcolor: "red", mr: "10px" }} variant="contained">Upload Report</Button>
                                            <Button sx={{ bgcolor: "yellow", color: "black" }} variant="contained">Pending Reports</Button>
                                        </>
                                        :
                                        <Button sx={{ bgcolor: "green", color: "black" }} variant="contained">Report has Uploaded</Button>
                                    }

                                </Box>

                            </Stack>
                        </Stack>
                    )
                })}




                <UploadReportModal data={currentData} open={open} setOpen={setOpen} />

            </Layout>

        </>
    )
}

export default UploadReports