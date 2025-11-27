import { useState } from 'react';
import { Link } from 'react-router-dom';

const AdminPanel = () => {
    const [activeTab, setActiveTab] = useState('dashboard');
    
    const [productos, setProductos] = useState([
        { id: 101, nombre: "Laptop Gamer Pro", cat: "Notebooks", precio: 960000 },
        { id: 102, nombre: "Mouse RGB", cat: "Periféricos", precio: 25000 }
    ]);

    const [usuarios] = useState([
        { id: 1, nombre: "Juan Pérez", email: "juan@gmail.com", estado: "Activo" },
        { id: 2, nombre: "Maria Silva", email: "maria@hotmail.com", estado: "Activo" },
        { id: 3, nombre: "Carlos Ruiz", email: "carlos@empresa.cl", estado: "Pendiente" }
    ]);

    const [pedidos] = useState([
        { id: "#ORD-001", cliente: "Juan Pérez", fecha: "24/11/2025", total: "$150.000", estado: "Enviado" },
        { id: "#ORD-002", cliente: "Ana López", fecha: "25/11/2025", total: "$45.990", estado: "Pendiente" },
        { id: "#ORD-003", cliente: "Pedro Gil", fecha: "26/11/2025", total: "$890.000", estado: "Procesando" }
    ]);

    const [nuevoProducto, setNuevoProducto] = useState({
        nombre: '',
        precio: '',
        categoria: '',
        img: ''
    });

    const handleInputChange = (e) => {
        setNuevoProducto({
            ...nuevoProducto,
            [e.target.name]: e.target.value
        });
    };

    const handleAgregarProducto = (e) => {
        e.preventDefault();
        const prod = {
            id: 100 + productos.length + 1,
            nombre: nuevoProducto.nombre,
            cat: nuevoProducto.categoria,
            precio: nuevoProducto.precio
        };
        setProductos([...productos, prod]);
        alert("Producto agregado correctamente");
        setNuevoProducto({ nombre: '', precio: '', categoria: '', img: '' });
    };

    const eliminarProducto = (id) => {
        if (window.confirm('¿Estás seguro de eliminar este producto?')) {
            setProductos(productos.filter(p => p.id !== id));
        }
    };

    const getColorEstado = (estado) => {
        if (estado === 'Enviado') return '#4EA495';
        if (estado === 'Pendiente') return '#ff9900';
        return '#333';
    };

    return (
        <div className="admin-layout">
            
            <aside className="admin-sidebar">
                <div className="sidebar-header">
                    <img src="/src/assets/img/LogoTienda-SinFondo.png" alt="Logo Level-Up" className="sidebar-logo" />
                </div>
                
                <nav className="sidebar-nav">
                    <ul>
                        <li>
                            <button 
                                className={activeTab === 'dashboard' ? 'active' : ''} 
                                onClick={() => setActiveTab('dashboard')}
                            >
                                <i className="fa-solid fa-chart-line"></i> Resumen
                            </button>
                        </li>
                        <li>
                            <button 
                                className={activeTab === 'productos' ? 'active' : ''} 
                                onClick={() => setActiveTab('productos')}
                            >
                                <i className="fa-solid fa-box-open"></i> Productos
                            </button>
                        </li>
                        <li>
                            <button 
                                className={activeTab === 'usuarios' ? 'active' : ''} 
                                onClick={() => setActiveTab('usuarios')}
                            >
                                <i className="fa-solid fa-users"></i> Usuarios
                            </button>
                        </li>
                        <li>
                            <button 
                                className={activeTab === 'pedidos' ? 'active' : ''} 
                                onClick={() => setActiveTab('pedidos')}
                            >
                                <i className="fa-solid fa-truck-fast"></i> Pedidos
                            </button>
                        </li>
                    </ul>
                </nav>

                <div className="sidebar-footer">
                    <Link to="/"><i className="fa-solid fa-right-from-bracket"></i> Salir / Ir a Tienda</Link>
                </div>
            </aside>

            <main className="admin-content">
                
                <header className="admin-header">
                    <h2>Panel de Control</h2>
                    <div className="admin-user-profile">
                        <span>Administrador</span>
                        <div className="avatar-admin"><i className="fa-solid fa-user-tie"></i></div>
                    </div>
                </header>

                {activeTab === 'dashboard' && (
                    <section className="admin-section">
                        <div className="kpi-grid">
                            <div className="kpi-card">
                                <h3>Usuarios</h3>
                                <p className="numero">1,250</p>
                                <i className="fa-solid fa-users icon-kpi"></i>
                            </div>
                            <div className="kpi-card">
                                <h3>Ventas Mes</h3>
                                <p className="numero">$4.5M</p>
                                <i className="fa-solid fa-money-bill-wave icon-kpi"></i>
                            </div>
                            <div className="kpi-card">
                                <h3>Pedidos Pendientes</h3>
                                <p className="numero">12</p>
                                <i className="fa-solid fa-box icon-kpi"></i>
                            </div>
                        </div>
                    </section>
                )}

                {activeTab === 'productos' && (
                    <section className="admin-section">
                        <div className="section-header-flex">
                            <h3>Inventario de Productos</h3>
                        </div>

                        <div className="add-product-form">
                            <h4><i className="fa-solid fa-plus-circle"></i> Nuevo Producto</h4>
                            <form onSubmit={handleAgregarProducto}>
                                <div className="form-row">
                                    <input 
                                        type="text" name="nombre" placeholder="Nombre del Producto" required 
                                        value={nuevoProducto.nombre} onChange={handleInputChange}
                                    />
                                    <input 
                                        type="number" name="precio" placeholder="Precio ($)" required 
                                        value={nuevoProducto.precio} onChange={handleInputChange}
                                    />
                                </div>
                                <div className="form-row">
                                    <select name="categoria" required value={nuevoProducto.categoria} onChange={handleInputChange}>
                                        <option value="">Categoría...</option>
                                        <option value="Notebooks">Notebooks</option>
                                        <option value="Periféricos">Periféricos</option>
                                        <option value="Componentes">Componentes</option>
                                    </select>
                                    <input 
                                        type="text" name="img" placeholder="URL de la imagen (https://...)" 
                                        value={nuevoProducto.img} onChange={handleInputChange}
                                    />
                                </div>
                                <button type="submit" className="btn-admin">Guardar Producto</button>
                            </form>
                        </div>

                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Producto</th>
                                    <th>Categoría</th>
                                    <th>Precio</th>
                                    <th>Acción</th>
                                </tr>
                            </thead>
                            <tbody>
                                {productos.map((prod) => (
                                    <tr key={prod.id}>
                                        <td>{prod.id}</td>
                                        <td>{prod.nombre}</td>
                                        <td>{prod.cat}</td>
                                        <td>${prod.precio}</td>
                                        <td>
                                            <button className="btn-delete" onClick={() => eliminarProducto(prod.id)}>
                                                <i className="fa-solid fa-trash"></i>
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </section>
                )}

                {activeTab === 'usuarios' && (
                    <section className="admin-section">
                        <h3>Usuarios Registrados</h3>
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Nombre</th>
                                    <th>Email</th>
                                    <th>Estado</th>
                                </tr>
                            </thead>
                            <tbody>
                                {usuarios.map((user) => (
                                    <tr key={user.id}>
                                        <td>{user.id}</td>
                                        <td>{user.nombre}</td>
                                        <td>{user.email}</td>
                                        <td><span className="tag-status">{user.estado}</span></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </section>
                )}

                {activeTab === 'pedidos' && (
                    <section className="admin-section">
                        <h3>Pedidos Recientes</h3>
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th># Orden</th>
                                    <th>Cliente</th>
                                    <th>Fecha</th>
                                    <th>Total</th>
                                    <th>Estado</th>
                                </tr>
                            </thead>
                            <tbody>
                                {pedidos.map((pedido) => (
                                    <tr key={pedido.id}>
                                        <td><b>{pedido.id}</b></td>
                                        <td>{pedido.cliente}</td>
                                        <td>{pedido.fecha}</td>
                                        <td>{pedido.total}</td>
                                        <td>
                                            <span style={{ color: getColorEstado(pedido.estado), fontWeight: 'bold' }}>
                                                {pedido.estado}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </section>
                )}

            </main>
        </div>
    );
};

export default AdminPanel;