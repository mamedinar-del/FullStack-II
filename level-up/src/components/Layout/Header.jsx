import { Link } from 'react-router-dom';
import logo from '../../assets/img/LogoTienda-SinFondo.png';

const Header = () => {
  return (
    <header className="header-principal">
        <div className="logo-container">
            <Link to="/">
                <img src={logo} alt="Logo Level-Up" className="mi-logo" />
            </Link>
        </div>

        <div className="buscador-container">
            <form action="#" method="GET" className="search-box">
                <input type="text" placeholder="Buscar productos..." />
                <button type="submit">
                    <i className="fa-solid fa-magnifying-glass"></i>
                </button>
            </form>
        </div>

        <div className="acciones-usuario">
            <div className="dropdown">
                <button className="dropbtn">
                    <i className="fa-solid fa-user"></i> Mi Cuenta <i className="fa-solid fa-caret-down"></i>
                </button>
                <div className="dropdown-content">
                    <Link to="/login">Iniciar Sesión</Link>
                    <Link to="/register">Registrarse</Link>
                    <a href="#">Mis Pedidos</a>
                </div>
            </div>

            <div className="carrito-container">
                <Link to="#" className="btn-carrito">
                    <i className="fa-solid fa-cart-shopping"></i> <span className="contador">0</span>
                </Link>
            </div>
        </div>
    </header>
  );
};

export default Header;