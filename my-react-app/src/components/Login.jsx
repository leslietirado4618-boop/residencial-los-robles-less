import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleLogin = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];

   console.log("Usuarios guardados:", users);
   console.log("Email ingresado:", form.email);
   console.log("Password ingresado:", form.password);

    const user = users.find(
      (u) =>
        u.email.toLowerCase() === form.email.toLowerCase() &&
        u.password === form.password
    );

    if (!user) {
      alert("Credenciales incorrectas");
      return;
    }

    localStorage.setItem("currentUser", JSON.stringify(user));
    navigate("/menu");
  };

  return (
    <form onSubmit={handleLogin}>
      <h2>Inicio de Sesión</h2>

      <input
     name="email"
     type="email"
     value={form.email}
     onChange={handleChange}
     autoComplete="email"
     required
     />

     <input
     name="password"
     type="password"
     value={form.password}
     onChange={handleChange}
     autoComplete="current-password"
      required
     />



      <button type="submit">Ingresar</button> 

    <p>
     ¿No tienes cuenta? <Link to="/register-resident">Regístrate aquí</Link>
    </p>
    </form>
  );
}

export default Login;


