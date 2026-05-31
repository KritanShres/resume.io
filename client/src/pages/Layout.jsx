import React from 'react';
import { Outlet } from 'react-router-dom';
import { useSelector } from "react-redux"
import Navbar from '../components/Navbar'
import Loader from "../components/Loader"
import Login from "../pages/Login"

const Layout = () => {
  const {user, loading} = useSelector(state => state.auth)

  if(loading) { 
    return <Loader />
  }
  return (
    <div>
      { 
        user ? (      
      <div className='min-h-screen bg-cover bg-center' style={{
        backgroundImage:
          "url('https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/hero/dot-pattern-bg.svg')",
      }}>
        <Navbar />
        <Outlet />
      </div>) : (
        <Login />
      )

      }
    </div>
  )
}

export default Layout
