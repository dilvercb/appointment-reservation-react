import React, { useState } from 'react'
import SpecialtiesList from '../components/specialty/SpecialtiesList'
import { useSpecialties, useUpdateSpecialty, useCreateSpecialty } from '../hooks/specialtyHooks';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import SpecialtiesManagement from '../components/specialty/SpecialtiesManagement';
import SpecialtyEditForm from '../components/specialty/SpecialtyForm';

const Specialties = () => {

    const { specialties,loading,error,refetch} = useSpecialties();
    const [ showSpecialtyForm,setShowSpecialtyForm ] = useState(false);
    const [ specialty,setSpecialty] = useState(null);
    const { errorUpdate,loadingUpdate,editSpecialty,setErrorUpdate } = useUpdateSpecialty();
    const { addSpecialty,errorCreate,loadingCreate,setErrorCreate } = useCreateSpecialty();

  const updateSpecialty = async (values) => {
    try {
      await editSpecialty(specialty.id, values);
      setShowSpecialtyForm(false);
      refetch(); 
    } catch (err) {}
  };
    
  const createSpecialty = async (values) => {
    try{
      await addSpecialty(values);
      setShowSpecialtyForm(false);
      refetch();
    } catch (error) {}
  };

    if (loading) return <Loading/>;
    if (error) return <ErrorMessage message={error}/>

  return (
    <>
      <p className='text-lg font-semibold mt-6 mb-6'>LISTA DE ESPECIALIDADES</p>
      <button className='bg-blue-600 text-white font-semibold py-3 px-6 rounded-xl 
                hover:bg-blue-700 active:scale-95 
                transition-all duration-300 ease-in-out 
                shadow-md hover:shadow-xl 
                mt-6 cursor-pointer block m-auto mb-6'
                onClick={() => {setSpecialty(null);setShowSpecialtyForm(true)}}>
        NUEVA ESPECIALIDAD
      </button>
      <SpecialtiesManagement specialties={specialties} setShowSpecialtyForm={setShowSpecialtyForm} setSpecialty={setSpecialty}/>
      {showSpecialtyForm && <SpecialtyEditForm specialty={specialty} setShowSpecialtyForm={setShowSpecialtyForm} onCreate={createSpecialty} onUpdate={updateSpecialty} error={specialty? errorUpdate:errorCreate} loading={loadingCreate} setError={specialty?setErrorUpdate:setErrorCreate}/>}
    </>
  )
}

export default Specialties