export function Select({ 
  label, 
  value, 
  onChange, 
  options = [],
  placeholder = 'Select an option',
  className = ''
}) {
  return (
    <div className={`select-group ${className}`.trim()}>
      {label && (
        <label className="select-label">
          {label}
        </label>
      )}
      <select 
        value={value} 
        onChange={onChange}
        className="select-field"
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
