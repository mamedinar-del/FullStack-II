import React from 'react';

const SobreNosotros = () => {
    return (
        <main>
            <section className="page-header">
                <h1>Nuestra Historia</h1>
                <p>Conoce al equipo detrás de Level-Up Store</p>
            </section>

            <section className="about-section">
                <div className="about-container">
                    <div className="about-text">
                        <h2>Pasión por la Tecnología</h2>
                        <p>Fundada en 2024, Level-Up nació con una misión clara: democratizar el acceso a la mejor tecnología gaming en Chile.</p>
                        <p>Lo que comenzó como un pequeño taller de reparación en un garaje, hoy es una de las tiendas líderes del sector. Creemos que la tecnología no es solo hardware, es una herramienta para crear, jugar y conectar.</p>
                    </div>
                    <div className="about-image">
                        <img src="src/assets/img/about-us.png" alt="Nuestro equipo trabajando" />
                    </div>
                </div>
            </section>

            <section className="testimonios-section">
                <h2 className="titulo-centro">Lo que dicen nuestros clientes</h2>
                <p className="subtitulo-centro">La confianza de nuestra comunidad es lo primero</p>
                
                <div className="testimonios-grid">
                    <div className="testimonio-card">
                        <div className="stars">⭐⭐⭐⭐⭐</div>
                        <p>"Excelente atención, me ayudaron a armar mi PC desde cero y quedó increíble. Los precios son muy competitivos y la asesoría es real, no te intentan vender lo más caro."</p>
                        <h4>- Felipe Muñoz</h4>
                    </div>
                    <div className="testimonio-card">
                        <div className="stars">⭐⭐⭐⭐⭐</div>
                        <p>"El envío fue super rápido, compré un lunes y el martes ya tenía mi PS5 en casa. Llegó todo super bien embalado y protegido. ¡Gracias Level-Up!"</p>
                        <h4>- Andrea Rojas</h4>
                    </div>
                    <div className="testimonio-card">
                        <div className="stars">⭐⭐⭐⭐⭐</div>
                        <p>"El servicio técnico revivió mi notebook que daba por muerto en otros lados. Son unos magos y muy transparentes con los repuestos que usan."</p>
                        <h4>- Javier Soto</h4>
                    </div>
                </div>
            </section>

            <section className="faq-section">
                <h2 className="titulo-centro">Preguntas Frecuentes</h2>
                
                <div className="faq-grid-horizontal">
                    <div className="faq-item-horizontal">
                        <i className="fa-solid fa-shop faq-icon"></i>
                        <h3>¿Tienen tienda física?</h3>
                        <p>¡Sí! Estamos en Antonio Varas 666, Santiago. Ven a probar los equipos.</p>
                    </div>
                    <div className="faq-item-horizontal">
                        <i className="fa-solid fa-truck-fast faq-icon"></i>
                        <h3>¿Hacen envíos?</h3>
                        <p>Despachamos a todo Chile vía BlueExpress y Starken (2-5 días).</p>
                    </div>
                    <div className="faq-item-horizontal">
                        <i className="fa-solid fa-shield-halved faq-icon"></i>
                        <h3>¿Garantía?</h3>
                        <p>6 meses en productos nuevos y 3 meses en Open Box.</p>
                    </div>
                    <div className="faq-item-horizontal">
                        <i className="fa-solid fa-file-invoice-dollar faq-icon"></i>
                        <h3>¿Factura?</h3>
                        <p>Sí, emitimos boleta y factura. Pídela al finalizar tu compra.</p>
                    </div>
                </div>
            </section>

            <section className="pagos-section">
                <h2 className="titulo-centro">Medios de Pago</h2>
                <p className="subtitulo-centro">Paga seguro con tus métodos favoritos</p>
                
                <div className="pagos-grid">
                    <div className="pago-item">
                        <i className="fa-solid fa-credit-card"></i>
                        <span>Webpay Plus</span>
                    </div>
                    <div className="pago-item">
                        <i className="fa-regular fa-credit-card"></i>
                        <span>Redcompra</span>
                    </div>
                    <div className="pago-item">
                        <i className="fa-solid fa-money-bill-transfer"></i>
                        <span>Transferencia</span>
                    </div>
                    <div className="pago-item">
                        <i className="fa-solid fa-handshake"></i>
                        <span>Mercado Pago</span>
                    </div>
                    <div className="pago-item">
                        <i className="fa-solid fa-mobile-screen-button"></i>
                        <span>Mach</span>
                    </div>
                    <div className="pago-item">
                        <i className="fa-solid fa-shop"></i>
                        <span>Efectivo</span>
                    </div>
                </div>
            </section>

        </main>
    );
};

export default SobreNosotros;