import { useState } from "react";

function RegisterAdmin() {
  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      alert("Campos obligatorios");
      return;
    }

    if (form.password.length < 8) {
      alert("Mínimo 8 caracteres");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    users.push({ ...form, role: "admin" });

    localStorage.setItem("users", JSON.stringify(users));

    alert("Administrador creado");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Registro Administrador</h2>
      <input
        name="email"
        placeholder="Correo"
        onChange={(e) =>
          setForm({ ...form, email: e.target.value })
        }
      />
      <input
        type="password"
        placeholder="Contraseña"
        onChange={(e) =>
          setForm({ ...form, password: e.target.value })
        }
      />
      <button type="submit">Registrar</button>
    </form>
  );
}

export default RegisterAdmin;
