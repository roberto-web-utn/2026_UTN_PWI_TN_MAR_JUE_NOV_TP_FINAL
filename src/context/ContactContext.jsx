
import { createContext, useState } from "react"

//Creamos el contexto
export const ContactContext = createContext()

// Avatares disponibles según el género del nombre
const AVATARES_MASCULINOS = [
    '/avatars/pepe.png',
    '/avatars/jose.png',
    '/avatars/juan.png',
    '/avatars/oscar.png',
    '/avatars/pablo.png',
    '/avatars/pedro.png'
]

const AVATARES_FEMENINOS = [
    '/avatars/maria.png',
    '/avatars/laura.png',
    '/avatars/patricia.png',
    '/avatars/silvia.png'
]

const AVATAR_POR_DEFECTO = '/avatars/usuario.svg'

// Nombres que no siguen la regla de la terminación (a = femenino, o = masculino)
const NOMBRES_FEMENINOS = new Set([
    'luz', 'sol', 'carmen', 'pilar', 'rocio', 'ines', 'belen', 'mercedes',
    'raquel', 'isabel', 'beatriz', 'nuria', 'esther', 'miriam', 'abril'
])

const NOMBRES_MASCULINOS = new Set([
    'jose', 'juan', 'pedro', 'pablo', 'oscar', 'pepe', 'jesus', 'angel',
    'rafael', 'joaquin', 'tomas', 'nicolas', 'andres', 'matias', 'lucas',
    'diego', 'franco', 'bruno', 'gonzalo', 'ignacio', 'agustin'
])

