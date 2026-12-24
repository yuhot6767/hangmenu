import { NavLink } from "react-router-dom";

export default function Navbar() {
  const linkStyle = ({ isActive }) => ({
    fontWeight: isActive ? "bold" : "normal",
    textDecoration: isActive ? "underline" : "none",
    marginRight: "16px",
  });

  return (
    <nav>
      <NavLink to="/" style={linkStyle} end>
        Home
      </NavLink>
      <NavLink to="/menu" style={linkStyle}>
        Menu
      </NavLink>
      <NavLink to="/cart" style={linkStyle}>
        Cart
      </NavLink>
    </nav>
  );
}
