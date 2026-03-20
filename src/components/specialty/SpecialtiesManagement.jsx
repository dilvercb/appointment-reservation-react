import React, { useState } from 'react'
import { FaEdit, FaTrash } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import SpecialtyEditForm from './SpecialtyForm';
import { useUpdateSpecialty } from '../../hooks/specialtyHooks';

const SpecialtiesManagement = ({specialties,setShowSpecialtyForm,setSpecialty}) => {

  const handleClick = (element) => {
    setSpecialty(element);
    setShowSpecialtyForm(true);
  };

  return (
    <>
      {specialties.length === 0 ? (
        <p>No hay especialidades disponibles</p>
      ) : (
      <div className="border border-gray-400 rounded overflow-hidden m-auto inline-block">
        <table className='w-full'>
          <thead className='bg-green-700 text-white'>
            <tr>
                <th className='p-3'>Id</th>
                <th className='p-3'>Nombre</th>
                <th className='p-3'>Estado</th>
                <th className='p-3'>Editar</th>
            </tr>
          </thead>
          <tbody className='bg-green-50 p-4'>
          {specialties?.map(element =>(
            <tr key={element.id}>
              <td className='p-1'>{element.id}</td>
              <td className='p-1'>{element.name}</td>
              <td className='p-1'>{element.active ? "Activo" : "Inactivo"}</td>
              <td className='p-1'>
                <button title="Editar" className='cursor-pointer' onClick={() => handleClick(element)}>
                  <FaEdit size={17} color="blue" />
                </button>
              </td>
            </tr>
          ))}
          </tbody>
        </table>
      </div>
      )}
      {/* {showSpecialtyEditForm && <SpecialtyEditForm setShowSpecialtyEditForm={setShowSpecialtyEditForm} specialty={specialty}/>} */}
    </>
  )
}

export default SpecialtiesManagement