// Deducimos el género a partir del nombre y elegimos un avatar al azar del grupo
function obtenerAvatarPorNombre(nombre) {
    const nombreNormalizado = nombre
        .trim()
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')

    if (!nombreNormalizado) return AVATAR_POR_DEFECTO

    let esFemenino

    if (NOMBRES_FEMENINOS.has(nombreNormalizado)) {
        esFemenino = true
    } else if (NOMBRES_MASCULINOS.has(nombreNormalizado)) {
        esFemenino = false
    } else if (nombreNormalizado.endsWith('a')) {
        esFemenino = true
    } else if (nombreNormalizado.endsWith('o')) {
        esFemenino = false
    } else {
        return AVATAR_POR_DEFECTO
    }

    const avatares = esFemenino ? AVATARES_FEMENINOS : AVATARES_MASCULINOS
    const indice = Math.floor(Math.random() * avatares.length)
    return avatares[indice]
}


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
        },
        {
            nombre: 'José',
            id: 3,
            avatar: '/avatars/jose.png',
            ultima_conexion: 'Hoy 18:20',
            estado: 'Madrid · 22° despejado ☀️',
            mensajes: [
                {
                    autor: 'YO',
                    contenido: "¡Hola José! ¿Qué tal el clima por Madrid?",
                    estado: "VISTO",
                    fecha: "Hoy a las 11:40"
                },
                {
                    autor: 'José',
                    contenido: "¡Buenas! Hoy un sol radiante, 22° y el cielo limpio.",
                    estado: "VISTO",
                    fecha: "Hoy a las 11:45"
                },
                {
                    autor: 'YO',
                    contenido: "Qué envidia, acá está nublado y fresco.",
                    estado: "VISTO",
                    fecha: "Hoy a las 11:46"
                },
                {
                    autor: 'José',
                    contenido: "Pero ojo, esta noche baja a 10°. Abrigate si salís. 🧥",
                    estado: "RECIBIDO",
                    fecha: "Hoy a las 18:20"
                }
            ]
        },
        {
            nombre: 'Juan',
            id: 4,
            avatar: '/avatars/juan.png',
            ultima_conexion: 'Hoy 17:55',
            estado: 'CDMX · 21° lluvia ligera 🌦️',
            mensajes: [
                {
                    autor: 'YO',
                    contenido: "Juan, ¿cómo amaneció la CDMX?",
                    estado: "VISTO",
                    fecha: "Hoy a las 09:10"
                },
                {
                    autor: 'Juan',
                    contenido: "Con llovizna desde temprano, 21° y mucha humedad.",
                    estado: "VISTO",
                    fecha: "Hoy a las 09:15"
                },
                {
                    autor: 'YO',
                    contenido: "¿Y se espera que mejore?",
                    estado: "VISTO",
                    fecha: "Hoy a las 09:17"
                },
                {
                    autor: 'Juan',
                    contenido: "Dicen que para la tarde levanta. Por ahora, paraguas. ☔",
                    estado: "RECIBIDO",
                    fecha: "Hoy a las 17:55"
                }
            ]
        },
        {
            nombre: 'Laura',
            id: 5,
            avatar: '/avatars/laura.png',
            ultima_conexion: 'Hoy 16:40',
            estado: 'Buenos Aires · 24° húmedo 🌤️',
            mensajes: [
                {
                    autor: 'YO',
                    contenido: "Laura, ¿cómo está Buenos Aires hoy?",
                    estado: "VISTO",
                    fecha: "Hoy a las 10:05"
                },
                {
                    autor: 'Laura',
                    contenido: "Nublado y bochornoso, 24° con 80% de humedad.",
                    estado: "VISTO",
                    fecha: "Hoy a las 10:12"
                },
                {
                    autor: 'YO',
                    contenido: "¿Va a llover?",
                    estado: "VISTO",
                    fecha: "Hoy a las 10:13"
                },
                {
                    autor: 'Laura',
                    contenido: "Hay alerta amarilla para la noche. Mejor no salir sin paraguas. ⛈️",
                    estado: "RECIBIDO",
                    fecha: "Hoy a las 16:40"
                }
            ]
        },
        {
            nombre: 'Óscar',
            id: 6,
            avatar: '/avatars/oscar.png',
            ultima_conexion: 'Hoy 15:30',
            estado: 'Santiago · 15° ventoso 💨',
            mensajes: [
                {
                    autor: 'YO',
                    contenido: "Óscar, ¿qué tal el viento por Santiago?",
                    estado: "VISTO",
                    fecha: "Hoy a las 13:20"
                },
                {
                    autor: 'Óscar',
                    contenido: "Fuerte, 15° y rachas de 40 km/h. Se volaron mis plantas. 💨",
                    estado: "VISTO",
                    fecha: "Hoy a las 13:28"
                },
                {
                    autor: 'YO',
                    contenido: "¡Uy! ¿Y el fin de semana?",
                    estado: "VISTO",
                    fecha: "Hoy a las 13:30"
                },
                {
                    autor: 'Óscar',
                    contenido: "Despejado y frío, ideal para quedarse adentro con café. ☕",
                    estado: "RECIBIDO",
                    fecha: "Hoy a las 15:30"
                }
            ]
        },
        {
            nombre: 'Pablo',
            id: 7,
            avatar: '/avatars/pablo.png',
            ultima_conexion: 'Hoy 14:15',
            estado: 'Bogotá · 14° nublado ☁️',
            mensajes: [
                {
                    autor: 'YO',
                    contenido: "Pablo, ¿llueve en Bogotá?",
                    estado: "VISTO",
                    fecha: "Hoy a las 12:00"
                },
                {
                    autor: 'Pablo',
                    contenido: "Nublado y fresco, 14°. La típica tarde bogotana.",
                    estado: "VISTO",
                    fecha: "Hoy a las 12:05"
                },
                {
                    autor: 'YO',
                    contenido: "¿Sale el sol alguna vez?",
                    estado: "VISTO",
                    fecha: "Hoy a las 12:07"
                },
                {
                    autor: 'Pablo',
                    contenido: "Mañana dicen que sí, 18° y cielo despejado. 🌤️",
                    estado: "RECIBIDO",
                    fecha: "Hoy a las 14:15"
                }
            ]
        },
        {
            nombre: 'Patricia',
            id: 8,
            avatar: '/avatars/patricia.png',
            ultima_conexion: 'Hoy 13:05',
            estado: 'Lima · 19° neblina 🌫️',
            mensajes: [
                {
                    autor: 'YO',
                    contenido: "Patricia, ¿se ve algo en Lima con la neblina?",
                    estado: "VISTO",
                    fecha: "Hoy a las 11:00"
                },
                {
                    autor: 'Patricia',
                    contenido: "Poca visibilidad, 19° y una garúa finita. Típico de acá. 🌫️",
                    estado: "VISTO",
                    fecha: "Hoy a las 11:08"
                },
                {
                    autor: 'YO',
                    contenido: "¿Mejora el fin de semana?",
                    estado: "VISTO",
                    fecha: "Hoy a las 11:10"
                },
                {
                    autor: 'Patricia',
                    contenido: "Recién el domingo, con 21° y algo de sol. 🌥️",
                    estado: "RECIBIDO",
                    fecha: "Hoy a las 13:05"
                }
            ]
        },
        {
            nombre: 'Pedro',
            id: 9,
            avatar: '/avatars/pedro.png',
            ultima_conexion: 'Hoy 12:50',
            estado: 'São Paulo · 27° tormenta ⛈️',
            mensajes: [
                {
                    autor: 'YO',
                    contenido: "Pedro, ¿cómo está São Paulo?",
                    estado: "VISTO",
                    fecha: "Hoy a las 10:40"
                },
                {
                    autor: 'Pedro',
                    contenido: "Calor de 27° y tormenta eléctrica desde el mediodía. ⛈️",
                    estado: "VISTO",
                    fecha: "Hoy a las 10:45"
                },
                {
                    autor: 'YO',
                    contenido: "¿Mucha lluvia?",
                    estado: "VISTO",
                    fecha: "Hoy a las 10:46"
                },
                {
                    autor: 'Pedro',
                    contenido: "Bastante. Las calles parecen ríos. Mejor quedarse en casa. ☔",
                    estado: "RECIBIDO",
                    fecha: "Hoy a las 12:50"
                }
            ]
        },
        {
            nombre: 'Silvia',
            id: 10,
            avatar: '/avatars/silvia.png',
            ultima_conexion: 'Hoy 12:10',
            estado: 'Roma · 25° soleado ☀️',
            mensajes: [
                {
                    autor: 'YO',
                    contenido: "Silvia, ¿cómo está Roma?",
                    estado: "VISTO",
                    fecha: "Hoy a las 10:00"
                },
                {
                    autor: 'Silvia',
                    contenido: "Un día perfecto: 25°, sol y una brisa suave. ☀️",
                    estado: "VISTO",
                    fecha: "Hoy a las 10:04"
                },
                {
                    autor: 'YO',
                    contenido: "¿Ideal para pasear?",
                    estado: "VISTO",
                    fecha: "Hoy a las 10:05"
                },
                {
                    autor: 'Silvia',
                    contenido: "Ideal. Plaza Navona está llena de gente. ¡Venite! 🇮🇹",
                    estado: "RECIBIDO",
                    fecha: "Hoy a las 12:10"
                }
            ]
        },
        {
            nombre: 'Kenji',
            id: 11,
            avatar: '/avatars/pepe.png',
            ultima_conexion: 'Hoy 11:35',
            estado: 'Tokio · 12° lluvia 🌧️',
            mensajes: [
                {
                    autor: 'YO',
                    contenido: "Kenji, ¿cómo va el clima en Tokio?",
                    estado: "VISTO",
                    fecha: "Hoy a las 09:30"
                },
                {
                    autor: 'Kenji',
                    contenido: "Lluvia constante, 12° y mucho viento. 🌧️",
                    estado: "VISTO",
                    fecha: "Hoy a las 09:35"
                },
                {
                    autor: 'YO',
                    contenido: "¿Es la temporada de lluvias?",
                    estado: "VISTO",
                    fecha: "Hoy a las 09:36"
                },
                {
                    autor: 'Kenji',
                    contenido: "Sí, el tsuyu. Suele durar hasta mediados de julio. ☔",
                    estado: "RECIBIDO",
                    fecha: "Hoy a las 11:35"
                }
            ]
        },
        {
            nombre: 'Amara',
            id: 12,
            avatar: '/avatars/maria.png',
            ultima_conexion: 'Hoy 10:25',
            estado: 'El Cairo · 34° despejado 🔥',
            mensajes: [
                {
                    autor: 'YO',
                    contenido: "Amara, ¿cuánto calor hace en El Cairo?",
                    estado: "VISTO",
                    fecha: "Hoy a las 08:15"
                },
                {
                    autor: 'Amara',
                    contenido: "34° y el sol pega fuerte. A la sombra se está bien. 🔥",
                    estado: "VISTO",
                    fecha: "Hoy a las 08:20"
                },
                {
                    autor: 'YO',
                    contenido: "¿Y de noche?",
                    estado: "VISTO",
                    fecha: "Hoy a las 08:21"
                },
                {
                    autor: 'Amara',
                    contenido: "Baja a 22°, se puede caminar por el Nilo. 🌙",
                    estado: "RECIBIDO",
                    fecha: "Hoy a las 10:25"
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

    function addMessage(contactId, contenido) {
        const hora = new Date().toLocaleTimeString('es-AR', {
            hour: '2-digit',
            minute: '2-digit'
        })

        const nuevoMensaje = {
            autor: 'YO',
            contenido: contenido,
            estado: 'ENVIADO',
            fecha: `Hoy a las ${hora}`
        }

        // Actualizamos de forma inmutable para que React re-renderice
        setContacts((contactosActuales) =>
            contactosActuales.map((contact) =>
                String(contact.id) === String(contactId)
                    ? { ...contact, mensajes: [...contact.mensajes, nuevoMensaje] }
                    : contact
            )
        )
    }

    function addContact({ nombre, estado = '', avatar }) {
        const nombreLimpio = nombre.trim()
        if (!nombreLimpio) return

        // Si no nos pasan un avatar, lo elegimos según el nombre
        const avatarAsignado = avatar || obtenerAvatarPorNombre(nombreLimpio)

        setContacts((contactosActuales) => {
            // Generamos un id que no colisione con los existentes
            const ids = contactosActuales.map((contact) => Number(contact.id) || 0)
            const nuevoId = ids.length > 0 ? Math.max(...ids) + 1 : 1

            const nuevoContacto = {
                id: nuevoId,
                nombre: nombreLimpio,
                avatar: avatarAsignado,
                ultima_conexion: 'Hoy',
                estado: estado.trim(),
                mensajes: []
            }

            // Lo agregamos al principio para que se vea sin scrollear
            return [nuevoContacto, ...contactosActuales]
        })
    }

    function deleteContact(contactId) {
        setContacts((contactosActuales) =>
            contactosActuales.filter(
                (contact) => String(contact.id) !== String(contactId)
            )
        )
    }

    const providerValues = {
        contacts: contacts,
        getContactById: getContactById,
        addMessage: addMessage,
        addContact: addContact,
        deleteContact: deleteContact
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