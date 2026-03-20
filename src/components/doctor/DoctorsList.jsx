import React, { useEffect } from 'react'
import { useDoctors } from '../../hooks/useDoctor'
import { FaEdit, FaTrash, FaUser } from 'react-icons/fa'

const DoctorsList = ({doctors,onClick}) => {

  return (
      <>
      {doctors.length === 0 ? (
        <p>No hay doctores disponibles</p>
      ) : (
        <div className="border border-gray-400 rounded overflow-hidden m-auto inline-block">
          <table className='w-full'>
            <thead className='bg-green-700 text-white'>
              <tr>
                  <th className='p-3'>Nombre</th>
                  <th className='p-3'>Apellido</th>
                  <th className='p-3'>Correo</th>
                  <th className='p-3'>Especialidad</th>
                  <th className='p-3'>Nro licencia</th>
                  <th className='p-3'>Estado</th>
                  <th className='p-3'>Editar</th>
              </tr>
            </thead>
            <tbody className='bg-green-50 p-4'>
            {doctors?.map(element =>(
              <tr key={element.id}>
                <td className='p-1'>{element.name}</td>
                <td className='p-1'>{element.lastName}</td>
                <td className='p-1'>{element.username}</td>
                <td className='p-1'>{element.specialty}</td>
                <td className='p-1'>{element.licenseNumber}</td>
                <td className='p-1'>{element.active ? "Activo" : "Inactivo"}</td>
                <td className='p-1'>
                  <button title="Editar" className='cursor-pointer' onClick={()=>onClick(element)}>
                    <FaEdit size={17} color="blue" />
                  </button>
                </td>
              </tr>
            ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  )
}

export default DoctorsList