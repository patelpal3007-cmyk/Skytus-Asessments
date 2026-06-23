import "../styles/InputField.css";

function InputField({
  label,
  type,
  name,
  value,
  placeholder,
  error,
  onChange,
  onBlur
}) {
  return (
    <div className="input-group">
      <label>{label}</label>

      <input
        type={type}
        name={name}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        onBlur={onBlur}
        className={error ? "input-error" : value ? "input-success" : ""}
      />

      <small>{error}</small>
    </div>
  );
}

export default InputField;
