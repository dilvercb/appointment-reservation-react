import React, { useState } from 'react'
import PatientProfileCard from '../components/patient/PatientProfileCard'
import { usePatientProfile, useUpdatePatient } from '../hooks/usePatient'
import Loading from '../components/Loading';
import PatientProfileForm from '../components/patient/PatientProfileForm';
import ErrorMessage from '../components/ErrorMessage';

const PatientProfile = () => {

  const {patient,loading,error,refetch} = usePatientProfile();
  const [showPatientProfileForm,setShowPatientProfileForm] = useState(false);
  const { editPatient,errorUpdate,setErrorUpdate } = useUpdatePatient();

  const handleOpenPatientProfileForm = () => {
    setShowPatientProfileForm(true);
  };

  const handleClosePatientProfileForm = () => {
    setShowPatientProfileForm(false);
    setErrorUpdate(null);
  };

  const handleUpdatePatient = async (values) => {
    console.log(values);
    try {
      await editPatient(values);
      console.log("Paciente actualizado correctamente");
      setShowPatientProfileForm(false);
      refetch();
    } catch (error) {}
  };

    if (loading) return <Loading/>;
    if (error) return <ErrorMessage message="Ocurrió un error" />;

  return (
    <div>
      <PatientProfileCard patient={patient} onClick={handleOpenPatientProfileForm}/>
      {showPatientProfileForm && <PatientProfileForm patient={patient} onSubmit={handleUpdatePatient} onClose={handleClosePatientProfileForm} error={errorUpdate}/>}
    </div>
  )
}

export default PatientProfile