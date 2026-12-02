import React from 'react'
import { Navigate, Route, Routes } from 'react-router'
import HomeScreen from './Screens/HomeScreen'
import LoginScreen from './Screens/LoginScreen'
import RegisterScreen from './Screens/RegisterScreen'
import NotFoundScreen from './Screens/NotFoundScreen'
import ContactDetailScreen from './Screens/ContactDetailScreen'
import ContactProfileScreen from './Screens/ContactProfileScreen'
import NoContactSelected from './componentes/no-contact-selected/NoContactSelected'
import { ContactDetailContextProvider } from './context/ContactDetailContext'

export default function App() {
  return (
    <Routes>
      {/* Layout: Navbar + Sidebar + Outlet (la sidebar no se desmonta) */}
      <Route element={<HomeScreen />}>
        <Route index element={<NoContactSelected />} />

        <Route path="contact/:contact_id" element={<ContactDetailContextProvider />}>
          <Route index element={<ContactDetailScreen />} />
          <Route path="profile" element={<ContactProfileScreen />} />
        </Route>
      </Route>

      <Route path="/login" element={<LoginScreen />} />
      <Route path="/register" element={<RegisterScreen />} />

      <Route path="/home" element={<Navigate to="/" replace />} />

      <Route path="/*" element={<NotFoundScreen />} />
    </Routes>
  )
}
