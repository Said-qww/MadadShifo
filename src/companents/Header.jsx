import React, { useState } from 'react'
import { NavLink } from 'react-router'
import Logo from '../assets/Logo.png'

const Header = () => {
  const [isOpen, setIsOpen] = useState(false)

  const linkClass = ({ isActive }) =>
    `relative w-fit transition-colors duration-300 hover:text-red-700 active:text-red-500 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:bg-red-700 after:transition-all after:duration-300 ${
      isActive ? 'text-red-700 after:w-full' : 'after:w-0'
    }`

  return (
    <div className='flex w-full shadow py-1 px-4 md:px-10 lg:px-20 justify-between fixed bg-white items-center z-50'>
      <img className='h-16 md:h-25' src={Logo} alt="" />

      <div className='hidden md:flex w-100 justify-between self-center gap-6'>
        <NavLink className={linkClass} to="/" end>Bosh sahifa</NavLink>
        <NavLink className={linkClass} to="/Xizmatlar">Xizmatlar</NavLink>
        <NavLink className={linkClass} to="/Contact">Contact</NavLink>
      </div>

      <button onClick={() => setIsOpen(!isOpen)} className='md:hidden block p-2'>
        <svg xmlns="http://w3.org" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-6 h-6">
          {isOpen ? (
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {isOpen && (
        <div className='absolute top-full left-0 w-full bg-white flex flex-col p-5 gap-4 shadow-md md:hidden'>
          <NavLink onClick={() => setIsOpen(false)} className={linkClass} to="/" end>Bosh sahifa</NavLink>
          <NavLink onClick={() => setIsOpen(false)} className={linkClass} to="/Xizmatlar">Xizmatlar</NavLink>
          <NavLink onClick={() => setIsOpen(false)} className={linkClass} to="/Contact">Contact</NavLink>
        </div>
      )}
    </div>
  )
}

export default Header
