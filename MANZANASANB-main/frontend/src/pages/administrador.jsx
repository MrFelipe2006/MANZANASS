import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  HeaderAdministrador,
  InfoUsuario,
  NavegacionSecciones,
  SeccionGestion,
  FormularioEdicion,
  ModalListaElementos,
  ComponenteCarga
} from '../Componentes/administradorController';

import '../assets/css/administrador.css';

const API_BASE_URL = 'http://localhost:5000';

function Administrador() {
  const navigate = useNavigate();
  const [usuario, setUsuario] = useState(null);
  const [seccionActiva, setSeccionActiva] = useState('usuarios');

  const [usuarios, setUsuarios] = useState([]);
  const [servicios, setServicios] = useState([]);
  const [manzanas, setManzanas] = useState([]);
  const [solicitudes, setSolicitudes] = useState([]);

  const [modalVisible, setModalVisible] = useState(false);
  const [formularioVisible, setFormularioVisible] = useState(false);
  const [tipoActualizar, setTipoActualizar] = useState('');
  const [elementos, setElementos] = useState([]);
  
  const [elementoEditando, setElementoEditando] = useState(null);
  const [datosFormulario, setDatosFormulario] = useState({});
  const [modoFormulario, setModoFormulario] = useState('editar');

  useEffect(() => {
    if (manzanas.length === 0) {
      cargarManzanas();
    }
  }, []);

  useEffect(() => {
    async function obtenerSesion() {
      try {
        const respuesta = await fetch('http://localhost:5000/api/administrador', {
          method: 'GET',
          credentials: 'include',
        });

        if (respuesta.ok) {
          const datos = await respuesta.json();

          if (datos.usuario?.Rol !== 'administrador') {
            navigate('/usuario');
          } else {
            setUsuario(datos.usuario);
          }
        } else {
          navigate('/ingresar');
        }
      } catch (error) {
        console.error('Error al obtener sesión:', error);
        navigate('/ingresar');
      }
    }

    obtenerSesion();
  }, [navigate]);

  const cerrarSesion = async () => {
    if (!window.confirm('¿Desea cerrar sesión?')) return;
    try {
      const response = await fetch(`${API_BASE_URL}/api/cerrar-sesion`, {
        method: 'POST',
        credentials: 'include'
      });
      const result = await response.json();
      if (result.success) {
        alert('Sesión cerrada');
        navigate('/');
      } else {
        alert('Error al cerrar sesión');
      }
    } catch {
      alert('Error de conexión al cerrar sesión');
    }
  };

  const cargarUsuarios = async () => {
    try {
      const res = await fetch('http://localhost:5000/usuarios', {
        credentials: 'include'
      });
      const data = await res.json();
      setUsuarios(data);
    } catch (error) {
      console.error('Error al cargar usuarios:', error);
    }
  };

  const cargarServicios = async () => {
    try {
      const res = await fetch('http://localhost:5000/servicios-usuario', {
        credentials: 'include'
      });
      const data = await res.json();
      setServicios(data.data || []);
    } catch (error) {
      console.error('Error al cargar servicios:', error);
    }
  };

  const cargarManzanas = async () => {
    try {
      const res = await fetch('http://localhost:5000/manzanas', {
        credentials: 'include'
      });
      const data = await res.json();
      setManzanas(data);
    } catch (error) {
      console.error('Error al cargar manzanas:', error);
    }
  };

  const cargarSolicitudes = async () => {
    try {
      const res = await fetch('http://localhost:5000/solicitudes', {
        credentials: 'include'
      });
      
      if (!res.ok) {
        throw new Error(`Error ${res.status}: ${res.statusText}`);
      }
      
      const data = await res.json();
      
      const solicitudesProcesadas = data.map(solicitud => ({
        ...solicitud,
        FechaFormateada: new Date(solicitud.Fecha).toLocaleString('es-ES', {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit'
        })
      }));
      
      setSolicitudes(solicitudesProcesadas);
      
    } catch (error) {
      console.error('Error al cargar solicitudes:', error);
      setSolicitudes([]);
    }
  };

  if (!usuario) {
    return <ComponenteCarga mensaje="Cargando datos del administrador..." />;
  }

  const abrirModal = async (tipo) => {
    setTipoActualizar(tipo);
    setModalVisible(true);
    
    try {
      let url = '';
      if (tipo === 'usuarios') url = '/usuarios';
      if (tipo === 'servicios') url = '/servicios';
      if (tipo === 'manzanas') url = '/manzanas';
      if (tipo === 'solicitudes') url = '/solicitudes';

      const res = await fetch(`${API_BASE_URL}${url}`, {
        credentials: 'include',
      });
      const data = await res.json();

      if (!Array.isArray(data)) {
        alert(data.message || 'No autorizado o sesión expirada. Vuelve a ingresar.');
        setModalVisible(false);
        setElementos([]);
        return;
      }

      if (tipo === 'solicitudes') {
        const solicitudesProcesadas = data.map(solicitud => ({
          ...solicitud,
          FechaFormateada: new Date(solicitud.Fecha).toLocaleString('es-ES', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
          })
        }));
        setElementos(solicitudesProcesadas || []);
      } else {
        setElementos(data || []);
      }
    } catch (error) {
      console.error('Error al cargar datos para modal:', error);
      setElementos([]);
    }
  };

  const cerrarModal = () => {
    setModalVisible(false);
    setElementos([]);
  };

  const cerrarFormulario = () => {
    setFormularioVisible(false);
    setElementoEditando(null);
    setDatosFormulario({});
    setModoFormulario('editar');
  };

  const abrirFormularioAgregar = (tipo) => {
    setTipoActualizar(tipo);
    setElementoEditando(null);
    setFormularioVisible(true);
    setModoFormulario('agregar');
    
    if (tipo === 'solicitudes' && servicios.length === 0) {
      cargarServicios();
    }
    if (tipo === 'solicitudes' && usuarios.length === 0) {
      cargarUsuarios();
    }
    
    if (tipo === 'usuarios') {
      setDatosFormulario({
        NombreUsuario: '',
        TipoDocumento: '',
        Documento: '',
        Id_M1: '',
        Rol: ''
      });
    } else if (tipo === 'servicios') {
      setDatosFormulario({
        NombreServicio: '',
        TipoServicio: ''
      });
    } else if (tipo === 'manzanas') {
      setDatosFormulario({
        NombreManzana: '',
        Dir: ''
      });
    } else if (tipo === 'solicitudes') {
      setDatosFormulario({
        Id1: '',
        Id_S: '',
        Fecha: ''
      });
    }
  };

  const abrirFormularioEdicion = async (elemento) => {
    setElementoEditando(elemento);
    setModalVisible(false);
    setFormularioVisible(true);
    setModoFormulario('editar');
    
    let tipo = '';
    if ('Id_solicitudes' in elemento) tipo = 'solicitudes';
    else if ('Id' in elemento) tipo = 'usuarios';
    else if ('Id_M' in elemento) tipo = 'manzanas';
    else if ('Id_S' in elemento || 'CodigoS' in elemento) tipo = 'servicios';

    if (tipo === 'solicitudes' && servicios.length === 0) {
      await cargarServicios();
    }

    if (tipo === 'usuarios') {
      setDatosFormulario({
        Id: elemento.Id,
        NombreUsuario: elemento.NombreUsuario || '',
        TipoDocumento: elemento.TipoDocumento || '',
        Documento: elemento.Documento || '',
        Id_M1: elemento.Id_M1 || '',
        Rol: elemento.Rol || ''
      });
    } else if (tipo === 'servicios') {
      setDatosFormulario({
        Id_S: elemento.Id_S || elemento.CodigoS || '',
        NombreServicio: elemento.NombreServicio || '',
        TipoServicio: elemento.TipoServicio || ''
      });
    } else if (tipo === 'manzanas') {
      setDatosFormulario({
        Id_M: elemento.Id_M,
        NombreManzana: elemento.NombreManzana || '',
        Dir: elemento.Dir || ''
      });
    } else if (tipo === 'solicitudes') {
      let fechaFormateada = '';
      if (elemento.Fecha) {
        const d = new Date(elemento.Fecha);
        fechaFormateada = d.toISOString().slice(0, 16);
      }
      setDatosFormulario({
        Id_solicitudes: elemento.Id_solicitudes,
        Id_S: elemento.Id_S || '',
        Fecha: fechaFormateada,
      });
    }
    setTipoActualizar(tipo);
  };

  const obtenerIdElemento = (elemento) => {
    return elemento.Id || elemento.Id_S || elemento.CodigoS || elemento.Id_solicitudes || elemento.Id_M;
  };

  const obtenerNombreElemento = (elemento) => {
    if (tipoActualizar === 'solicitudes') {
      return `${elemento.Usuario} - ${elemento.Servicio} - ${elemento.FechaFormateada}`;
    }
    return elemento.NombreUsuario || elemento.NombreServicio || elemento.NombreManzana || '';
  };

  const eliminarElemento = async (el) => {
    if (!window.confirm('¿Seguro que deseas eliminar este elemento?')) return;
    
    try {
      let url = '';
      let id = '';

      if (tipoActualizar === 'usuarios') {
        id = el.Id;
        url = `/usuarios/${id}`;
      }
      if (tipoActualizar === 'servicios') {
        id = el.Id_S;
        url = `/servicios/${id}`;
      }
      if (tipoActualizar === 'manzanas') {
        id = el.Id_M;
        url = `/manzanas/${id}`;
      }
      if (tipoActualizar === 'solicitudes') {
        id = el.Id_solicitudes;
        url = `/solicitudes/${id}`;
      }

      const res = await fetch(`${API_BASE_URL}${url}`, {
        method: 'DELETE',
        credentials: 'include'
      });

      if (res.ok) {
        alert('Elemento eliminado');
        await abrirModal(tipoActualizar);
      } else {
        alert('Error al eliminar');
      }
    } catch (error) {
      console.error('Error al eliminar:', error);
      alert('Error al eliminar elemento');
    }
  };

  return (
    <div className="administrador-main">
      <div className="contenedor-administrador">
        
        <HeaderAdministrador 
          usuario={usuario} 
          cerrarSesion={cerrarSesion} 
        />

        <InfoUsuario usuario={usuario} />

        <NavegacionSecciones 
          seccionActiva={seccionActiva} 
          setSeccionActiva={setSeccionActiva} 
        />

        <main className="seccion">
          {seccionActiva === 'usuarios' && (
            <SeccionGestion
              tipo="usuarios"
              titulo="Gestión de Usuarios"
              abrirModal={abrirModal}
              abrirFormularioAgregar={abrirFormularioAgregar}
            />
          )}

          {seccionActiva === 'servicios' && (
            <SeccionGestion
              tipo="servicios"
              titulo="Gestión de Servicios"
              abrirModal={abrirModal}
              abrirFormularioAgregar={abrirFormularioAgregar}
            />
          )}

          {seccionActiva === 'manzanas' && (
            <SeccionGestion
              tipo="manzanas"
              titulo="Gestión de Manzanas"
              abrirModal={abrirModal}
              abrirFormularioAgregar={abrirFormularioAgregar}
            />
          )}

          {seccionActiva === 'solicitudes' && (
            <SeccionGestion
              tipo="solicitudes"
              titulo="Gestión de Solicitudes"
              abrirModal={abrirModal}
              abrirFormularioAgregar={abrirFormularioAgregar}
            />
          )}
        </main>
      </div>

      <ModalListaElementos
        modalVisible={modalVisible}
        tipoActualizar={tipoActualizar}
        elementos={elementos}
        obtenerIdElemento={obtenerIdElemento}
        obtenerNombreElemento={obtenerNombreElemento}
        abrirFormularioEdicion={abrirFormularioEdicion}
        eliminarElemento={eliminarElemento}
        cerrarModal={cerrarModal}
      />

      {/*API_BASE_URL*/}
      <FormularioEdicion
        formularioVisible={formularioVisible}
        modoFormulario={modoFormulario}
        tipoActualizar={tipoActualizar}
        elementoEditando={elementoEditando}
        datosFormulario={datosFormulario}
        manzanas={manzanas}
        servicios={servicios}
        usuario={usuario}
        obtenerIdElemento={obtenerIdElemento}
        cerrarFormulario={cerrarFormulario}
        abrirModal={abrirModal}
        cargarUsuarios={cargarUsuarios}
        cargarServicios={cargarServicios}
        cargarManzanas={cargarManzanas}
        cargarSolicitudes={cargarSolicitudes}
        API_BASE_URL={API_BASE_URL}
      />
    </div>
  );
}

export default Administrador;