import "./MessageBubble.css"

export default function MessageBubble({ message }) {
    const isOwn = message.autor === "YO"

    return (
        <article
            className={`message-bubble ${isOwn ? "message-bubble--own" : "message-bubble--other"}`}
        >
            <p className="message-bubble__content">{message.contenido}</p>
            <footer className="message-bubble__meta">
                <span className="message-bubble__date">{message.fecha}</span>
                {message.estado && (
                    <span className="message-bubble__status">{message.estado}</span>
                )}
            </footer>
        </article>
    )
}
