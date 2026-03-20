import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import { useDoctorsBySpecialty } from '../../hooks/useDoctor';
import Loading from '../Loading';
import { FaUserDoctor } from "react-icons/fa6";

const DoctorsBySpecialtyList = ({doctors,onDoctorClick}) => {

  return (
    <>
      <p className='text-2xl mt-4'>Especialidad de {doctors.specialtyName}</p>
      <p className='mt-4 mb-4 select-none'>Selecciona un doctor para ver su horario:</p>
      <div className='flex flex-col items-center'>
        {doctors.doctors?.length > 0 ? (
          doctors.doctors.map((element) => (
            <button
              key={element.id}
              type="button"
              onClick={() => onDoctorClick(element)}
              className="
                w-96 mb-4 mr-2 p-5 text-left
                rounded-xl border border-cyan-200
                bg-white text-cyan-900
                cursor-pointer
                transition-all duration-200
                hover:bg-cyan-600 hover:text-white
                hover:shadow-lg hover:-translate-y-1
                focus:outline-none focus:ring-2 focus:ring-cyan-500
                flex items-center gap-4"
            >
              <FaUserDoctor size={25}/>
              <span className="text-xl font-semibold">
                {element.name} {element.lastName}
              </span>
            </button>
          ))

            ) : (
            <p className='text-2xl mt-5'>No hay doctores disponibles.</p>
        )} 
      </div> 
    </>
  )
}

export default DoctorsBySpecialtyList