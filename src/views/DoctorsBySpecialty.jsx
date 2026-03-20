import React, { useState } from 'react'
import { useDoctorsBySpecialty } from '../hooks/useDoctor';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import DoctorsBySpecialtyList from '../components/doctor/DoctorsBySpecialtyList';
import { useNavigate, useParams } from 'react-router-dom';

const DoctorsBySpecialty = () => {

    const { specialtyId } = useParams();
    const { doctors,loading,error } = useDoctorsBySpecialty(specialtyId);
    const [showAvailableSlots,setShowAvailableSlots] = useState(false);
    const [doctorId,setDoctorId] = useState(null);
    const navigate = useNavigate();


    if (loading) return <Loading/>;
    if (error) return <ErrorMessage message={error}/>;

    const handleDoctorClick = (doctor) => {
      navigate(`/availableSlots/${doctor.id}`);
    };

  return (
    <>
        <DoctorsBySpecialtyList doctors={doctors} onDoctorClick={handleDoctorClick}/>
    </>
  )
}

export default DoctorsBySpecialty