import PerfilUsuario from "./components/PerfilUsuario";
import BotonEditar from "./components/BotonEditar";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Usuarios</h2>

      <PerfilUsuario>
        <h3>Juan Pérez</h3>
        <p>Correo: juan@email.com</p>
        <BotonEditar>Editar Perfil</BotonEditar>
      </PerfilUsuario>
    </div>
  );
}

export default App;
