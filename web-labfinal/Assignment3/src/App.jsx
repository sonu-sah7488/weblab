import React, { useState } from "react";
import CustomInput from "./components/CustomInput";

function App() {

  // Login form state
  const [loginData, setLoginData] = useState({ email: "", password: "" });

  // Register form state
  const [registerData, setRegisterData] = useState({
    name: "",
    email: "",
    password: "",
  });

  
  // Handle login input change
  const handleLoginChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };

  // Handle register input change
  const handleRegisterChange = (e) => {
    setRegisterData({ ...registerData, [e.target.name]: e.target.value });
  };

  // Handle login submit
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    alert(`Login Data: ${JSON.stringify(loginData)}`);
  };

  // Handle register submit
  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    alert(`Register Data: ${JSON.stringify(registerData)}`);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>LAB3 - Login and Register Forms</h1>

      {/* ---------- LOGIN FORM ---------- */}
      <h2>Login</h2>
      <form onSubmit={handleLoginSubmit}>
        <CustomInput
          label="Email"
          type="email"
          value={loginData.email}
          onChange={handleLoginChange}
          name="email"
        />
        <CustomInput
          label="Password"
          type="password"
          value={loginData.password}
          onChange={handleLoginChange}
          name="password"
        />
        <button type="submit">Login</button>
      </form>

      {/* ---------- REGISTER FORM ---------- */}
      <h2>Register</h2>
      <form onSubmit={handleRegisterSubmit}>
        <CustomInput
          label="Name"
          type="text"
          value={registerData.name}
          onChange={handleRegisterChange}
          name="name"
        />
        <CustomInput
          label="Email"
          type="email"
          value={registerData.email}
          onChange={handleRegisterChange}
          name="email"
        />
        <CustomInput
          label="Password"
          type="password"
          value={registerData.password}
          onChange={handleRegisterChange}
          name="password"
        />
        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default App;