import { Routes, Route, Navigate } from 'react-router-dom'
import { ContactPage } from '../pages/ContactPage/ContactPage'

// Home temporariamente desativada: o site abre direto em Contato.
export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<ContactPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
