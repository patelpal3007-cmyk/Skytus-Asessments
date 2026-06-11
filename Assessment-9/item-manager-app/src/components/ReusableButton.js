import React from "react";

function ReusableInput({ label, type, value, placeholder, onChange }) {
  return (
    <>
      <label>{label}</label>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
      />
    </>
  );
}

export default ReusableInput;