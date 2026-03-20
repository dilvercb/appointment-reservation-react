import React, { useState } from 'react'
import DoctorsList from '../components/doctor/DoctorsList'
import { useDoctors, useUpdateDoctor } from '../hooks/useDoctor';
import Loading from '../components/Loading';
import DoctorForm from '../components/doctor/DoctorForm';
import { useCreateDoctor } from '../hooks/useDoctor';

const Doctors = () => {

  const [isDoctorFormOpen, setIsDoctorFormOpen] = useState(false);
  const { doctors,loading,error,refetch} = useDoctors();
  const { loadingCreate,errorCreate,setErrorCreate,addDoctor } = useCreateDoctor();
  const [doctor,setDoctor] = useState(null);
  const { loadingUpdate,errorUpdate,setErrorUpdate,editDoctor } = useUpdateDoctor();

  const handleCreateDoctor = async (values) => {
    const formattedValues = {
      ...values,
      idSpecialty: values.idSpecialty
        ? Number(values.idSpecialty)
        : null,
    };
  console.log(values);
    try {
      await addDoctor(formattedValues);
      console.log("Doctor creado correctamente");
      setIsDoctorFormOpen(false);
      refetch();
    } catch (error) {}
  };

  const handleUpdateDoctor = async (values) => {
        const formattedValues = {
      ...values,
      idSpecialty: values.idSpecialty
        ? Number(values.idSpecialty)
        : null,
    };
  console.log(values);
    try {
      await editDoctor(doctor.id,formattedValues);
      console.log("Doctor actualizado correctamente");
      setIsDoctorFormOpen(false);
      setDoctor(null);
      refetch();
    } catch (error) {}
  }

  const handleOpenDoctorForm = () => {
    setIsDoctorFormOpen(true);
  };

  const handleOpenDoctorFormAndDoctor = (element) => {
    setDoctor(element);
    setIsDoctorFormOpen(true);
  };

  const handleCloseDoctorForm = () => {
    setDoctor(null);
    setErrorCreate(null);
    setErrorUpdate(null);
    setIsDoctorFormOpen(false);
  };

  if (loading) return <Loading/>;
  if (error) return <p>{error}</p>;

  return (
    <>
      <p className='text-lg font-semibold mt-6 mb-6'>LISTA DE DOCTORES</p>
      <button className='bg-blue-600 text-white font-semibold py-3 px-6 rounded-xl 
            hover:bg-blue-700 active:scale-95 
            transition-all duration-300 ease-in-out 
            shadow-md hover:shadow-xl 
            mt-6 cursor-pointer block m-auto mb-6'
            onClick={handleOpenDoctorForm}>
        NUEVO DOCTOR
      </button>
      <DoctorsList doctors={doctors} onClick={handleOpenDoctorFormAndDoctor}/>
      {isDoctorFormOpen && <DoctorForm onSubmit={doctor?handleUpdateDoctor:handleCreateDoctor} onClose={handleCloseDoctorForm} doctor={doctor} error={doctor?errorUpdate:errorCreate} loadingDoctor={doctor?loadingUpdate:loadingCreate}/>}
    </>
  )
}

export default Doctors