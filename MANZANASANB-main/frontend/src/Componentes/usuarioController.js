import React from 'react';

//Header del Usuario
export const UsuarioHeader = ({ nombreUsuario, cerrarSesion }) => {
  return (
    <header className="contenedor-header">     
      <h1 className="titulo-bienvenida">
        Bienvenido(a) {nombreUsuario || ''}
      </h1>
      <button 
        className="boton-cerrar" 
        onClick={cerrarSesion}
        aria-label="Cerrar sesión"
      >
        Cerrar Sesión
      </button>
    </header>
  );
};

//Información del Usuario
export const InfoUsuario = ({ usuario, manzanas }) => {
  if (!usuario) {
    return (
      <section className="info-usuario" aria-labelledby="user-info-heading">
        <h2 id="user-info-heading" className="titulo-seccion">Información de la cuenta</h2>
        <p className="usuario-cargando"><strong>Cargando información...</strong></p>
      </section>
    );
  }

  const nombreManzana = manzanas[String(usuario.Id_M1)] 
    ? `${manzanas[String(usuario.Id_M1)]} (${usuario.Id_M1})` 
    : usuario.Id_M1;

  return (
    <section className="info-usuario" aria-labelledby="user-info-heading">
      <h2 id="user-info-heading" className="titulo-seccion">Información de la cuenta</h2>
      <div className="detalles-usuario">
        <p className="detalle-usuario"><strong>Identificación:</strong> {usuario.Id}</p>
        <p className="detalle-usuario"><strong>Nombre:</strong> {usuario.NombreUsuario}</p>
        <p className="detalle-usuario"><strong>Documento:</strong> {usuario.Documento}</p>
        <p className="detalle-usuario"><strong>Rol:</strong> {usuario.Rol}</p>
        <p className="detalle-usuario"><strong>Manzana:</strong> {nombreManzana}</p>
      </div>
    </section>
  );
};

