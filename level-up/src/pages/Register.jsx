import { Link } from 'react-router-dom';

const Register = () => {

    const regionesChile = [
        { id: "AP", nombre: "Arica y Parinacota" },
        { id: "TA", nombre: "Tarapacá" },
        { id: "AN", nombre: "Antofagasta" },
        { id: "AT", nombre: "Atacama" },
        { id: "CO", nombre: "Coquimbo" },
        { id: "VA", nombre: "Valparaíso" },
        { id: "RM", nombre: "Metropolitana de Santiago" },
        { id: "LI", nombre: "Libertador Gral. Bernardo O'Higgins" },
        { id: "ML", nombre: "Maule" },
        { id: "NB", nombre: "Ñuble" },
        { id: "BI", nombre: "Biobío" },
        { id: "AR", nombre: "Araucanía" },
        { id: "LR", nombre: "Los Ríos" },
        { id: "LL", nombre: "Los Lagos" },
        { id: "AI", nombre: "Aysén del Gral. Carlos Ibáñez del Campo" },
        { id: "MA", nombre: "Magallanes y de la Antártica Chilena" }
    ];

    const handleRegister = (e) => {
        e.preventDefault();
        alert("¡Cuenta creada con éxito! (Simulado)");
    };

    return (
        <main className="login-bg">
            
            <form className="register-layout" onSubmit={handleRegister}>
                
                <div className="register-card">
                    <div className="card-header">
                        <h2><i className="fa-solid fa-user-shield"></i> Datos de Cuenta</h2>
                        <p>Información obligatoria</p>
                    </div>

                    <div className="form-row">
                        <div className="input-wrapper">
                            <label>Nombre *</label>
                            <div className="input-icon-box">
                                <i className="fa-solid fa-user icon-input"></i>
                                <input type="text" placeholder="Juan" required />
                            </div>
                        </div>
                        <div className="input-wrapper">
                            <label>Apellido *</label>
                            <div className="input-icon-box">
                                <i className="fa-solid fa-user icon-input"></i>
                                <input type="text" placeholder="Pérez" required />
                            </div>
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="input-wrapper">
                            <label>RUT *</label>
                            <div className="input-icon-box">
                                <i className="fa-solid fa-id-card icon-input"></i>
                                <input type="text" placeholder="12.345.678-9" required />
                            </div>
                        </div>
                        <div className="input-wrapper">
                            <label>Teléfono *</label>
                            <div className="input-icon-box">
                                <i className="fa-solid fa-phone icon-input"></i>
                                <input type="tel" placeholder="+56 9 ..." required />
                            </div>
                        </div>
                    </div>

                    <div className="input-wrapper">
                        <label>Correo Electrónico *</label>
                        <div className="input-icon-box">
                            <i className="fa-solid fa-envelope icon-input"></i>
                            <input type="email" placeholder="ejemplo@correo.com" required />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="input-wrapper">
                            <label>Contraseña *</label>
                            <div className="input-icon-box">
                                <i className="fa-solid fa-lock icon-input"></i>
                                <input type="password" placeholder="••••••" required />
                            </div>
                        </div>
                        <div className="input-wrapper">
                            <label>Confirmar *</label>
                            <div className="input-icon-box">
                                <i className="fa-solid fa-lock icon-input"></i>
                                <input type="password" placeholder="••••••" required />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="register-card optional-card">
                    <div className="card-header">
                        <h2>
                            <i className="fa-solid fa-truck-fast"></i> 
                            Datos de Envío
                            <span className="tag-opcional">(Opcional)</span>
                        </h2>
                    </div>

                    <div className="input-wrapper">
                        <label>Región</label>
                        <div className="input-icon-box">
                            <i className="fa-solid fa-map icon-input"></i>
                            <select id="select-region" defaultValue="">
                                <option value="" disabled>Selecciona una región</option>
                                {regionesChile.map((region) => (
                                    <option key={region.id} value={region.id}>
                                        {region.nombre}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="input-wrapper">
                        <label>Comuna</label>
                        <div className="input-icon-box">
                            <i className="fa-solid fa-map-pin icon-input"></i>
                            <input type="text" placeholder="Ej: Providencia" />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="input-wrapper" style={{ flex: 2 }}>
                            <label>Calle</label>
                            <div className="input-icon-box">
                                <i className="fa-solid fa-road icon-input"></i>
                                <input type="text" placeholder="Av. Principal" />
                            </div>
                        </div>
                        <div className="input-wrapper" style={{ flex: 1 }}>
                            <label>Número</label>
                            <div className="input-icon-box">
                                <i className="fa-solid fa-hashtag icon-input"></i>
                                <input type="text" placeholder="123" />
                            </div>
                        </div>
                    </div>

                    <div className="input-wrapper">
                        <label>Depto / Casa (Opcional)</label>
                        <div className="input-icon-box">
                            <i className="fa-solid fa-building icon-input"></i>
                            <input type="text" placeholder="Ej: 402B" />
                        </div>
                    </div>

                    <div className="info-box">
                        <i className="fa-solid fa-circle-info"></i>
                        <p>Puedes agregar esta información más tarde en "Mi Perfil".</p>
                    </div>
                </div>

                <div className="form-footer-action">
                    <label className="checkbox-container">
                        <input type="checkbox" required /> Acepto los <a href="#">Términos y Condiciones</a>
                    </label>
                    
                    <button type="submit" className="btn-login btn-grande">Crear Mi Cuenta</button>
                    
                    <p className="login-link">¿Ya tienes cuenta? <Link to="/login">Inicia Sesión</Link></p>
                </div>

            </form>
        </main>
    );
};

export default Register;