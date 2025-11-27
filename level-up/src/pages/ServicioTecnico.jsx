import { Link } from 'react-router-dom';

const ServicioTecnico = () => {

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('¡Cita agendada! Te contactaremos pronto.');
        e.target.reset();
    };

    return (
        <main>
            <section className="page-header-tecnico">
                <h1>Agenda tu Reparación</h1>
                <p>Expertos certificados listos para revivir tus dispositivos.</p>
            </section>

            <section className="contenedor-formulario-tecnico">
                <div className="card-formulario">
                    <h2><i className="fa-solid fa-screwdriver-wrench"></i> Datos de la Cita</h2>
                    <p className="subtitulo-form">Completa el formulario y te contactaremos para confirmar.</p>
                    
                    <form className="form-grid" onSubmit={handleSubmit}>
                        
                        <div className="input-group">
                            <label htmlFor="nombre">Nombre Completo</label>
                            <input type="text" id="nombre" placeholder="Ej: Juan Pérez" required />
                        </div>

                        <div className="input-group">
                            <label htmlFor="telefono">Teléfono / WhatsApp</label>
                            <input type="tel" id="telefono" placeholder="+56 9 ..." required />
                        </div>

                        <div className="input-group full-width">
                            <label htmlFor="email">Correo Electrónico</label>
                            <input type="email" id="email" placeholder="nombre@correo.com" required />
                        </div>

                        <div className="input-group">
                            <label htmlFor="dispositivo">Tipo de Dispositivo</label>
                            <select id="dispositivo" required defaultValue="">
                                <option value="" disabled>Selecciona una opción</option>
                                <option value="notebook">Notebook / Laptop</option>
                                <option value="pc">PC de Escritorio / Gamer</option>
                                <option value="consola">Consola (PlayStation/Xbox/Nintendo)</option>
                                <option value="celular">Celular / Smartphone</option>
                                <option value="tablet">Tablet</option>
                                <option value="otro">Otro</option>
                            </select>
                        </div>

                        <div className="input-group">
                            <label htmlFor="fecha">Fecha Preferida</label>
                            <input type="date" id="fecha" required />
                        </div>

                        <div className="input-group full-width">
                            <label htmlFor="mensaje">Descripción del Problema</label>
                            <textarea 
                                id="mensaje" 
                                rows="5" 
                                placeholder="Cuéntanos qué falla tiene tu equipo (ej: no enciende, pantalla rota, lento...)" 
                                required
                            ></textarea>
                        </div>

                        <div className="input-group full-width">
                            <button type="submit" className="btn-confirmar">Confirmar Cita</button>
                        </div>

                    </form>
                </div>
            </section>

        </main>
    );
};

export default ServicioTecnico;