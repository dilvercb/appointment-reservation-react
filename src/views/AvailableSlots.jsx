import React from 'react'
import { useParams } from 'react-router-dom';
import AvailableSlotsList from '../components/availableSlot/AvailableSlotsList';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import { useAvailableSlotsByDoctor } from '../hooks/useAvailableSlot';

const AvailableSlots = () => {

    const { doctorId } = useParams();
    const { availableSlots,loading,error } = useAvailableSlotsByDoctor(doctorId);

    if (!doctorId) return null;

    if (loading) return <Loading/>;
    if (error) return <ErrorMessage message={error}/>;

  return (
    <>
        <AvailableSlotsList availableSlots={availableSlots} doctorId={doctorId}/>
    </>
  )
}

export default AvailableSlots