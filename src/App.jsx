import { Route, Routes } from 'react-router-dom'
import './App.css'
import { Login, Home } from './Pages'
import { AllPetientRegister, UserRegister, PatientDetail, UploadReports } from './Admin'
import AuthRoute from './Routes/AuthRoute'
import PatientProtal from './Routes/PatientProtal'
import AdminRoute from './Routes/AdminRoute'

function App() {


  return (
    <>
      <Routes>
        {/* Auth */}
        <Route element={<AuthRoute />}>
          <Route path='/' element={<Login />} />
        </Route>

        {/* Patient Protal */}
        <Route element={<PatientProtal />}>
          <Route path='/home' element={<Home />} />
        </Route>


        {/* Admin Side */}
        <Route element={<AdminRoute />}>
          <Route path="/Admin/home" element={<AllPetientRegister />} />
          <Route path="/Admin/userRegister" element={<UserRegister />} />
          <Route path="/Admin/patientDetail/:id" element={<PatientDetail />} />
          <Route path="/Admin/uploadReports" element={<UploadReports />} />
        </Route>

      </Routes>
    </>
  )
}

export default App

