export function Input({ 
  label, 
  value, 
  onChange, 
  type = 'text',
  placeholder = '',
  required = false,
  error = '',
  className = ''
}) {
  return (
    <div className={`input-group ${className}`.trim()}>
      {label && (
        <label className="input-label">
          {label}
          {required && <span className="input-required">*</span>}
        </label>
      )}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className={`input-field ${error ? 'input-field--error' : ''}`.trim()}
      />
      {error && <span className="input-error">{error}</span>}
    </div>
  );
}
