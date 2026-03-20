import React from 'react'
import { usePatientAppointments } from '../hooks/useAppointment'
import Loading from '../components/Loading';
import PatientAppointmentsList from '../components/appointment/PatientAppointmentsList';
import ErrorMessage from '../components/ErrorMessage';

const PatientAppointments = () => {

    const { appointments,loading,error } = usePatientAppointments();

    if (loading) return <Loading/>;
    if (error) return <ErrorMessage message={error}/>;

  return (
    <>
        <PatientAppointmentsList appointments={appointments}/>
    </>
  )
}

export default PatientAppointments