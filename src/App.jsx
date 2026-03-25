import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './views/Home'
import LoginForm from './components/LoginForm'
import RegisterForm from './components/RegisterForm'
import Layout from './layout/Layout'
import DoctorsBySpecialtyList from './components/doctor/DoctorsBySpecialtyList'
import DoctorsList from './components/doctor/DoctorsList'
import PatientList from './components/patient/PatientList'
import { AuthProvider } from './context/AuthContext'
import Schedule from './components/schedule/SchedulesList'
import Doctors from './views/Doctors'
import DoctorsBySpecialty from './views/DoctorsBySpecialty'
import Schedules from './views/Schedules'
import PatientAppointments from './views/PatientAppointments'
import Patients from './views/Patients'
import Specialties from './views/Specialties'
import AvailableSlots from './views/AvailableSlots'
import PatientProfile from './views/PatientProfile'
import DoctorAppointments from './views/DoctorAppointments'
import NotFound from './views/NotFound'

function App() {
  
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route element={<Layout/>}>
            <Route path='/' element={<Home/>}/>
            <Route path='/specialty/:specialtyId' element={<DoctorsBySpecialty/>}/>  
            <Route path='/doctors' element={<Doctors/>}/>
            <Route path='/patients' element={<Patients/>}/>
            <Route path='/schedules' element={<Schedules/>}/>
            <Route path='/patientAppointments' element={<PatientAppointments/>}/>
            <Route path='/doctorAppointments' element={<DoctorAppointments/>}/>
            <Route path='/patient/profile' element={<PatientProfile/>}/>
            <Route path='/specialties' element={<Specialties/>}/>
            <Route path='/availableSlots/:doctorId' element={<AvailableSlots/>}/>
            <Route path='/login' element={<LoginForm/>}/>
            <Route path='/register' element={<RegisterForm/>}/>
            <Route path='*' element={<NotFound />} />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )

}

export default App
