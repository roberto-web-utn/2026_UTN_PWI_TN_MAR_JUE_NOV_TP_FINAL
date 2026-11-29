import React from 'react'
import ContactList from '../contact-list/ContactList'
import './Sidebar.css'

export default function Sidebar() {
  return (
    <aside className="sidebar">
        <h1 className="whatsapp-title">Whatsapp Web</h1>
        <ContactList/>
    </aside>
  )
}