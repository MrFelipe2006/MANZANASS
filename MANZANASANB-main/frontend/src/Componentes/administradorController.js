import React, { useRef } from 'react';

//Carga
export const ComponenteCarga = ({ mensaje = "Cargando datos del administrador..." }) => {
  return (
    <div className="administrador-main">
      {mensaje}
    </div>
  );
};

//Header del Administrador
export const HeaderAdministrador = ({ usuario, cerrarSesion }) => {
  return (
    <header className="contenedor-header">
      <h2 className="titulo-bienvenida">
        Bienvenido(a) {usuario.NombreUsuario}, al panel de administrador:
      </h2>
      <button className="boton-cerrar" onClick={cerrarSesion}>
        Cerrar sesión
      </button>
    </header>
  );
};

//Información del Usuario
export const InfoUsuario = ({ usuario }) => {
  return (
    <section className="info-usuario">
      <h3 className="titulo-seccion">Información de la cuenta:</h3>
      <div className="detalles-usuario">
        <p className="detalle-usuario"><strong>Nombre:</strong> {usuario.NombreUsuario}</p>
        <p className="detalle-usuario"><strong>Tipo de documento:</strong> {usuario.TipoDocumento}</p>
        <p className="detalle-usuario"><strong>Documento:</strong> {usuario.Documento}</p>
        <p className="detalle-usuario"><strong>Rol:</strong> {usuario.Rol}</p>
      </div>
    </section>
  );
};

//Navegación de Secciones
export const NavegacionSecciones = ({ seccionActiva, setSeccionActiva }) => {
  const secciones = [
    { key: 'usuarios', label: 'Usuarios' },
    { key: 'servicios', label: 'Servicios' },
    { key: 'manzanas', label: 'Manzanas' },
    { key: 'solicitudes', label: 'Solicitudes' }
  ];

  return (
    <nav className="botones-secciones">
      <div className="contenedor-botones">
        {secciones.map(seccion => (
          <button
            key={seccion.key}
            className={`boton-seccion ${seccionActiva === seccion.key ? 'activo' : ''}`}
            onClick={() => setSeccionActiva(seccion.key)}
          >
            {seccion.label}
          </button>
        ))}
      </div>
    </nav>
  );
};

//Sección de Gestión Genérica
export const SeccionGestion = ({ tipo, titulo, abrirModal, abrirFormularioAgregar }) => {
  return (
    <section className={`seccion-contenido seccion-${tipo}`}>
      <h3 className="titulo-gestion">{titulo}</h3>
      <div className="contenedor-botones-accion">
        <button className="boton-accion" onClick={() => abrirModal(tipo)}>
          Actualizar 
        </button>
        <button className="boton-accion" onClick={() => abrirFormularioAgregar(tipo)}>
          Agregar
        </button>
      </div>
    </section>
  );
};

//Formulario de Usuario
export const FormularioUsuario = ({ datosFormulario, manzanas, refs }) => {
  return (
    <>
      <div className="campo-formulario">
        <label>Nombre:</label>
        <input
          type="text"
          defaultValue={datosFormulario.NombreUsuario || ''}
          ref={refs.refNombreUsuario}
          placeholder="Nombre del usuario"
          autoFocus
        />
      </div>
      <div className="campo-formulario">
        <label>Tipo de documento:</label>
        <select
          defaultValue={datosFormulario.TipoDocumento || ''}
          ref={refs.refTipoDocumento}
        >
          <option value="">Seleccionar tipo</option>
          <option value="CC">Cédula de Ciudadanía</option>
          <option value="TI">Tarjeta de Identidad</option>
          <option value="CE">Cédula de Extranjería</option>
        </select>
      </div>
      <div className="campo-formulario">
        <label>Documento:</label>
        <input
          type="text"
          defaultValue={datosFormulario.Documento || ''}
          ref={refs.refDocumento}
          placeholder="Número de documento"
        />
      </div>
      <div className="campo-formulario">
        <label>Manzana:</label>
        <select
          defaultValue={datosFormulario.Id_M1 || ''}
          ref={refs.refManzana}
        >
          <option value="">Seleccionar manzana</option>
          {manzanas.map((m) => (
            <option key={m.Id_M} value={m.Id_M}>{m.NombreManzana}</option>
          ))}
        </select>
      </div>
      <div className="campo-formulario">
        <label>Rol:</label>
        <select
          defaultValue={datosFormulario.Rol || ''}
          ref={refs.refRol}
        >
          <option value="">Seleccionar rol</option>
          <option value="usuario">Usuario</option>
          <option value="administrador">Administrador</option>
        </select>
      </div>
    </>
  );
};

