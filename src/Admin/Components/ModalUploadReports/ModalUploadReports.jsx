import * as React from 'react';
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { Stack, TextField } from '@mui/material';
import { useState } from 'react';
import { useEffect } from 'react';
import { BaseUrl } from '../../../utils';
import axios from 'axios';

const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 400,
    bgcolor: 'background.paper',
    border: '2px solid #000',
    boxShadow: 24,
    p: 4,
};

export default function UploadReportModal({ open, setOpen, data }) {


    const handleClose = () => setOpen(false);
    console.log("check data Modal..........................................", data)

    const [Data, setData] = useState()

    console.log("I am data", Data)

    useEffect(() => {
        setData(data);
    }, [data]);
console.log(Data)

    const [Name, setName] = useState("")
    const [Test, setTest] = useState("")
    const [Number, setNumber] = useState("")
    const [mr, setMr] = useState("")
    const [reportImage, setReportImage] = useState(null)
    const [password , setPassword] = useState('')

    useEffect(() => {
        setName(Data?.patientName || "")
        setTest(Data?.testName || "")
        setNumber(Data?.patientPhoneNumber || "")
        setMr(Data?.mrNumber || "")
        setPassword(Data?.password || "")
    }, [Data])


    let UploadReport = async () => {
        try {
            console.log(Name, Test, Number, mr, reportImage)

            let reportFile;

            console.log("image uploading....", reportImage)
            const formData = new FormData()
            formData.append("image", reportImage)
            console.log("ceheck");

            const imageRes = await axios.post(`${BaseUrl}/reportImage/upload`, formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                }
            })
            console.log("imageRes", imageRes)
            reportFile = imageRes.data.imageUrl
            let reportText = imageRes.data.extractedText

            console.log("me Hon Report text ++++====>>>>><><>>>>>==>>", reportText)


            console.log(reportFile)


            let obj = {
                reportFile,
                status: "completed",
                ocrText : reportText,
                password : password,
                patientPhoneNumber : Number,
                mrNumber : mr,
                patientName : Name
            }

            let reponse = await axios.put(`${BaseUrl}/testSlip/uploadReport/${Data._id}`, obj)
            console.log(reponse.data)
            alert(reponse.data.message)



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
        <div>

            <Modal
                keepMounted
                open={open}
                onClose={handleClose}
                aria-labelledby="keep-mounted-modal-title"
                aria-describedby="keep-mounted-modal-description"
            >
                <Box sx={{
                    ...style,
                    width: 450,
                    borderRadius: "10px"
                }}>

                    <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold" }}>
                        Upload Patient Report
                    </Typography>

                    <Stack spacing={2}>

                        <TextField

                            variant="outlined"
                            fullWidth
                            value={Name}
                            onChange={(e) => setName(e.target.value)}
                        />

                        <TextField

                            variant="outlined"
                            fullWidth
                            value={Test}
                            onChange={(e) => setTest(e.target.value)}
                        />

                        <TextField
                            variant="outlined"
                            fullWidth
                            value={Number}
                            onChange={(e) => setNumber(e.target.value)}
                        />

                        <TextField

                            variant="outlined"
                            fullWidth
                            value={mr}
                            onChange={(e) => setMr(e.target.value)}
                        />

                        <Button
                            variant="contained"
                            component="label"
                            sx={{ bgcolor: "black", color: "white" }}
                        >
                            Select Report Files
                            <input hidden type="file" multiple onClick={(e) => setReportImage(e.target.files[0])} />
                        </Button>

                        <Button
                            variant="contained"
                            sx={{ bgcolor: "red", fontWeight: "bold", mt: 1 }}
                            onClick={UploadReport}
                        >
                            Upload Report
                        </Button>

                    </Stack>

                </Box>

            </Modal>
        </div>
    );
}
