import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from './pages/Home.jsx';
import Layout from "./pages/Layout.jsx";
import ResumeBuilder from "./pages/ResumeBuilder.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Preview from "./pages/Preview.jsx";
import Login from "./pages/Login.jsx";
import { useDispatch } from "react-redux";
import api from "./configs/api.js";
import { login, setLoading } from "./app/features/authSlice.js";
import { useEffect } from "react";
import {Toaster} from 'react-hot-toast';

function App() {
  const dispatch = useDispatch()

  const getUserData = async () => { 
    try {
      const { data } = await api.get('/api/users/data', { 
        withCredentials: true
      })
      if (data.user) { 
        dispatch(login({ user: data.user }))
      }
      dispatch(setLoading(false))
    } catch (error) {
      dispatch(setLoading(false))
      console.log(error.message)
    }
  }

  useEffect(() => {
    getUserData()
  }, [])

  return (
    <>
      <Toaster />
      <Routes> 
        <Route path = "/" element = {<Home />} />
        <Route path = "app" element = {<Layout />}> 
          <Route index element = {<Dashboard />} /> 
          <Route path = 'builder/:resumeId' element = {<ResumeBuilder />} /> 
        </Route>
        <Route path = 'view/:resumeId' element = {<Preview />}/>
        <Route path = 'login' element = {<Login />} />
      </Routes>
    </>
  )
}

export default App
