import { Link } from 'react-router-dom';
import HeroCarousel from '../components/UI/HeroCarousel';

const Home = () => {
    const productos = [
        { id: 1, nombre: "ROG Ally X (2024)", precioAnt: "$1.199.990", precio: "$954.990", img: "src/assets/img/producto1.jpg", badge: "-20%", badgeColor: "#ff4757" },
        { id: 2, nombre: "Logitech Headset Pro X Lightspeed 2 Black", precio: "$346.990", img: "src/assets/img/producto2.jpg" },
        { id: 3, nombre: "Vidita Silla Gamer GX2000", precio: "$56.990", img: "src/assets/img/producto3.jpg", badge: "Nuevo", badgeColor: "#4EA495" },
        { id: 4, nombre: "AMD Ryzen 5 9600X", precio: "$289.990", img: "src/assets/img/producto4.jpg" }
    ];

    return (
        <main>
            <HeroCarousel />
            <section className="seccion-productos">
                <h2 className="titulo-seccion">Lo Más Vendido</h2>
                <div className="grid-productos">
                    {productos.map((prod) => (
                        <article className="card-producto" key={prod.id}>
                            <div className="contenedor-img">
                                <img src={prod.img} alt={prod.nombre} />
                                {prod.badge && <span className="badge-oferta" style={{ backgroundColor: prod.badgeColor }}>{prod.badge}</span>}
                            </div>
                            <div className="info-producto">
                                <h3>{prod.nombre}</h3>
                                <div className="precio-container">
                                    {prod.precioAnt && <span className="precio-anterior">{prod.precioAnt}</span>}
                                    <span className="precio-actual">{prod.precio}</span>
                                </div>
                                <button className="btn-agregar">Añadir al Carrito</button>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            <section className="seccion-servicio-tecnico">
                <div className="contenido-servicio">
                    <div className="columna-texto">
                        <h2>Servicio Técnico Especializado</h2>
                        <p>¿Tu equipo necesita una reparación? Contamos con expertos certificados listos para dejar tus dispositivos como nuevos.</p>
                        <Link to="/servicio-tecnico" className="btn-servicio">Agenda tu Revisión</Link>
                    </div>
                    <div className="columna-imagen">
                        <img src="src/assets/img/tecnico.jpg" alt="Taller" />
                    </div>
                </div>
            </section>

            <section className="seccion-newsletter">
                <div className="contenido-newsletter">
                    <h2>¡No te pierdas ninguna oferta!</h2>
                    <p>Suscríbete y obtén un <strong>10% de descuento</strong>.</p>
                    <form className="form-newsletter" onSubmit={(e) => e.preventDefault()}>
                        <input type="email" placeholder="Ingresa tu correo electrónico" required />
                        <button type="submit">Suscribirme</button>
                    </form>
                </div>
            </section>

            <section className="seccion-beneficios">
                <div className="beneficio-item"><div className="icono"><i className="fa-solid fa-truck-fast"></i></div><h3>Envíos a todo el país</h3><p>Recíbelo en la puerta.</p></div>
                <div className="beneficio-item"><div className="icono"><i className="fa-solid fa-credit-card"></i></div><h3>Pago Seguro</h3><p>Transacciones protegidas.</p></div>
                <div className="beneficio-item"><div className="icono"><i className="fa-solid fa-shield-halved"></i></div><h3>Garantía Total</h3><p>6 meses de garantía.</p></div>
                <div className="beneficio-item"><div className="icono"><i className="fa-solid fa-headset"></i></div><h3>Soporte 24/7</h3><p>Expertos listos para ayudarte.</p></div>
            </section>
        </main>
    );
};

export default Home;