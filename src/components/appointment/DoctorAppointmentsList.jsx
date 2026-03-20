import React from 'react'
import { formatDate } from '../../utils/formatters'

const DoctorAppointmentsList = ({appointments}) => {
  return (
    <>
        {appointments?.length > 0 ? (
          <>
            <p className='p-3 text-2xl'>MIS CITAS</p>
            <div className='max-w-4xl m-auto'>
              {appointments.map((element) => (
                <div
                  key={element.id}
                  className="
                    w-[350px] m-2 p-3 mt-4 text-left
                    rounded-xl border border-cyan-200
                    bg-white text-cyan-900
                    inline-block
                  "
                >
                  <p>
                    <span className='font-semibold'>Especialidad:</span>{element.specialtyName}
                  </p>            
                  <p>
                    <span className='font-semibold'>Paciente:</span> {element.patientName}
                  </p>
                  <p >
                    <span className='font-semibold'>Fecha: </span>{formatDate(element.date)}
                  </p>
                  <p>
                    <span className='font-semibold'>Hora: </span>{element.time.substring(0, 5)}
                  </p>
                </div>
              ))}
            </div>
          </>
          ) : (
            <p className='text-2xl mt-5'>No hay citas disponibles.</p>
        )}  
    </>
  )
}

export default DoctorAppointmentsList