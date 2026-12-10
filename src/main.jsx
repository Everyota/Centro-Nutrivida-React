import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import './index.css'
import { BrowserRouter, Route, Routes } from 'react-router'
import { HomePage } from './components/pages/HomePage.jsx'
import { ServicePage } from './components/pages/ServicePage.jsx'
import { LoginPage } from './components/pages/LoginPage.jsx'
import { RegisterPage } from './components/pages/RegisterPage.jsx'
import { ContactPage } from './components/pages/ContactPage.jsx'
import { AdminPage } from './components/pages/AdminPage.jsx'
import { PerfilPage } from './components/pages/PerfilPage.jsx'
import { RutaProtegida } from './components/templates/RutaProtegida'


createRoot(document.getElementById('root')).render(
  <StrictMode>
   <BrowserRouter>
   <Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/iniciar-sesion" element={<LoginPage />} />
    <Route path='/registro' element={<RegisterPage />} />
    <Route path='/contacto' element={<ContactPage />} />
    <Route path="/categoria/:idCategoria" element={<ServicePage />} />
    <Route path="/administracion" element={
        <RutaProtegida rol="ADMIN">
            <AdminPage />
        </RutaProtegida>
    } />
    {/* Perfil del paciente: solo pacientes con sesión iniciada */}
    <Route path="/mi-perfil" element={
        <RutaProtegida rol="PACIENTE">
            <PerfilPage />
        </RutaProtegida>
    } />
   </Routes>

   </BrowserRouter>

  </StrictMode>,
)
