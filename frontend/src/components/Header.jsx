
import useGlobal from '../services/useGlobal.jsx';

export default function Header() {
    const { username, role } = useGlobal();

    return (
        <header className="header">
            <div className="header-logo">
                <h2>☕ Cafetería</h2>
            </div>

            <div className="header-user">
                <span>👤 {username}</span>
                <span className="header-role">{role}</span>
            </div>
        </header>
    );
}
