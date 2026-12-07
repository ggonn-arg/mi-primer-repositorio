
import { Link } from 'react-router-dom';
import useGlobal from '../services/useGlobal.jsx';

export default function Home() {
    const { username, role } = useGlobal();

    return (
        <div className="home-page">

            <div className="welcome-banner">
                <h1>¡Bienvenido, {username}! ☕</h1>
                <p>Sistema de gestión de cafetería</p>
            </div>

            <h2 className="home-subtitle">
                Accesos rápidos
            </h2>

            <div className="dashboard-grid">

                {role === 'admin' && (
                    <>
                        <Link to="/users" className="dashboard-card">
                            <span className="dashboard-icon">👥</span>
                            <h2>Usuarios</h2>
                            <p>Administrá los usuarios de la cafetería.</p>
                        </Link>

                        <Link to="/products" className="dashboard-card">
                            <span className="dashboard-icon">☕</span>
                            <h2>Productos</h2>
                            <p>Gestioná los productos y sus precios.</p>
                        </Link>
                    </>
                )}

                {role === 'empleado' && (
                    <>
                        <Link to="/products" className="dashboard-card">
                            <span className="dashboard-icon">☕</span>
                            <h2>Productos</h2>
                            <p>Consultá los productos disponibles.</p>
                        </Link>

                        <Link to="/orders" className="dashboard-card">
                            <span className="dashboard-icon">📋</span>
                            <h2>Pedidos</h2>
                            <p>Administrá los pedidos activos.</p>
                        </Link>

                        <Link to="/orders/new" className="dashboard-card">
                            <span className="dashboard-icon">📝</span>
                            <h2>Nuevo pedido</h2>
                            <p>Registrá un pedido para una mesa.</p>
                        </Link>

                        <Link to="/tables" className="dashboard-card">
                            <span className="dashboard-icon">🪑</span>
                            <h2>Mesas</h2>
                            <p>Consultá los consumos y registrá cobros.</p>
                        </Link>
                    </>
                )}

                {role === 'cliente' && (
                    <>
                        <Link to="/products" className="dashboard-card">
                            <span className="dashboard-icon">☕</span>
                            <h2>Nuestra carta</h2>
                            <p>Descubrí los productos de la cafetería.</p>
                        </Link>

                        <Link to="/cart" className="dashboard-card">
                            <span className="dashboard-icon">🛒</span>
                            <h2>Mi carrito</h2>
                            <p>Elegí tus productos y realizá un pedido.</p>
                        </Link>
                    </>
                )}

            </div>

            <div className="home-footer">
                <p>Sistema de Gestión de Cafetería — 2026</p>
            </div>

        </div>
    );
}
