import CardProducto from "./components/CardProducto";
import BotonComprar from "./components/BotonComprar";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Productos</h2>

      <CardProducto>
        <h3>Producto A</h3>
        <p>Precio: $10</p>
        <BotonComprar>Comprar</BotonComprar>
      </CardProducto>
    </div>
  );
}

export default App;
