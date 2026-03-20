import React from 'react'
import { usePatients } from '../hooks/usePatient';
import PatientList from '../components/patient/PatientList';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';

const Patients = () => {

    const { patients,loading,error } = usePatients();

    if (loading) return <Loading/>;
    if (error) return <ErrorMessage message={error}/>

  return (
    <PatientList patients={patients}/>
  )
}

export default Patients