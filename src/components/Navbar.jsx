import React, { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext';
import { getUserName } from '../utils/auth';

const Navbar = () => {

    const { isAuth,logout } = useContext(AuthContext);

  return (
    <nav className="flex flex-row justify-between p-3 border font-semibold rounded">
      <div>
        <a href="/" className="hover:text-blue-500 hover:bg-gray-100">
          RESERVA DE CITAS MEDICAS
        </a>
      </div>
      <ul className="flex flex-row gap-8">
        {isAuth && <li>Usuario: {getUserName()}</li>}
        <li>
        {isAuth ?
        <button onClick={logout} className="bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-1 rounded cursor-pointer">Cerrar sesión</button>
          :
        <Link className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded" to="/login">Iniciar sesión</Link>}
        </li>
      </ul>
    </nav>
  )
}

export default Navbar