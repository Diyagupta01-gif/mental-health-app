import React from 'react'
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom'

import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Chat from './pages/Chat'
import Journal from './pages/Journal'
import Emergency from './pages/Emergency'
import Navbar from './components/Navbar'
import About from './pages/About'
import Home from './pages/Home'

// 🔒 Protected Route Wrapper
const PrivateRoute = () => {
  return localStorage.getItem('token') ? <Outlet /> : <Navigate to="/login" />
}

// 🎯 Layout for logged-in pages
const ProtectedLayout = () => {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* 🌐 PUBLIC */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* 🔒 PROTECTED */}
        <Route element={<PrivateRoute />}>
          <Route element={<ProtectedLayout />}>

            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/chat" element={<Chat />} />
            <Route path="/journal" element={<Journal />} />
            <Route path="/emergency" element={<Emergency />} />

          </Route>
        </Route>

      </Routes>
    </BrowserRouter>
  )
}

export default App