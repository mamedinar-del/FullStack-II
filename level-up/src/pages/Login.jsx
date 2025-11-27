import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (email === 'admin' && password === 'admin') {
            navigate('/admin');
        } else {
            alert('Usuario o contraseña incorrectos (Prueba admin/admin)');
        }
    };

    return (
        <main className="login-bg">
            <div className="login-container">
                <div className="login-header"><h2>¡Hola de nuevo! 👋</h2><p>Ingresa tus datos</p></div>
                <form className="login-form" onSubmit={handleSubmit}>
                    <div className="input-wrapper">
                        <label>Usuario</label>
                        <div className="input-icon-box">
                            <i className="fa-solid fa-envelope icon-input"></i>
                            <input type="text" placeholder="admin" value={email} onChange={(e) => setEmail(e.target.value)} required />
                        </div>
                    </div>
                    <div className="input-wrapper">
                        <label>Contraseña</label>
                        <div className="input-icon-box">
                            <i className="fa-solid fa-lock icon-input"></i>
                            <input type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required />
                        </div>
                    </div>
                    <button type="submit" className="btn-login">Iniciar Sesión</button>
                </form>
                <div className="login-footer"><p>¿No tienes cuenta? <Link to="/register">Regístrate</Link></p></div>
            </div>
        </main>
    );
};

export default Login;