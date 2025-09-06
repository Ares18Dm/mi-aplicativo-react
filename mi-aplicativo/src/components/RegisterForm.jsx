import React, { useState } from "react";

function RegisterForm() {
    const [formData, setFormData] = useState({
    username: "",
    password: "",
    });

    const handleChange = (e) => {
    setFormData({
        ...formData,
        [e.target.name]: e.target.value,
    });
    };

    const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Usuario registrado: ${formData.username}`);
    };

    return (
    <div>
        <h2>Registro de Usuario</h2>
        <form onSubmit={handleSubmit}>
        <input
            type="text"
            name="username"
            placeholder="Usuario"
            value={formData.username}
            onChange={handleChange}
            required
        />
        <br />
        <input
            type="password"
            name="password"
            placeholder="Contraseña"
            value={formData.password}
            onChange={handleChange}
            required
        />
        <br />
        <button type="submit">Registrarse</button>
        </form>
    </div>
    );
}

export default RegisterForm;
