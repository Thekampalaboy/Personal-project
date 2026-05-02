 export function InputField({ type, placeholder, value, onChange }) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      className="input"
      value={value}
      onChange={onChange}
      required
    />
  );
}
export function Button({ text, variant }) {
  return <button className={`btn ${variant}`}>{text}</button>;
}

export function AuthSwitch({ text, actionText, onClick }) {
  return (
    <p className="auth-switch">
      {text}{" "}
      <button className="link" onClick={onClick}>
        {actionText}
      </button>
    </p>
  );
}
