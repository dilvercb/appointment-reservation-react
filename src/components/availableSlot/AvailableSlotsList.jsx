import React, { useState } from 'react'
import { formatearFechaCorta, formatearHoraRango } from '../../utils/formatters';
import AppointmentForm from '../appointment/AppointmentForm';

const AvailableSlotsList = ({availableSlots,doctorId}) => {
    const [showAppointmentForm,setShowAppointmentForm] = useState(false);
    const [appointmentData, setAppointmentData] = useState({
        fecha: null,
        hora: null,
        doctorId: doctorId
    });

    const reservarCita = (fecha,hora) => {
        setAppointmentData({ fecha, hora, doctorId });
        console.log(appointmentData);
        setShowAppointmentForm(true);
    }
    
  return (
        <div className='flex items-center justify-center mt-5'>
            <div className="bg-white p-6 rounded-lg">
            {availableSlots?.availableSlotResponseList.length > 0 ? (
                <>
                    <p className='text-left'><span className='font-semibold'>Médico: </span>{availableSlots.nameDoctor}</p>
                    <p className='text-left'><span className='font-semibold'>Especialidad: </span>{availableSlots.specialty}</p>
                    <table className='bg-amber-200 m-auto mt-4'>
                        <thead>
                            <tr>
                                <th className='border px-8 py-1.5'>Horas</th>
                                {availableSlots?.dates.map(element =>(
                                    <th className='border px-4' key={element}>{formatearFechaCorta(element)}</th>
                                ) )}
                            </tr>
                        </thead>
                        <tbody>
                            {availableSlots?.hours.map(hora => (
                                <tr key={hora}>
                                    <td className='border border-gray-400 bg-green-200'>{formatearHoraRango(hora)}</td>
                                    {availableSlots.dates?.map(fecha =>{
                                        const dato = availableSlots.availableSlotResponseList.find(d => d.date == fecha && d.startTime == hora);
                                        return (
                                            <td key={`${fecha}-${hora}`}>
                                            {/* {dato? <p onClick={()=>reservarCita(fecha,hora)} className='rounded bg-green-300 text-xs hover:bg-green-500 hover:text-white cursor-pointer'>{dato.available?"Disponible":"x"}</p> : "x"} */}
                                                {dato ? (
                                                    dato.available ? (
                                                        <p
                                                        onClick={() => reservarCita(fecha, hora)}
                                                        className="rounded bg-green-300 text-xs hover:bg-green-500 hover:text-white cursor-pointer"
                                                        >
                                                        Disponible
                                                        </p>
                                                    ) : (
                                                        <p>x</p>
                                                    )
                                                ) : (
                                                <p>x</p>
                                                )}
                                            </td>
                                        );
                                    })}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </>
            ):(
              <p>No hay horarios disponibles.</p>
            )}
            </div>
            {showAppointmentForm && <AppointmentForm setShowAppointmentForm={setShowAppointmentForm} appointmentData={appointmentData}/>}
        </div>
  )
}

export default AvailableSlotsList