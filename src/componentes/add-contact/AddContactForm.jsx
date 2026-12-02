import { useContext, useState } from 'react'
import { ContactContext } from '../../context/ContactContext'
import './AddContactForm.css'

export default function AddContactForm() {
    const { addContact } = useContext(ContactContext)

    const [nombre, setNombre] = useState('')

    function handleSubmit(event) {
        event.preventDefault()

        if (!nombre.trim()) return

        addContact({ nombre })
        setNombre('')
    }

    return (
        <form className="add-contact" onSubmit={handleSubmit}>
            <input
                type="text"
                className="add-contact__input"
                placeholder="Nombre del nuevo contacto"
                aria-label="Nombre del nuevo contacto"
                value={nombre}
                onChange={(event) => setNombre(event.target.value)}
            />

            <button
                type="submit"
                className="add-contact__button"
                disabled={!nombre.trim()}
            >
                Agregar contacto
            </button>
        </form>
    )
}
