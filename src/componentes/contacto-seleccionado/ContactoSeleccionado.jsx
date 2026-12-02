import { Link } from "react-router"
import "./ContactoSeleccionado.css"

export default function ContactoSeleccionado({ contact }) {
    return (
        <header className="chat-header">
            <Link to="/" className="chat-header__back" aria-label="Volver a la lista de contactos">
                ←
            </Link>

            <img
                src={contact.avatar}
                alt={`Foto de ${contact.nombre}`}
                className="chat-header__avatar"
            />

            <div className="chat-header__info">
                <h2 className="chat-header__name">{contact.nombre}</h2>
                <p className="chat-header__meta">
                    Última conexión: {contact.ultima_conexion}
                </p>
                {contact.estado && (
                    <p className="chat-header__estado">{contact.estado}</p>
                )}
            </div>

            <Link
                to={`/contact/${contact.id}/profile`}
                className="chat-header__profile"
            >
                Perfil
            </Link>
        </header>
    )
}
