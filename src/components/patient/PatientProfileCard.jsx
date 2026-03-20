import React from 'react'
import ErrorMessage from '../ErrorMessage';

const PatientProfileCard = ({patient,onClick}) => {

    if (!patient) return null;
    
  return (
    <div className="max-w-md mx-auto mt-10 bg-white shadow-lg rounded-lg overflow-hidden border border-gray-200">
      {/* Header */}
      <div className="bg-blue-500 text-white p-4">
        <h2 className="text-xl font-semibold">Mi perfil</h2>
      </div>

      {/* Body */}
      <div className="p-6 space-y-4">
        <div className="flex justify-between">
          <span className="font-semibold text-gray-700">ID:</span>
          <span className="text-gray-800">{patient.id}</span>
        </div>
        <div className="flex justify-between">
          <span className="font-semibold text-gray-700">Nombre:</span>
          <span className="text-gray-800">{patient.name}</span>
        </div>
        <div className="flex justify-between">
          <span className="font-semibold text-gray-700">Apellido:</span>
          <span className="text-gray-800">{patient.lastName}</span>
        </div>
        <div className="flex justify-between">
          <span className="font-semibold text-gray-700">Email:</span>
          <span className="text-gray-800">{patient.username}</span>
        </div>
        <div className="flex justify-between">
          <span className="font-semibold text-gray-700">Phone:</span>
          <span className="text-gray-800">{patient.phone}</span>
        </div>

        <div className="flex justify-between">
          <span className="font-semibold text-gray-700">Date of Birth:</span>
          <span className="text-gray-800">{patient.dateOfBirth}</span>
        </div>

        <div className="flex justify-between">
          <span className="font-semibold text-gray-700">Medical History:</span>
          <span className="text-gray-800">{patient.medicalHistory ?? "No history available"}</span>
        </div>
      </div>

      {/* Footer / Actions */}
      <div className="bg-gray-50 p-4 text-center">
        <button onClick={onClick} className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition cursor-pointer">
          EDITAR PERFIL
        </button>
      </div>
    </div>
  )
}

export default PatientProfileCard