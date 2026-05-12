import { Link, Outlet } from "react-router-dom";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <nav style={{ marginBottom: "20px" }}>
        <Link to="/" style={{ marginRight: "10px" }}>
          Home
        </Link>
        <Link to="/products" style={{ marginRight: "10px" }}>
          Products
        </Link>
        <Link to="/about" style={{ marginRight: "10px" }}>
          About
        </Link>
        <Link to="/contact">Contact</Link>
      </nav>

      <Outlet />
    </div>
  );
}

export default App;