//Formulario de Servicio
export const FormularioServicio = ({ datosFormulario, manzanas, refs }) => {
  return (
    <>
      <div className="campo-formulario">
        <label>Nombre servicio:</label>
        <input
          type="text"
          defaultValue={datosFormulario.NombreServicio || ''}
          ref={refs.refNombreServicio}
          placeholder="Nombre del servicio"
          autoFocus
        />
      </div>
      <div className="campo-formulario">
        <label>Tipo del servicio:</label>
        <input
          type="text"
          defaultValue={datosFormulario.TipoServicio || ''}
          ref={refs.refTipoServicio}
          placeholder="Tipo del servicio"
        />
      </div>
      <div className="campo-formulario">
        <label>Asociar a manzana:</label>
        <select ref={refs.refManzanaServicio} defaultValue="">
          <option value="">Seleccionar manzana</option>
          {manzanas.map((m) => (
            <option key={m.Id_M} value={m.Id_M}>{m.NombreManzana}</option>
          ))}
        </select>
      </div>
    </>
  );
};

//Formulario de Manzana
export const FormularioManzana = ({ datosFormulario, refs }) => {
  return (
    <>
      <div className="campo-formulario">
        <label>Nombre de la manzana:</label>
        <input
          type="text"
          defaultValue={datosFormulario.NombreManzana || ''}
          ref={refs.refNombreManzana}
          placeholder="Nombre de la manzana"
          autoFocus
        />
      </div>
      <div className="campo-formulario">
        <label>Dirección:</label>
        <textarea
          defaultValue={datosFormulario.Dir || ''}
          ref={refs.refDir}
          placeholder="Dirección de la manzana"
          rows="4"
        />
      </div>
    </>
  );
};

//Formulario de Solicitud
export const FormularioSolicitud = ({ datosFormulario, servicios, refs }) => {
  return (
    <>
      <div className="campo-formulario">
        <label>Nombre servicio:</label>
        <select
          defaultValue={datosFormulario.Id_S || ''}
          ref={refs.refServicioSolicitud}
          autoFocus
        >
          <option value="">Seleccionar servicio</option>
          {servicios.map((serv) => (
            <option key={serv.Id_S} value={serv.Id_S}>{serv.NombreServicio}</option>
          ))}
        </select>
      </div>
      <div className="campo-formulario">
        <label>Fecha:</label>
        <input
          type="datetime-local"
          defaultValue={datosFormulario.Fecha || ''}
          ref={refs.refFechaSolicitud}
        />
      </div>
    </>
  );
};

