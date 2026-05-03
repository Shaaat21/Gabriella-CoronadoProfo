import { Link, NavLink } from "react-router-dom";
import logoPhoto from "../lawer Photo.webp";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

function Navbar() {
  return (
    <header className="site-header">
      <Link className="brand" to="/">
        <span className="brand-mark" aria-hidden="true">
          <img src={logoPhoto} alt="" />
        </span>
        <span>Gaby Coronado</span>
      </Link>

      <nav className="nav" aria-label="Main navigation">
        {links.map((link) => (
          <NavLink
            className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
            key={link.to}
            to={link.to}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}

export default Navbar;
