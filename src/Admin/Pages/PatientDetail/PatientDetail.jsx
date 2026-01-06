import { Box, Stack, Typography, Button, TextField } from "@mui/material"
import { Navbar, PatientInfoBox } from "../../../Components"
import useMediaQuery from "@mui/material/useMediaQuery";
import { data, useParams } from "react-router-dom";
import axios from "axios";
import { BaseUrl } from "../../../utils";
import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import '../PatientDetail/Slip.css'
import { useRef } from "react";
import Layout from "../../../Components/Layout";

const PatientDetail = () => {
    const isMobile = useMediaQuery("(max-width:600px)");

    let { id } = useParams()

    useEffect(() => {
        getPatientDetail()
        getReports()
    }, [])

    const [patientDetail, setPatientDetail] = useState()
    const [showSlip, setShowSlip] = useState(false);
    const [slipData, setSlipData] = useState(null);
    const [getReportsData, setGetReportsData] = useState([]);

    //input Values//

    const [patientName, setPatientName] = useState("");
    const [patientPhoneNumber, setPatientPhoneNumber] = useState("");
    const [mrNumber, setMrNumber] = useState("");
    const [password, setPassword] = useState("");
    const [age, setAge] = useState("");
    const [testName, setTestName] = useState("");
    const [testAmount, setTestAmount] = useState("");
    const [status, setStatus] = useState("pending");


    const testsList = [
        { name: "Blood Sugar", amount: 500 },
        { name: "CBC", amount: 1200 },
        { name: "Lipid Profile", amount: 2500 },
        { name: "Liver Function Test", amount: 3000 },
    ];

    const handleTestSelect = (e) => {
        const selectedTest = testsList.find(
            (test) => test.name === e.target.value
        );

        if (selectedTest) {
            setTestName(selectedTest.name);
            setTestAmount(selectedTest.amount);
        }
    }

    const today = new Date();
    const reportDate = new Date();
    reportDate.setDate(reportDate.getDate() + 1)


    useEffect(() => {
        if (patientDetail) {
            setPatientName(patientDetail.patientName || "");
            setPatientPhoneNumber(patientDetail.patientNumber || "");
            setMrNumber(patientDetail.mrNumber || "");
            setPassword(patientDetail.password || "");
            setAge(patientDetail.age || "");
        }
    }, [patientDetail]);


    let CreateSlip = async () => {
        try {
            if (!patientName || !patientPhoneNumber || !mrNumber || !password || !age || !testAmount || !testName) {
                alert("Enter all fields..");
                return;
            }

            let patientData = {
                patientName,
                patientPhoneNumber,
                mrNumber,
                password,
                age,
                testName,
                testAmount,
                status,
                invoice: today,
                report: reportDate,
                patientId: id
            };


            let response = await axios.post(`${BaseUrl}/testSlip/createTestSlip/`, patientData);

            console.log(response.data);
            alert("Test Slip Created Successfully!");

            // set data for print
            setSlipData(patientData);
            setShowSlip(true);        // show slip UI

            // clear fields
            setTestName("");
            setTestAmount("");

        } catch (error) {
            if (error.response) {
                alert(error.response.data.message);
            } else {
                alert(error.message);
            }
        }
    };
    const printRef = useRef();

    let getPatientDetail = async () => {
        try {
            let response = await axios.get(`${BaseUrl}/auth/patientDetail/${id}`)
            console.log(response.data)
            setPatientDetail(response.data.getData)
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

    //Get Reports//

    let getReports = async () => {
        try {
            let response = await axios.get(`${BaseUrl}/testSlip/GetTestSlipData/${id}`)
            console.log(response.data.response)
            setGetReportsData(response.data.response)
            alert(response.data.message)
        } catch (error) {
            if (error.response) {
                // Patient already exists
                alert(error.response.data.message || "Something Went Wrong...");
            } else {
                // Other server error
                alert(error.message || "Something Went Wrong...");
                console.log(error.message || "Something Went Wrong...")
                console.log(error || "Something Went Wrong...")
            }
        }
    }
    return (
        <>
            <Layout>
                <Navbar headingPD={"Patient Detail"} DetailActive={true} />

                {patientDetail && <PatientInfoBox patientDetail={patientDetail} />}

                <Stack flexDirection={"row"} justifyContent={"space-between"}>
                    <Box mt={"20px"} width={"700px"}>
                        {getReportsData.map((reports) => {
                            let { testName, invoice, report, status, reportFile } = reports

                            let jsDateInvoice = new Date(invoice)
                            let InvoiceDate = jsDateInvoice.toLocaleString()

                            let jsDatereport = new Date(report)
                            let reportDate = jsDatereport.toLocaleString()

                            return <>

                                <Stack sx={{ p: "10px", mb: "-5px" }} flexDirection={"row"} justifyContent={'center'}>
                                    <Stack sx={{ p: "20px", width: "90%", bgcolor: "white", borderRadius: "10px" }} flexDirection={"row"} justifyContent={'space-between'}>
                                        <Box>
                                            <Typography >{testName}</Typography>
                                            <Typography sx={{ fontWeight: "bold" }}>Invoice Date: {InvoiceDate} </Typography>
                                            <Typography sx={{ fontWeight: "bold" }}>Report Date: {reportDate} </Typography>
                                        </Box>
                                        <Box>
                                            {status == "pending" ?
                                                <Button sx={{ bgcolor: "yellow", color: "black", mr: "10px" }} variant="contained">pending</Button>
                                                :

                                                <Button sx={{ bgcolor: "red", mr: "10px" }} variant="contained"><a href={reportFile} style={{ color: "white", textDecoration: "none" }} target="_blank">Print Report</a></Button>
                                            }


                                        </Box>

                                    </Stack>
                                </Stack>

                            </>
                        })}


                    </Box>
                    <Box width={"400px"}>
                        <Stack ml={isMobile ? "0px" : "30px"}>


                            <Typography
                                sx={{
                                    fontWeight: "900",
                                    textTransform: "uppercase",
                                    color: "black",
                                    fontWeight: "100",
                                    textAlign: 'center',
                                    mt: "30px"
                                }}
                            >
                                Create Test Slip for Patient
                            </Typography>

                            {/* Patient Name */}
                            <TextField
                                sx={{ mt: "20px" }}
                                id="outlined-basic"
                                value={patientName}
                                onChange={(e) => setPatientName(e.target.value)}
                                variant="outlined"
                            />

                            {/* Phone Number */}
                            <TextField
                                sx={{ mt: "20px" }}
                                id="outlined-basic"
                                value={patientPhoneNumber}
                                onChange={(e) => setPatientPhoneNumber(e.target.value)}
                                variant="outlined"
                            />

                            {/* MR Number */}
                            <TextField
                                sx={{ mt: "20px" }}
                                id="outlined-basic"
                                value={mrNumber}
                                onChange={(e) => setMrNumber(e.target.value)}
                                variant="outlined"
                            />

                            {/* Password */}
                            <TextField
                                sx={{ mt: "10px" }}
                                id="outlined-basic"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                variant="outlined"
                            />

                            {/* Age */}
                            <TextField
                                sx={{ mt: "20px" }}
                                id="outlined-basic"
                                type="number"
                                value={age}
                                onChange={(e) => setAge(e.target.value)}
                                variant="outlined"
                            />

                            {/* Test Name Dropdown */}
                            <select
                                onChange={handleTestSelect}
                                value={testName}
                                style={{ width: "100%", padding: "20px", marginBottom: "10px",marginTop:"20px" }}
                            >
                                <option value="">Select Test</option>

                                {testsList.map((test, index) => (
                                    <option key={index} value={test.name}>
                                        {test.name} - Rs {test.amount}
                                    </option>
                                ))}
                            </select>


                            {/* Test Name */}
                            <TextField
                                sx={{ mt: "10px" }}
                                id="outlined-basic"
                                label="Enter Test Name"
                                value={testName}
                                onChange={(e) => setTestName(e.target.value)}
                                variant="outlined"
                            />

                            {/* Test Amount */}
                            <TextField
                                sx={{ mt: "10px" }}
                                id="outlined-basic"
                                type="number"
                                label="Enter Test Amount"
                                value={testAmount}
                                onChange={(e) => setTestAmount(e.target.value)}
                                variant="outlined"
                            />

                            <Button onClick={CreateSlip} sx={{ borderRadius: "10px", bgcolor: "red", color: "white", mt: "30px" }}>Create Slip</Button>

                        </Stack>
                    </Box>

                    <>




                        <Box>
                            {showSlip && (
                                <>
                                    <Box
                                        id="print-area"
                                        sx={{
                                            width: "380px",
                                            padding: "25px",
                                            background: "#fff",
                                            borderRadius: "12px",
                                            mt: "20px",
                                            boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
                                            fontFamily: "'Roboto', sans-serif",
                                            color: "#333",
                                            mr: "20px"
                                        }}
                                    >
                                        {/* Lab Header */}
                                        <Box sx={{ textAlign: "center", mb: 2 }}>
                                            <Typography variant="h5" sx={{ fontWeight: "bold", color: "red" }}>
                                                Karachi Lab Center
                                            </Typography>
                                            <Typography variant="body2">Diagnostic & Testing Services</Typography>
                                            <Typography variant="body2" sx={{ mt: 1 }}>Invoice Date: {today.toLocaleDateString()} | Report Date: {reportDate.toLocaleDateString()}</Typography>
                                            <Box sx={{ borderBottom: "2px solid red", mt: 1, mb: 2 }}></Box>
                                        </Box>

                                        {/* Patient Info */}
                                        <Box sx={{ mb: 2 }}>
                                            <Typography variant="subtitle1" sx={{ fontWeight: "bold", mb: 0.5 }}>Patient Info</Typography>
                                            <Typography>Name: {slipData.patientName}</Typography>
                                            <Typography>Phone: {slipData.patientPhoneNumber}</Typography>
                                            <Typography>MR Number: {slipData.mrNumber}</Typography>
                                            <Typography>Age: {slipData.age}</Typography>
                                            <Typography>Password: {slipData.password}</Typography>
                                        </Box>

                                        {/* Test Info */}
                                        <Box sx={{ mb: 2 }}>
                                            <Typography variant="subtitle1" sx={{ fontWeight: "bold", mb: 0.5 }}>Test Details</Typography>
                                            <Stack direction="row" justifyContent="space-between">
                                                <Typography>{slipData.testName}</Typography>
                                                <Typography>Rs {slipData.testAmount}</Typography>
                                            </Stack>
                                        </Box>

                                        {/* Total Amount */}
                                        <Box sx={{ borderTop: "1px dashed #ccc", pt: 1, mt: 2 }}>
                                            <Stack direction="row" justifyContent="space-between">
                                                <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>Total Amount</Typography>
                                                <Typography variant="subtitle1" sx={{ fontWeight: "bold", color: "red" }}>Rs {slipData.testAmount}</Typography>
                                            </Stack>
                                        </Box>

                                        {/* Status */}



                                    </Box>

                                    <Button
                                        variant="contained"
                                        sx={{ mt: "20px", bgcolor: "red" }}
                                        onClick={() => { window.print(), setShowSlip(false) }}
                                    >
                                        Print Slip
                                    </Button>
                                </>
                            )}
                        </Box>
                    </>


                </Stack>
            </Layout>
        </>
    )
}

export default PatientDetail