import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import {
  LoginContainer,
  LoginHeader,
  LoginForm
} from '../Componentes/iniciarsesionController';

import '../assets/css/ingresar.css';

const API_BASE_URL = 'http://localhost:5000';

function IniciarSesion() {
  const [tipoDocumento, setTipo] = useState('');
  const [documento, setDocumento] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!tipoDocumento || !documento) {
      alert('Todos los campos son obligatorios');
      return;
    }

    setLoading(true);

    const login = {
      TipoDocumento: tipoDocumento,
      Documento: documento,
    };

    try {
      //API_BASE_URL
      const res = await fetch(`${API_BASE_URL}/api/iniciar`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify(login)
      });

      const result = await res.json();
      console.log(result);
      
      if (result.success) {
        alert(result.message);
        
        if (result.data && result.data.Rol === 'administrador') {
          navigate('/administrador');
        } else {
          navigate('/usuario');
        }
      } else {
        alert(result.message || 'Credenciales incorrectas');
      }

    } catch (error) {
      console.error(error);
      alert('Error de conexión');
    } finally {
      setLoading(false);
    }
  };

  return (
    <LoginContainer>
      <LoginHeader title="Iniciar Sesión" />
      <LoginForm 
        handleSubmit={handleSubmit}
        tipoDocumento={tipoDocumento}
        setTipo={setTipo}
        documento={documento}
        setDocumento={setDocumento}
        loading={loading}
        navigate={navigate}
      />
    </LoginContainer>
  );
}

export default IniciarSesion;