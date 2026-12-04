import React, { useContext, useState } from 'react'

import { NavLink, useLocation, useNavigate } from 'react-router'
import { ContactContext } from '../../context/ContactContext'
import ConfirmModal from '../confirm-modal/ConfirmModal'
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
    //Utilizamos especificamente la lista de contactos y la baja
    const contacts = result.contacts
    const deleteContact = result.deleteContact

    const navigate = useNavigate()
    const location = useLocation()

    //Texto que el usuario escribe en el buscador (estado local del componente)
    const [busqueda, setBusqueda] = useState('')

    // Contacto que se quiere eliminar: mientras no sea null, se muestra el modal
    const [contactoAEliminar, setContactoAEliminar] = useState(null)

    function handleDelete(event, contact) {
        // Evitamos que el click navegue al detalle del contacto
        event.preventDefault()
        event.stopPropagation()

        // Abrimos el modal de confirmación en lugar del cartel del navegador
        setContactoAEliminar(contact)
    }

    function handleConfirmarEliminacion() {
        if (!contactoAEliminar) return

        // Si estabamos viendo ese contacto (o su perfil), volvemos al inicio
        const estaAbierto =
            location.pathname === `/contact/${contactoAEliminar.id}` ||
            location.pathname.startsWith(`/contact/${contactoAEliminar.id}/`)

        deleteContact(contactoAEliminar.id)
        setContactoAEliminar(null)

        if (estaAbierto) {
            navigate('/')
        }
    }

    function handleCancelarEliminacion() {
        setContactoAEliminar(null)
    }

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

        const estaActivo =
            location.pathname === `/contact/${contact.id}` ||
            location.pathname.startsWith(`/contact/${contact.id}/`)

        contactListJSX.push(
            //Usamos el id del contacto como clave unica de cada tarjeta (React pide esto)
            <div
                className={`contact-card${estaActivo ? ' contact-card--active' : ''}`}
                key={contact.id}
            >
                <NavLink
                    className="contact-card__link"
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
                <button
                    type="button"
                    className="contact-card__delete"
                    aria-label={`Eliminar a ${contact.nombre}`}
                    title="Eliminar contacto"
                    onClick={(event) => handleDelete(event, contact)}
                >
                    ✕
                </button>
            </div>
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
        <>
            <div className="contact-list">
                <input
                    type="search"
                    className="contact-list__search"
                    placeholder="Buscar contactos"
                    aria-label="Buscar contactos por nombre"
                    value={busqueda}
                    onChange={(event) => setBusqueda(event.target.value)}
                />
                <div className="contact-list__items">
                    {contenidoLista}
                </div>
            </div>

            <ConfirmModal
                open={contactoAEliminar !== null}
                title="Eliminar contacto"
                message={`¿Eliminar el contacto "${contactoAEliminar?.nombre ?? ''}"?`}
                confirmLabel="Eliminar"
                cancelLabel="Cancelar"
                onConfirm={handleConfirmarEliminacion}
                onCancel={handleCancelarEliminacion}
            />
        </>
    )
}
