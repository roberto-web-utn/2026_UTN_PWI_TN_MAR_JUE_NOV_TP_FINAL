import { useContext } from "react"
import { Link } from "react-router"
import { ContactDetailContext } from "../context/ContactDetailContext"
import "./ContactProfileScreen.css"

export default function ContactProfileScreen() {
  const { contact_selected: contact } = useContext(ContactDetailContext) ?? {}

  if (!contact) {
    return (
      <div className="contact-profile contact-profile--empty">
        <p>Contacto no encontrado</p>
        <Link to="/">Volver al inicio</Link>
      </div>
    )
  }

  return (
    <div className="contact-profile">
      <Link to={`/contact/${contact.id}`} className="contact-profile__back">
        ← Volver al chat
      </Link>

      <section className="contact-profile__card">
        <img
          src={contact.avatar}
          alt={`Foto de ${contact.nombre}`}
          className="contact-profile__avatar"
        />
        <h1 className="contact-profile__name">{contact.nombre}</h1>

        <dl className="contact-profile__data">
          <div>
            <dt>Última conexión</dt>
            <dd>{contact.ultima_conexion}</dd>
          </div>
          <div>
            <dt>Estado</dt>
            <dd>{contact.estado}</dd>
          </div>
        </dl>
      </section>
    </div>
  )
}