//Formulario de Edición Principal
export const FormularioEdicion = ({
  formularioVisible,
  modoFormulario,
  tipoActualizar,
  elementoEditando,
  datosFormulario,
  manzanas,
  servicios,
  usuario,
  obtenerIdElemento,
  cerrarFormulario,
  abrirModal,
  cargarUsuarios,
  cargarServicios,
  cargarManzanas,
  cargarSolicitudes,
  API_BASE_URL
}) => {
  const esEditar = modoFormulario === 'editar';
  
  const refNombreUsuario = useRef();
  const refTipoDocumento = useRef();
  const refDocumento = useRef();
  const refManzana = useRef();
  const refRol = useRef();
  const refNombreServicio = useRef();
  const refTipoServicio = useRef();
  const refManzanaServicio = useRef();
  const refNombreManzana = useRef();
  const refDir = useRef();
  const refServicioSolicitud = useRef();
  const refFechaSolicitud = useRef();

  const refs = {
    refNombreUsuario,
    refTipoDocumento,
    refDocumento,
    refManzana,
    refRol,
    refNombreServicio,
    refTipoServicio,
    refManzanaServicio,
    refNombreManzana,
    refDir,
    refServicioSolicitud,
    refFechaSolicitud
  };

  if (!formularioVisible) return null;

  const guardarNoControlado = async () => {
    let body = {};
    let url = '';
    let id = '';
    let method = 'PUT';
    
    if (modoFormulario === 'agregar') {
      if (tipoActualizar === 'usuarios') {
        url = `/usuarios`;
        body = {
          NombreUsuario: refNombreUsuario.current.value,
          TipoDocumento: refTipoDocumento.current.value,
          Documento: refDocumento.current.value,
          Man: refManzana.current.value,
          Rol: refRol.current.value
        };
        method = 'POST';
      } else if (tipoActualizar === 'servicios') {
        url = `/servicios`;
        body = {
          NombreServicio: refNombreServicio.current.value,
          TipoServicio: refTipoServicio.current.value,
          Id_M: refManzanaServicio.current.value
        };
        method = 'POST';
      } else if (tipoActualizar === 'manzanas') {
        url = `/manzanas`;
        body = {
          NombreManzana: refNombreManzana.current.value,
          Dir: refDir.current.value
        };
        method = 'POST';
      } else if (tipoActualizar === 'solicitudes') {
        let fechaFormateada = '';
        if (refFechaSolicitud.current.value) {
          const d = new Date(refFechaSolicitud.current.value);
          const pad = n => n.toString().padStart(2, '0');
          fechaFormateada = `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:00`;
        }
        url = `/solicitudes`;
        body = {
          Id1: usuario.Id,
          Id_S: refServicioSolicitud.current.value,
          Fecha: fechaFormateada
        };
        method = 'POST';
      }
    } else {
      if (tipoActualizar === 'usuarios') {
        id = elementoEditando?.Id;
        url = `/usuarios/${id}`;
        body = {
          NombreUsuario: refNombreUsuario.current.value,
          TipoDocumento: refTipoDocumento.current.value,
          Documento: refDocumento.current.value,
          Id_M1: refManzana.current.value,
          Rol: refRol.current.value
        };
      } else if (tipoActualizar === 'servicios') {
        id = elementoEditando?.Id_S || elementoEditando?.CodigoS;
        url = `/servicios/${id}`;
        body = {
          NombreServicio: refNombreServicio.current.value,
          TipoServicio: refTipoServicio.current.value,
          Id_M: refManzanaServicio.current.value
        };
      } else if (tipoActualizar === 'manzanas') {
        id = elementoEditando?.Id_M;
        url = `/manzanas/${id}`;
        body = {
          NombreManzana: refNombreManzana.current.value,
          Dir: refDir.current.value
        };
      } else if (tipoActualizar === 'solicitudes') {
        id = elementoEditando?.Id_solicitudes;
        url = `/solicitudes/${id}`;
        let fechaFormateada = '';
        if (refFechaSolicitud.current.value) {
          const d = new Date(refFechaSolicitud.current.value);
          const pad = n => n.toString().padStart(2, '0');
          fechaFormateada = `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:00`;
        }
        const idServicioSeleccionado = refServicioSolicitud.current.value;
        const nombreServicio = servicios.find(s => String(s.Id_S) === String(idServicioSeleccionado))?.NombreServicio || '';
        body = {
          NombreServicio: nombreServicio,
          Fecha: fechaFormateada
        };
      }
      method = 'PUT';
    }
    
    try {
      const response = await fetch(`${API_BASE_URL}${url}`, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(body)
      });
      
      let data = {};
      try {
        data = await response.json();
      } catch (e) {
        data = { message: 'Respuesta no es JSON', raw: await response.text() };
      }
      
      if (response.ok && data.success) {
        alert(modoFormulario === 'agregar' ? 'Elemento agregado exitosamente' : 'Cambios guardados exitosamente');
        cerrarFormulario();
        await abrirModal(tipoActualizar);
        if (tipoActualizar === 'usuarios') await cargarUsuarios();
        if (tipoActualizar === 'servicios') await cargarServicios();
        if (tipoActualizar === 'manzanas') await cargarManzanas();
        if (tipoActualizar === 'solicitudes') await cargarSolicitudes();
      } else {
        alert(`Error: ${data.message || data.raw || 'Error desconocido'}`);
        console.error('Error backend:', data);
      }
    } catch (error) {
      alert('Error al conectar con el servidor');
      console.error('Error fetch:', error);
    }
  };

  const renderFormularioPorTipo = () => {
    switch (tipoActualizar) {
      case 'usuarios':
        return <FormularioUsuario datosFormulario={datosFormulario} manzanas={manzanas} refs={refs} />;
      case 'servicios':
        return <FormularioServicio datosFormulario={datosFormulario} manzanas={manzanas} refs={refs} />;
      case 'manzanas':
        return <FormularioManzana datosFormulario={datosFormulario} refs={refs} />;
      case 'solicitudes':
        return <FormularioSolicitud datosFormulario={datosFormulario} servicios={servicios} refs={refs} />;
      default:
        return null;
    }
  };

  return (
    <div className="modal-overlay">
      <div className="formulario-edicion">
        <div className="formulario-contenido">
          <h3 className="formulario-titulo">
            {esEditar
              ? `Editar ${tipoActualizar.slice(0, -1)} - ID: ${elementoEditando ? obtenerIdElemento(elementoEditando) : ''}`
              : `Agregar ${tipoActualizar.slice(0, -1)}`}
          </h3>

          {renderFormularioPorTipo()}

          <div className="admin-formulario-botones">
            <button className="boton-guardar" onClick={guardarNoControlado}>
              {esEditar ? 'Guardar Cambios' : 'Agregar'}
            </button>
            <button className="boton-cancelar" onClick={cerrarFormulario}>
              Regresar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

//Modal Lista de Elementos
export const ModalListaElementos = ({ 
  modalVisible, 
  tipoActualizar, 
  elementos, 
  obtenerIdElemento, 
  obtenerNombreElemento, 
  abrirFormularioEdicion, 
  eliminarElemento, 
  cerrarModal 
}) => {
  if (!modalVisible) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-contenido">
        <h3 className="modal-titulo">Editar o Eliminar {tipoActualizar}</h3>

        {elementos.length === 0 ? (
          <p className="modal-mensaje">No hay elementos para mostrar</p>
        ) : (
          <ul className="modal-lista">
            {elementos.map((el, idx) => {
              const id = obtenerIdElemento(el);
              
              if (!id) {
                console.warn('Elemento sin ID válido:', el);
                return null;
              }

              return (
                <li key={`modal-${tipoActualizar}-${id}-${idx}`} className="item-lista">
                  <div className="item-contenido">
                    <span className="modal-texto">{obtenerNombreElemento(el)}</span>
                  </div>

                  <div className="item-acciones">
                    <button 
                      className="modal-boton editar" 
                      onClick={async () => await abrirFormularioEdicion(el)}
                    >
                      Editar
                    </button>
                    <button 
                      className="modal-boton eliminar" 
                      onClick={() => eliminarElemento(el)}
                    >
                      Eliminar
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        <button className="modal-boton cerrar" onClick={cerrarModal}>
          Cerrar
        </button>
      </div>
    </div>
  );
};