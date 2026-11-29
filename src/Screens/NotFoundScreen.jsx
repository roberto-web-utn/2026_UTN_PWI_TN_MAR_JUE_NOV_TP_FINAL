import React from 'react'
import { Link } from 'react-router'
import Navbar from '../componentes/navbar/Navbar'
import './NotFoundScreen.css'

export default function NotFoundScreen() {
  return (
    <div className="not-found-screen">
        <Navbar/>
        <h1>Pagina no encontrada 404</h1>
        <Link to={'/home'}>Ir a la pantalla principal</Link>
    </div>
  )
}