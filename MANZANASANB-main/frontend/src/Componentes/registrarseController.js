import React from 'react';

//Header del Formulario
export const FormHeader = ({ title = "Registre sus datos" }) => {
  return (
    <header className="form-header">
      <h1 className="form-title">{title}</h1>
    </header>
  );
};

//Input de Texto
export const FormInput = ({ 
  id, 
  name, 
  label, 
  value, 
  onChange, 
  type = "text", 
  placeholder,
  required = false 
}) => {
  return (
    <div className="form-group">
      <label htmlFor={id} className="form-label">{label}</label>
      <input
        type={type}
        id={id}
        name={name}
        className="form-input"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        aria-required={required}
      />
    </div>
  );
};

//Select
export const FormSelect = ({ 
  id, 
  name, 
  label, 
  value, 
  onChange, 
  options, 
  loading = false,
  loadingText = "Cargando...",
  placeholder = "Seleccione...",
  required = false 
}) => {
  return (
    <div className="form-group">
      <label htmlFor={id} className="form-label">{label}</label>
      <select
        name={name}
        id={id}
        className="form-select"
        value={value}
        onChange={onChange}
        required={required}
        aria-required={required}
        disabled={loading}
      >
        <option value="">
          {loading ? loadingText : placeholder}
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

//Campo de Nombre
export const NombreField = ({ value, onChange }) => {
  return (
    <FormInput
      id="NombreUsuario"
      name="NombreUsuario"
      label="Nombre"
      value={value}
      onChange={onChange}
      placeholder="Ingrese su nombre completo"
      required={true}
    />
  );
};

//Campo de Tipo de Documento
export const TipoDocumentoField = ({ value, onChange }) => {
  const tiposDocumento = [
    { value: "CC", label: "Cédula de Ciudadanía" },
    { value: "TI", label: "Tarjeta de Identidad" },
    { value: "CE", label: "Cédula de Extranjería" }
  ];

  return (
    <FormSelect
      id="TipoDocumento"
      name="TipoDocumento"
      label="Tipo de documento"
      value={value}
      onChange={onChange}
      options={tiposDocumento}
      required={true}
    />
  );
};

//Campo de Rol
export const RolField = ({ value, onChange }) => {
  const roles = [
    { value: "usuario", label: "Usuario" },
    { value: "administrador", label: "Administrador" }
  ];

  return (
    <FormSelect
      id="Rol"
      name="Rol"
      label="Tipo de usuario"
      value={value}
      onChange={onChange}
      options={roles}
      required={true}
    />
  );
};

//Campo de Documento
export const DocumentoField = ({ value, onChange }) => {
  return (
    <FormInput
      id="Documento"
      name="Documento"
      label="Documento"
      value={value}
      onChange={onChange}
      placeholder="Ingrese su número de documento"
      required={true}
    />
  );
};

//Campo de Manzana
export const ManzanaField = ({ value, onChange, manzanas, cargandoManzanas }) => {
  const manzanaOptions = manzanas.map(manzana => ({
    value: manzana.Id_M,
    label: manzana.NombreManzana
  }));

  return (
    <FormSelect
      id="Man"
      name="Man"
      label="Manzana"
      value={value}
      onChange={onChange}
      options={manzanaOptions}
      loading={cargandoManzanas}
      loadingText="Cargando manzanas..."
      required={true}
    />
  );
};

//Botón de Submit con Loading
export const SubmitButton = ({ loading, loadingText = "Procesando...", submitText = "Enviar" }) => {
  return (
    <button 
      className="boton submit-button" 
      type="submit" 
      disabled={loading}
      aria-busy={loading}
    >
      {loading ? (
        <>
          <span className="spinner" aria-hidden="true"></span>
          {loadingText}
        </>
      ) : submitText}
    </button>
  );
};

//Botón de Navegación
export const NavigationButton = ({ 
  onClick, 
  text = "Atrás", 
  className = "boton back-button",
  type = "button" 
}) => {
  return (
    <button 
      className={className}
      type={type} 
      onClick={onClick}
    >
      {text}
    </button>
  );
};

//Acciones del Formulario
export const FormActions = ({ 
  loading, 
  navigate, 
  submitText, 
  loadingText,
  backText = "Atrás",
  backPath = "/" 
}) => {
  return (
    <div className="form-actions">
      <SubmitButton 
        loading={loading} 
        loadingText={loadingText}
        submitText={submitText}
      />
      <NavigationButton 
        onClick={() => navigate(backPath)}
        text={backText}
      />
    </div>
  );
};

//Campos del Formulario
export const FormFields = ({ formData, onChange, manzanas, cargandoManzanas }) => {
  return (
    <div className="form-fields">
      <NombreField 
        value={formData.NombreUsuario} 
        onChange={onChange} 
      />
      
      <TipoDocumentoField 
        value={formData.TipoDocumento} 
        onChange={onChange} 
      />
      
      <RolField 
        value={formData.Rol} 
        onChange={onChange} 
      />
      
      <DocumentoField 
        value={formData.Documento} 
        onChange={onChange} 
      />
      
      <ManzanaField 
        value={formData.Man} 
        onChange={onChange} 
        manzanas={manzanas}
        cargandoManzanas={cargandoManzanas}
      />
    </div>
  );
};

//Formulario de Registro
export const RegistroForm = ({ 
  formData, 
  onChange, 
  onSubmit, 
  loading, 
  manzanas, 
  cargandoManzanas, 
  navigate 
}) => {
  return (
    <form className="formulario" onSubmit={onSubmit} aria-label="Formulario de registro">
      <FormHeader title="Registre sus datos" />
      
      <FormFields 
        formData={formData}
        onChange={onChange}
        manzanas={manzanas}
        cargandoManzanas={cargandoManzanas}
      />
      
      <FormActions 
        loading={loading}
        navigate={navigate}
        submitText="Enviar"
        loadingText="Procesando..."
        backText="Atrás"
        backPath="/"
      />
    </form>
  );
};

//Container Principal
export const RegistroContainer = ({ children }) => {
  return (
    <div className='Registrarsebody'>
      {children}
    </div>
  );
};

//Mensaje de Error
export const ErrorMessage = ({ message, onClose }) => {
  if (!message) return null;
  
  return (
    <div className="error-message" role="alert">
      <span>{message}</span>
      {onClose && (
        <button onClick={onClose} className="error-close" aria-label="Cerrar mensaje">
          ×
        </button>
      )}
    </div>
  );
};

//Loading Global
export const LoadingOverlay = ({ isVisible, message = "Cargando..." }) => {
  if (!isVisible) return null;
  
  return (
    <div className="loading-overlay">
      <div className="loading-content">
        <span className="spinner" aria-hidden="true"></span>
        <p>{message}</p>
      </div>
    </div>
  );
};
