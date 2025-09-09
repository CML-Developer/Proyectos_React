import React, { useEffect } from 'react'
import useAuth from '../../hooks/useAuth'
import { useNavigate } from 'react-router-dom';

export const Logout = () => {

    const {setAuth, setCounters} = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        // Vaciar local storage
        localStorage.clear();

        // Setear datos globales
        setAuth({});
        setCounters({});

        // Navigate (redirrecion) al login
        navigate("/login");
    })

  return (
    <h1>Cerrando sesión...</h1>
  )
}
