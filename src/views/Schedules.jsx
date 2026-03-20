import React, { useState } from 'react'
import SchedulesList from '../components/schedule/SchedulesList'
import ScheduleForm from '../components/schedule/ScheduleForm';
import { useCreateSchedule, useSchedule } from '../hooks/useSchedule';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';

const Schedules = () => {

  const [showScheduleForm,setShowScheduleForm] = useState(false);
  const { schedule,loading,error,refetch } = useSchedule();
  const { addSchedule, loadingCreate, errorCreate,setErrorCreate } = useCreateSchedule();

  const handleCreateSchedule = async (values) => {
    const payload = Object.entries(values.schedule)
      .filter(([day, data]) => data.enabled)
      .map(([day, data]) => ({
        dayOfWeek: day.toUpperCase(),
        startTime: data.start,
        endTime: data.end,
      }));

    console.log(payload);
    try {
      await addSchedule(payload);
      console.log("Horario creado correctamente");
      setShowScheduleForm(false);
      refetch();
    } catch (error) {}
  };

  const handleOpenScheduleForm = () => {
    setShowScheduleForm(true);
  };

  const handleCloseScheduleForm = () => {
    setShowScheduleForm(false);
    setErrorCreate(null);
  };

  if (loading) return <Loading/>;
  if (error) return <ErrorMessage message={error}/>;

  return (
    <>
      <p className='text-lg font-semibold mt-6 mb-6'>MI HORARIO</p>
      <SchedulesList schedule={schedule}/>
      <button className='bg-amber-500 text-white font-semibold py-3 px-6 rounded-xl 
        hover:bg-amber-600 active:scale-95 
        transition-all duration-300 ease-in-out 
        shadow-md hover:shadow-xl 
        block mx-auto mt-6 cursor-pointer' 
        onClick={handleOpenScheduleForm}>
          EDITAR HORARIO
      </button>
      {showScheduleForm && <ScheduleForm setShowScheduleForm={setShowScheduleForm} onSubmit={handleCreateSchedule} errorCreate={errorCreate} onClose={handleCloseScheduleForm}/>}
    </>
    
  )
}

export default Schedules