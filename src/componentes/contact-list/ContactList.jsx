import React, { useContext, useState } from 'react'

import { NavLink } from 'react-router'
import { ContactContext } from '../../context/ContactContext'
import './ContactList.css'

//Pasamos el texto a minusculas y le quitamos las tildes
//Asi "maria" encuentra a "María" y "pepe" a "PEPE"
function normalizar(texto) {
    return texto
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
}

export default function ContactList() {

    /* 
    Cuando consumimos el contexto mediante useContext(Context)
    la funcion nos retornara el "value" prop del <Context.Provider></.Provider>

    En este caso result es igual a providerValues en ContactContext
    */
    //Consumimos el estado global de ContactContext
    const result = useContext(ContactContext)
    //Utilizamos especificamente la lista de contactos
    const contacts = result.contacts

    //Texto que el usuario escribe en el buscador (estado local del componente)
    const [busqueda, setBusqueda] = useState('')

    //Filtramos los contactos por nombre a medida que se escribe
    const busquedaNormalizada = normalizar(busqueda.trim())
    const contactosFiltrados = contacts.filter((contact) =>
        normalizar(contact.nombre).includes(busquedaNormalizada)
    )

    //Generamos una lista de contactos JSX (tarjetas)
    const contactListJSX = []

    //Por cada contacto filtrado vamos llenando la lista de tarjetas 
    for(const contact of contactosFiltrados){
        const ultimo_mensaje = contact.mensajes.length > 0
            ? contact.mensajes[contact.mensajes.length - 1].contenido
            : 'Sin mensajes'

        contactListJSX.push(
            //Usamos el id del contacto como clave unica de cada tarjeta (React pide esto)
            <NavLink
                className={({ isActive }) =>
                    `contact-card${isActive ? ' contact-card--active' : ''}`
                }
                key={contact.id}
                to={'/contact/' + contact.id}
            >
                <img
                    src={contact.avatar}
                    alt={`Foto de ${contact.nombre}`}
                    className="contact-card__avatar"
                />
                <div className="contact-card__body">
                    <div className="contact-card__top">
                        <h2 className="contact-card__name">{contact.nombre}</h2>
                        <span className="contact-card__time">{contact.ultima_conexion}</span>
                    </div>
               <p className="contact-card__message">{ultimo_mensaje}</p>
                </div>
            </NavLink>
        )
    }

    //Mensaje segun el caso: no hay contactos o el buscador no encontro coincidencias
    let contenidoLista

    if(contacts.length === 0){
        contenidoLista = <span>No hay contactos agregados</span>
    } else if(contactosFiltrados.length === 0){
        contenidoLista = <p className="contact-list__empty">No se encontraron contactos</p>
    } else {
        contenidoLista = contactListJSX
    }

    //Renderizamos
    return (
        <div className="contact-list">
            <input
                type="search"
                className="contact-list__search"
                placeholder="Buscar contactos"
                aria-label="Buscar contactos por nombre"
                value={busqueda}
                onChange={(event) => setBusqueda(event.target.value)}
            />
            {contenidoLista}
        </div>
    )
}
