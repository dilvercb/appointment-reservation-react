import React from 'react'
import DoctorAppointmentsList from '../components/appointment/DoctorAppointmentsList';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import { useDoctorAppointments } from '../hooks/useAppointment';

const DoctorAppointments = () => {

        const { appointments,loading,error } = useDoctorAppointments();
    
        if (loading) return <Loading/>;
        if (error) return <ErrorMessage message={error}/>;
  return (
    <>
        <DoctorAppointmentsList appointments={appointments}/>
    </>
  )
}

export default DoctorAppointments