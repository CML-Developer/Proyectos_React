import React from 'react'
import { Routes, Route, NavLink, BrowserRouter, Navigate } from 'react-router-dom';
import { Inicio } from '../components/Inicio';
import { Articulos } from '../components/Articulos';
import { Contacto } from '../components/Contacto';
import { Persona } from '../components/Persona';
import { Error } from '../components/Error';
import { PanelControl } from '../components/PanelControl';
import { InicioPanel } from '../components/panel/InicioPanel';
import { CrearPanel } from '../components/panel/CrearPanel';
import { GestionPanel } from '../components/panel/GestionPanel';
import { AcercaPanel } from '../components/panel/AcercaPanel';

export const RouterPrincipal = () => {
  return (
    <BrowserRouter>

      <h1>Cabecera</h1>
      <nav>
        <ul>
          <li>
            <NavLink 
              to="/inicio"
              className={({isActive}) => isActive ? "resaltado" : "" }
              >Inicio
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/articulos"
              className={({isActive}) => isActive ? "resaltado" : "" }
              >Articulos
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/contacto"
              className={({isActive}) => isActive ? "resaltado" : "" }
              >Contacto
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/persona"
              className={({isActive}) => isActive ? "resaltado" : "" }
              >Persona
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/panel"
              className={({isActive}) => isActive ? "resaltado" : "" }
              >Panel de control
            </NavLink>
          </li>
        </ul>
      </nav>

      <section className='contenido-principal'>
        <Routes>
            <Route path='/' element={<Inicio/>} />
            <Route path='/inicio' element={<Inicio/>} />
            <Route path='/articulos' element={<Articulos/>} />
            <Route path='/contacto' element={<Contacto/>} />
            <Route path='/persona' element={<Persona/>} />
            <Route path='/persona/:nombre' element={<Persona/>} />
            <Route path='/persona/:nombre/:apellido' element={<Persona/>} />
            <Route path='/redirigir' element={<Navigate to="/inicio"/>} />

            <Route path='/panel/*' element={<PanelControl/>}>
              <Route index element={<InicioPanel/>} />
              <Route path='inicio' element={<InicioPanel/>} />
              <Route path='crear-articulos' element={<CrearPanel/>} />
              <Route path='gestion-usuarios' element={<GestionPanel/>} />
              <Route path='acerca-de' element={<AcercaPanel/>} />
            </Route>

            <Route path='*' element={<Error/>} />
        </Routes>
      </section>

    </BrowserRouter>
  )
}
