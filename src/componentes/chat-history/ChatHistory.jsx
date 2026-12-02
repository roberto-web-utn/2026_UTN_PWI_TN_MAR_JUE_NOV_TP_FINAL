import { useEffect, useRef } from "react"
import MessageBubble from "../message-bubble/MessageBubble"
import "./ChatHistory.css"

export default function ChatHistory({ messages = [] }) {
    const endRef = useRef(null)

    // Autoscroll al último mensaje cada vez que cambia la cantidad
    useEffect(() => {
        endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" })
    }, [messages.length])

    return (
        <section className="chat-history">
            {messages.length === 0 ? (
                <p className="chat-history__empty">Aún no hay mensajes</p>
            ) : (
                messages.map((message, index) => (
                    <MessageBubble
                        key={`${index}-${message.fecha}`}
                        message={message}
                    />
                ))
            )}

            <div ref={endRef} />
        </section>
    )
}
