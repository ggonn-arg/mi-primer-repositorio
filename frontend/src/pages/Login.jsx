
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import useLogin from '../services/useLogin.jsx';
import useGlobal from '../services/useGlobal.jsx';

export default function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const { login } = useLogin();
    const global = useGlobal();
    const navigate = useNavigate();

    async function handleSubmit(event) {
        event.preventDefault();
        setLoading(true);

        try {
            const session = await login(username, password);

            global.setUsername(session.username);
            global.setRole(session.role);

            toast.success(`Bienvenido, ${session.username}`);

            navigate('/');
        } catch (error) {
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="login-container">
            <div className="login-card">

                <div className="login-logo">☕</div>

                <h1>Cafetería</h1>
                <p>Sistema de gestión</p>

                <form onSubmit={handleSubmit}>

                    <label>Usuario</label>
                    <input
                        type="text"
                        placeholder="Ingresá tu usuario"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />

                    <label>Contraseña</label>
                    <input
                        type="password"
                        placeholder="Ingresá tu contraseña"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <button type="submit" disabled={loading}>
                        {loading ? 'Ingresando...' : 'Iniciar sesión'}
                    </button>

                </form>
            </div>
        </div>
    );
}
