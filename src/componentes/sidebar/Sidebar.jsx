import React from 'react'
import ContactList from '../contact-list/ContactList'
import AddContactForm from '../add-contact/AddContactForm'
import './Sidebar.css'

export default function Sidebar() {
  return (
    <aside className="sidebar">
        <h1 className="whatsapp-title">Whatsapp Web</h1>
        <AddContactForm />
        <ContactList/>
    </aside>
  )
}