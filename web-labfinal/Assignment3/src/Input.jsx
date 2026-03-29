import React from "react";

// Custom input component that receives props from parent
function CustomInput({ label, type, value, onChange }) {
  return (
    <div style={{ marginBottom: "10px" }}>
      <label>
        {label}:{" "}
        <input
          type={type}
          value={value}
          onChange={onChange} // send changes back to parent
        />
      </label>
    </div>
  );
}

export default CustomInput;