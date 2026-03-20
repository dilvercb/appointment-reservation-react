import React from 'react'
import { usePatients } from '../../hooks/usePatient';
import { FaEdit, FaTrash } from 'react-icons/fa';

const PatientList = ({patients}) => {

  return (
    <>
      <p className='text-lg font-semibold mt-6 mb-6'>LISTA DE PACIENTES</p>
      {patients.length === 0 ? (
        <p>No hay pacientes disponibles</p>
      ) : (
      <div className="border border-gray-400 rounded overflow-hidden m-auto inline-block">
        <table className='w-full'>
          <thead className='bg-green-700 text-white'>
            <tr>
                <th className='p-3'>Nombre</th>
                <th className='p-3'>Apellido</th>
                <th className='p-3'>Correo</th>
                <th className='p-3'>Teléfono</th>
                <th className='p-3'>Fecha de nacimiento</th>
                <th className='p-3'>Historial médico</th>
            </tr>
          </thead>
          <tbody className='bg-green-50 p-4'>
          {patients?.map(element =>(
            <tr key={element.id}>
              <td className='p-1'>{element.name}</td>
              <td className='p-1'>{element.lastName}</td>
              <td className='p-1'>{element.username}</td>
              <td className='p-1'>{element.phone}</td>
              <td className='p-1'>{element.dateOfBirth}</td>
              <td className='p-1'>{element.medicalHistory}</td>
            </tr>
          ))}
          </tbody>
        </table>
      </div>
      )}
    </>
  )
}

export default PatientList