import "./Input.css";

export default function Input(params) {
  let { labelIcon, label, placeHolder, inputType, value, onChange } = params;

  return (
    <div className="input-container">
      <label htmlFor="input">
        {labelIcon} {label}
      </label>
      <input
        type={inputType}
        id="input"
        placeholder={placeHolder}
        value={value}
        onChange={onChange}
      />
    </div>
  );
}
