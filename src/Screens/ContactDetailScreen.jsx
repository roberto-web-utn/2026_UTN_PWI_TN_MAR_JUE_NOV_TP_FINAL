import { useContext } from "react"
import { Link } from "react-router"
import { ContactDetailContext } from "../context/ContactDetailContext"
import ContactoSeleccionado from "../componentes/contacto-seleccionado/ContactoSeleccionado"
import ChatHistory from "../componentes/chat-history/ChatHistory"
import MessageForm from "../componentes/message-form/MessageForm"
import "./ContactDetailScreen.css"

export default function ContactDetailScreen() {
  const contactDetailContextValues = useContext(ContactDetailContext)
  const contact = contactDetailContextValues?.contact_selected

  // Guard: la URL puede apuntar a un contacto inexistente
  if (!contact) {
    return (
      <div className="contact-detail contact-detail--empty">
        <p>Contacto no encontrado</p>
        <Link to="/">Volver al inicio</Link>
      </div>
    )
  }

  return (
    <div className="contact-detail">
      <ContactoSeleccionado contact={contact} />
      <ChatHistory messages={contact.mensajes} />
      <MessageForm contact={contact} />
    </div>
  )
}
