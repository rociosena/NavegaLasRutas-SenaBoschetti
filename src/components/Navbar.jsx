import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar">
      <h2>Mi Tienda</h2>
      <ul>
        <li><Link to="/">Inicio</Link></li>
        <li><Link to="/category/ropa">Ropa</Link></li>
        <li><Link to="/category/calzado">Calzado</Link></li>
        <li><Link to="/category/accesorios">Accesorios</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;