//Navegación por Tabs
export const TabNavigation = ({ activeTab, setTab }) => {
  const tabs = [
    { key: 'servicios', label: 'Servicios Disponibles' },
    { key: 'solicitar', label: 'Solicitar Servicio' },
    { key: 'historial', label: 'Mis Solicitudes' }
  ];

  return (
    <nav className="botones-secciones" aria-label="Navegación de secciones">
      <div className="contenedor-botones">
        {tabs.map(tab => (
          <button 
            key={tab.key}
            className={`boton-seccion ${activeTab === tab.key ? 'activo' : ''}`} 
            onClick={() => setTab(tab.key)}
            aria-current={activeTab === tab.key ? 'page' : undefined}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </nav>
  );
};

//Tarjeta de Servicio
export const ServicioCard = ({ servicio, showActions = false, onEliminar = null }) => {
  return (
    <li className="usuario-servicio">
      <div className="servicio-nombre">
        {servicio.NombreServicio || servicio.servicio}
      </div>
      
      {servicio.TipoServicio && (
        <div className="servicio-tipo">{servicio.TipoServicio}</div>
      )}
      
      {servicio.fecha && (
        <div className="servicio-fecha">Fecha: {servicio.fecha}</div>
      )}
      
      {servicio.id && (
        <div className="servicio-fecha">Identificación: {servicio.id}</div>
      )}
      
      {!showActions && (
        <div className="servicio-descripcion">
          Servicio disponible para tu manzana
        </div>
      )}
      
      {showActions && onEliminar && (
        <button
          onClick={() => onEliminar(servicio.id)}
          className="boton-accion"
          style={{ backgroundColor: '#e74c3c', marginTop: '10px' }}
        >
          ELIMINAR
        </button>
      )}
    </li>
  );
};

//Lista de Servicios
export const ServiciosList = ({ 
  servicios, 
  emptyMessage = "No hay servicios disponibles",
  loadingMessage = "Cargando servicios...",
  showActions = false,
  onEliminar = null
}) => {
  if (servicios.length === 0) {
    return <p className="usuario-cargando">{emptyMessage}</p>;
  }

  return (
    <ul className="usuario-servicios-lista">
      {servicios.map((servicio, index) => (
        <ServicioCard 
          key={servicio.Id_S || servicio.id || index}
          servicio={servicio}
          showActions={showActions}
          onEliminar={onEliminar}
        />
      ))}
    </ul>
  );
};

//Servicios Disponibles
export const ServiciosDisponibles = ({ servicios }) => {
  return (
    <div className="usuario-servicios">
      <h3 className="usuario-servicios-titulo">Servicios Disponibles</h3>
      <ServiciosList 
        servicios={servicios}
        loadingMessage="Cargando servicios..."
        emptyMessage="No hay servicios disponibles"
      />
    </div>
  );
};

//Campo de Formulario
export const FormField = ({ 
  label, 
  children, 
  type = "text",
  value,
  onChange,
  required = false,
  className = "campo-formulario"
}) => {
  return (
    <div className={className}>
      <label className="campo-formulario-label">{label}:</label>
      {children || (
        <input
          type={type}
          className="campo-formulario-input"
          value={value}
          onChange={onChange}
          required={required}
        />
      )}
    </div>
  );
};

//Select de Servicios
export const ServicioSelect = ({ servicios, value, onChange, required = true }) => {
  return (
    <select
      className="campo-formulario-select"
      value={value}
      onChange={onChange}
      required={required}
    >
      <option value="">Seleccionar servicio</option>
      {servicios.map((servicio) => (
        <option key={servicio.Id_S} value={servicio.Id_S}>
          {servicio.NombreServicio}
        </option>
      ))}
    </select>
  );
};

//Formulario de Solicitud
export const SolicitarServicioForm = ({ 
  servicios, 
  servicioSeleccionado, 
  setServicioSeleccionado,
  fechaHora,
  setFechaHora,
  onSubmit 
}) => {
  return (
    <div className="usuario-servicios">
      <h3 className="usuario-servicios-titulo">Solicitar Servicio</h3>
      <form 
        onSubmit={onSubmit} 
        style={{ maxWidth: '400px', margin: '0 auto', padding: '20px' }}
      >
        <FormField label="Servicio">
          <ServicioSelect
            servicios={servicios}
            value={servicioSeleccionado}
            onChange={(e) => setServicioSeleccionado(e.target.value)}
            required={true}
          />
        </FormField>
        
        <FormField 
          label="Fecha y Hora"
          type="datetime-local"
          value={fechaHora}
          onChange={(e) => setFechaHora(e.target.value)}
          required={true}
        />
        
        <div className="formulario-botones">
          <button type="submit" className="boton-guardar">
            Solicitar Servicio
          </button>
        </div>
      </form>
    </div>
  );
};

//Mis Solicitudes
export const MisSolicitudes = ({ solicitudes, onEliminar }) => {
  return (
    <div className="usuario-servicios">
      <h3 className="usuario-servicios-titulo">Mis Solicitudes</h3>
      <ServiciosList 
        servicios={solicitudes}
        emptyMessage="No tienes solicitudes pendientes"
        showActions={true}
        onEliminar={onEliminar}
      />
    </div>
  );
};

//Contenido Principal por Tab
export const TabContent = ({ 
  activeTab, 
  servicios, 
  servicioSeleccionado,
  setServicioSeleccionado,
  fechaHora,
  setFechaHora,
  onSolicitarServicio,
  misSolicitudes,
  onEliminarSolicitud
}) => {
  return (
    <main className="seccion">
      <div className="seccion-contenido">
        {activeTab === 'servicios' && (
          <ServiciosDisponibles servicios={servicios} />
        )}

        {activeTab === 'solicitar' && (
          <SolicitarServicioForm
            servicios={servicios}
            servicioSeleccionado={servicioSeleccionado}
            setServicioSeleccionado={setServicioSeleccionado}
            fechaHora={fechaHora}
            setFechaHora={setFechaHora}
            onSubmit={onSolicitarServicio}
          />
        )}

        {activeTab === 'historial' && (
          <MisSolicitudes
            solicitudes={misSolicitudes}
            onEliminar={onEliminarSolicitud}
          />
        )}
      </div>
    </main>
  );
};

//Loading
export const LoadingMessage = ({ message = "Cargando..." }) => {
  return (
    <div className="loading-container">
      <p className="usuario-cargando"><strong>{message}</strong></p>
    </div>
  );
};

//Error
export const ErrorMessage = ({ message, onRetry = null }) => {
  return (
    <div className="error-container">
      <p className="error-message">{message}</p>
      {onRetry && (
        <button onClick={onRetry} className="boton-accion">
          Reintentar
        </button>
      )}
    </div>
  );
};

//Container Principal
export const UsuarioContainer = ({ children }) => {
  return (
    <div className='usuario-main'>
      <div className="contenedor-usuario">
        {children}
      </div>
    </div>
  );
};