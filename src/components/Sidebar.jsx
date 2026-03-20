import React from 'react'
import { Link } from 'react-router-dom'
import { getUserRole } from '../utils/auth'

const Sidebar = () => {

  const role = getUserRole();

  return (
    <aside className="bg-green-400 w-52 p-4 border-r">
        <nav className="space-y-2">
          {role.includes("ROLE_ADMIN") && (
            <>
              <Link
                to="/doctors"
                className="block px-4 py-2 rounded bg-blue-100 hover:bg-blue-200 text-gray-700 font-medium"
              >
                Gestión de doctores
              </Link>
              <Link
                to="/patients"
                className="block px-4 py-2 rounded bg-blue-100 hover:bg-blue-200 text-gray-700 font-medium"
              >
                Lista de pacientes
              </Link>
              <Link
                to="/specialties"
                className="block px-4 py-2 rounded bg-blue-100 hover:bg-blue-200 text-gray-700 font-medium"
              >
                Gestión de especialidades
              </Link>
            </>
          )}

          {role.includes("ROLE_DOCTOR") && (
            <>
              <Link
                to="/schedules"
                className="block px-4 py-2 rounded bg-blue-100 hover:bg-blue-200 text-gray-700 font-medium"
              >
                Mi horario
              </Link>
              <Link
                to="/doctorAppointments"
                className="block px-4 py-2 rounded bg-blue-100 hover:bg-blue-200 text-gray-700 font-medium"
              >
                Mis citas
              </Link>
            </>
          )}

          {role.includes("ROLE_PATIENT") && (
            <>
              <Link
                to="/patientAppointments"
                className="block px-4 py-2 rounded bg-blue-100 hover:bg-blue-200 text-gray-700 font-medium"
              >
                Mis citas
              </Link>
              <Link
                to="/patient/profile"
                className="block px-4 py-2 rounded bg-blue-100 hover:bg-blue-200 text-gray-700 font-medium"
              >
                Mi perfil
              </Link>
            </>
          )}
        </nav>
    </aside>
  )
}

export default Sidebar