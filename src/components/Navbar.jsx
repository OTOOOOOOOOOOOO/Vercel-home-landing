import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ padding: "1rem", background: "#1e293b", color: "white" }}>
      <Link to="/" style={{ marginRight: "1rem", color: "white" }}>Home</Link>
      <Link to="/about" style={{ marginRight: "1rem", color: "white" }}>About</Link>
      <Link to="/contact" style={{ marginRight: "1rem", color: "white" }}>Contact</Link>
      <Link to="/temperature" style={{ color: "white" }}>Temperature</Link>
    </nav>
  );
}
