import React, { useContext } from 'react'

import { Link } from 'react-router'
import { ContactContext } from '../../context/ContactContext'
import './ContactList.css'

export default function ContactList() {

    /* 
    Cuando consumimos el contexto mediante useContext(Context)
    la funcion nos retornara el "value" prop del <Context.Provider></.Provider>

    En este caso result es igual a providerValues en ContactContext
    */
    //Consumimos el estado global de ContactContext
    const result = useContext(ContactContext)
    console.log (result)
    //Utilizamos especificamente la lista de contactos
    const contacts = result.contacts


    //Si la lista de contactos esta vacia dar x mensaje
    if(contacts.length === 0){
        return <span>No hay contactos agregados</span>
    }

    //SINO
    //Generamos una lista de contactos JSX (tarjetas)
    const contactListJSX = []

    //Por cada contacto vamos llenando la lista de tarjetas 
    for(const contact of contacts){
        let ultimo_mensaje = contact.mensajes[contact.mensajes.length - 1].contenido
        contactListJSX.push(
            //Usamos el id del contacto como clave unica de cada tarjeta (React pide esto)
            <Link className="contact-card" key={contact.id} to={'/contact/' + contact.id} >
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
            </Link>
        )
    }
    //Renderizamos
    return (
        <div className="contact-list">
            {contactListJSX}
        </div>
    )
}