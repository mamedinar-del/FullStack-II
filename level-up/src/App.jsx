import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Layout/Header';
import Navbar from './components/Layout/Navbar';
import Footer from './components/Layout/Footer';

import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminPanel from './pages/AdminPanel';
import Blog from './pages/Blog';
import Envios from './pages/Envios';
import ServicioTecnico from './pages/ServicioTecnico';
import SobreNosotros from './pages/SobreNosotros';

const Layout = ({ children }) => {
    const location = useLocation();
    const isHidden = location.pathname === '/admin';
    return (
        <>
            {!isHidden && <Header />}
            {!isHidden && <Navbar />}
            {children}
            {!isHidden && <Footer />}
        </>
    );
};

function App() {
  return (
    <BrowserRouter>
        <Layout>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/admin" element={<AdminPanel />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/envios" element={<Envios />} />
                <Route path="/servicio-tecnico" element={<ServicioTecnico />} />
                <Route path="/sobre-nosotros" element={<SobreNosotros />} />
            </Routes>
        </Layout>
    </BrowserRouter>
  );
}

export default App;