import "./Input.css";

function Input({ value, onChange, placeholder, onKeyDown }) {
  return (
    <input
      className="input"
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      onKeyDown={onKeyDown}
    />
  );
}

export default Input;