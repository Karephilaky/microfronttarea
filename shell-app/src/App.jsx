import "./App.css";

function App() {
  return (
    <div className="shell">
      <h1>Shell App - Microfrontends</h1>

      <div className="microfrontends">
        <section>
          <h2>Microfrontend Productos</h2>
          <iframe
            src="http://localhost:5175"
            title="Productos MF"
          />
        </section>

        <section>
          <h2>Microfrontend Usuarios</h2>
          <iframe
            src="http://localhost:5173"
            title="Usuarios MF"
          />
        </section>
      </div>
    </div>
  );
}

export default App;
