import React from 'react'
import { Link } from 'react-router'
import './Navbar.css'

export default function Navbar() {
  return (
    <header className="navbar">
      <h2 className="navbar__brand">WhatsApp</h2>
      <nav className="navbar__links">
            <Link to={'/'}>Home</Link>
            <Link to={'/login'}>Login</Link>
            <Link to={'/register'}>Register</Link>
        </nav>
    </header>
  )
}