import React from 'react'
import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <div className='mt-8'>
      <h1 className="text-4xl font-bold text-gray-800">404</h1>
      
      <p className="mt-1 text-xl text-gray-600">
        Página no encontrada
      </p>

      <Link
        to="/"
        className="inline-block mt-8 px-6 py-3 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600 transition"
      >
        Volver al inicio
      </Link>
    </div>
  )
}

export default NotFound