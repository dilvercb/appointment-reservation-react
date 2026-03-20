import React, { useContext, useState } from 'react'
import Navbar from '../components/Navbar'
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { AuthContext } from '../context/AuthContext';

const Layout = () => {

  const {isAuth} = useContext(AuthContext);

  return (
    <div className="h-screen flex flex-col">
      <Navbar/>
      <div className="flex flex-1">
        {isAuth && <Sidebar />}
        <main className="flex-1 overflow-auto bg-green-300">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default Layout