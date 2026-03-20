import React from 'react'
import SpecialtiesList from '../components/specialty/SpecialtiesList'
import { useActiveSpecialties } from '../hooks/useActiveSpecialty';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';

const Home = () => {

  const { activeSpecialties,loading,error} = useActiveSpecialties();

  if (loading) return <Loading/>;
  if (error) return <ErrorMessage message={error}/>

  return (
    <>
      <p className='text-3xl font-semibold my-6'>Reserva de citas médicas</p>
      <h1 className='text-2xl'>ESPECIALIDADES:</h1>
      <p className='my-4'>Seleccione una especialidad para ver los doctores y sus horarios disponibles.</p>
      <SpecialtiesList activeSpecialties={activeSpecialties}/>
    </>
  )
}

export default Home