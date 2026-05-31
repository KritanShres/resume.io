import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../configs/api'
import { useDispatch } from 'react-redux'
import { logout } from '../app/features/authSlice'
import toast from 'react-hot-toast'


const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await api.post('/api/users/logout', {}, 
      { withCredentials: true })
    dispatch(logout())
    toast.success('Logged out successfully')
    navigate('/')
  } 
  return (
    <nav className="flex items-center justify-between w-full md:px-16 lg:px-24 xl:px-32 py-4">
      {/* Logo */}
      <a href="/">
        <svg width="200" height="50" viewBox="0 0 170 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="2" y="2" width="26" height="36" rx="3" stroke="#FF6900" strokeWidth="2.5"/>
          <path d="M8 12h14M8 18h14M8 24h10" stroke="#FF6900" strokeWidth="2.5" strokeLinecap="round"/>
          <text x="36" y="27" fontFamily="Arial, sans-serif" fontSize="22" fontWeight="600">
            <tspan fill="#343C6A">resume</tspan><tspan fill="#FF6900">.io</tspan>
          </text>
        </svg>
      </a>


      {/* Desktop Buttons */}
      <div className="max-md:hidden flex items-center gap-3">
        <button
          onClick={handleLogout}
          className="px-6 py-2.5 text-white bg-orange-500 hover:bg-orange-600 transition active:scale-95 rounded-full font-medium"
        >
          Logout
        </button>
      </div>

      {/* Hamburger */}
      <button
        aria-label="menu burger"
        className="size-6 md:hidden"
        onClick={() => setMenuOpen(true)}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 12h18M3 18h18M3 6h18" />
        </svg>
      </button>
    </nav>
  )
}

export default Navbar