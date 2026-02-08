function Menu() {
  const user = JSON.parse(localStorage.getItem("currentUser"));

  if (!user) {
    return <p>No hay sesión activa. Inicia sesión.</p>;
  }

  return (
    <div>
      <h2>Menú Principal</h2>
      <p>Bienvenido {user.email}</p>

      <ul>
        <li>Página principal</li>
        <li>Encuestas</li>
        <li>Incidencias</li>
        <li>Pagos</li>
        <li>Historial</li>
      </ul>

      {user.role === "admin" && (
        <p>Opciones especiales de administrador</p>
      )}
    </div>
  );
}

export default Menu;
