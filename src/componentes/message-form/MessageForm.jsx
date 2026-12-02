import { useContext, useState } from "react"
import { ContactDetailContext } from "../../context/ContactDetailContext"
import "./MessageForm.css"

const PALABRA_PROHIBIDA = "Voldermort"

export default function MessageForm({ contact }) {
    const { addMessage } = useContext(ContactDetailContext) ?? {}
    const [content, setContent] = useState("")

    const contenidoLimpio = content.trim()
    const contieneProhibida = content
        .toLowerCase()
        .includes(PALABRA_PROHIBIDA.toLowerCase())
    const puedeEnviar = contenidoLimpio.length > 0 && !contieneProhibida

    function enviarMensaje() {
        if (!puedeEnviar || !addMessage) return

        addMessage(contact.id, contenidoLimpio)
        setContent("")
    }

    function manejarSubmit(evento) {
        evento.preventDefault()
        enviarMensaje()
    }

    function manejarKeyDown(evento) {
        // Enter envía; Shift+Enter hace salto de línea
        if (evento.key === "Enter" && !evento.shiftKey) {
            evento.preventDefault()
            enviarMensaje()
        }
    }

    return (
        <form className="message-form" onSubmit={manejarSubmit}>
            {contieneProhibida && (
                <p className="message-form__error" role="alert">
                    No puedes escribir la palabra: {PALABRA_PROHIBIDA}
                </p>
            )}

            <div className="message-form__row">
                <textarea
                    id="content"
                    name="content"
                    className="message-form__input"
                    placeholder="Escribe un mensaje"
                    aria-label="Contenido del mensaje"
                    value={content}
                    onChange={(evento) => setContent(evento.target.value)}
                    onKeyDown={manejarKeyDown}
                />

                <button
                    type="submit"
                    className="message-form__button"
                    disabled={!puedeEnviar}
                >
                    Enviar
                </button>
            </div>
        </form>
    )
}
