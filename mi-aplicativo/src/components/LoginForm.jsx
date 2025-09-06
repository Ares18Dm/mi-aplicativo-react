import React, { useState } from "react";

function LoginForm({ onLogin }) {
    const [loginData, setLoginData] = useState({
    username: "",
    password: "",
    });

    const handleChange = (e) => {
    setLoginData({
        ...loginData,
        [e.target.name]: e.target.value,
    });
    };

    const handleSubmit = (e) => {
    e.preventDefault();
    if (loginData.username && loginData.password) {
        onLogin();
    } else {
        alert("Por favor ingrese usuario y contraseña");
    }
    };

    return (
    <div>
        <h2>Iniciar Sesión</h2>
        <form onSubmit={handleSubmit}>
        <input
            type="text"
            name="username"
            placeholder="Usuario"
            value={loginData.username}
            onChange={handleChange}
            required
        />
        <br />
        <input
            type="password"
            name="password"
            placeholder="Contraseña"
            value={loginData.password}
            onChange={handleChange}
            required
        />
        <br />
        <button type="submit">Ingresar</button>
        </form>
    </div>
    );
}

export default LoginForm;