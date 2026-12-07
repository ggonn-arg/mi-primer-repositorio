
import { NavLink, useNavigate } from 'react-router-dom';
import useGlobal from '../services/useGlobal.jsx';
import useLogin from '../services/useLogin.jsx';

export default function Menu() {
    const { role, setUsername, setRole } = useGlobal();
    const { logout } = useLogin();
    const navigate = useNavigate();

    function handleLogout() {
        logout();
        setUsername(null);
        setRole(null);
        navigate('/login');
    }

    return (
        <aside className="sidebar">
            <h3>Menú principal</h3>

            <nav className="menu">

                <NavLink to="/" end>
                    🏠 Inicio
                </NavLink>

                {role === 'admin' && (
                    <>
                        <NavLink to="/users">
                            👥 Usuarios
                        </NavLink>

                        <NavLink to="/products">
                            ☕ Productos
                        </NavLink>
                    </>
                )}

                {role === 'empleado' && (
                    <>
                        <NavLink to="/products">
                            ☕ Productos
                        </NavLink>

                        <NavLink to="/orders">
                            📋 Pedidos
                        </NavLink>

                        <NavLink to="/tables">
                            🪑 Mesas
                        </NavLink>
                    </>
                )}

                {role === 'cliente' && (
                    <>
                        <NavLink to="/products">
                            ☕ Carta
                        </NavLink>

                        <NavLink to="/cart">
                            🛒 Carrito
                        </NavLink>
                    </>
                )}

            </nav>

            <button
                className="logout-button"
                onClick={handleLogout}
            >
                🚪 Cerrar sesión
            </button>
        </aside>
    );
}
