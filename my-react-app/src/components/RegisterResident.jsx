import { useState } from "react";
import { useNavigate } from "react-router-dom";

function RegisterResident() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
    residenceNumber: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const newUser = {
      email: form.email,
      password: form.password,
      residenceNumber: form.residenceNumber,
      role: "resident"
    };

    const updatedUsers = [...users, newUser];

    localStorage.setItem("users", JSON.stringify(updatedUsers));

    console.log("Guardado en localStorage:", updatedUsers);

    alert("Registro exitoso");

    navigate("/");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Registro Residente</h2>

      <input
        name="email"
        type="email"
        placeholder="Correo"
        value={form.email}
        onChange={handleChange}
        required
      />

      <input
        name="password"
        type="password"
        placeholder="Contraseña"
        value={form.password}
        onChange={handleChange}
        required
      />

      <input
        name="residenceNumber"
        placeholder="Número de residencia"
        value={form.residenceNumber}
        onChange={handleChange}
        required
      />

      <button type="submit">Registrar</button>
    </form>
  );
}

export default RegisterResident;
