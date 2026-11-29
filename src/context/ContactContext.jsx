
import { createContext, useState } from "react"

//Creamos el contexto
export const ContactContext = createContext()


//Creamos el componente proveedor de contexto
export function ContactContextProvider(props) {
    console.log ('funciona el contexto')
    const initialContactState = [
        {
            nombre: 'Pepe',
            id: 1,
            avatar: '/avatars/pepe.png',
            ultima_conexion: 'Hoy 17:30',
            estado: 'Baila y se feliz que la vida es una.',
            mensajes: [
                {
                    autor: 'YO',
                    contenido: "Hola!",
                    estado: "VISTO",
                    fecha: "Hoy a las 15:30"
                },
                {
                    autor: 'Pepe',
                    contenido: "Hola!",
                    estado: "VISTO",
                    fecha: "Hoy a las 16:30"
                },
                {
                    autor: 'YO',
                    contenido: "Que tal?",
                    estado: "RECIBIDO",
                    fecha: "Hoy a las 19:30"
                }
            ]
        },
        {
            nombre: 'Maria',
            id: 2,
            avatar: '/avatars/maria.png',
            ultima_conexion: 'Hoy 14:30',
            estado: 'Siempre de dia',
            mensajes: [
                {
                    autor: 'YO',
                    contenido: "Hola!",
                    estado: "VISTO",
                    fecha: "Hoy a las 15:30"
                },
                {
                    autor: 'Pepe',
                    contenido: "Hola!",
                    estado: "VISTO",
                    fecha: "Hoy a las 16:30"
                },
                {
                    autor: 'YO',
                    contenido: "sigsag?",
                    estado: "RECIBIDO",
                    fecha: "Hoy a las 19:30"
                }
            ]
        }
    ]


    const [contacts, setContacts] = useState(initialContactState)

    function getContactById(contact_id) {
        for (const contact of contacts) {
            if (String(contact.id) === String(contact_id)) {
                return contact
            }
        }
        return null
    }

    const providerValues = {
        contacts: contacts,
        getContactById: getContactById
    }


    //Este providerValues es el objeto que retorna mi contexto cuando se lo quiera consumir
    
    return (
        <ContactContext.Provider
            value={providerValues}
        >
            {props.children}
        </ContactContext.Provider>
    )
}