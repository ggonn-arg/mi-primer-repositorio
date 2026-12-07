
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import Swal from 'sweetalert2';
import useUser from '../services/useUser.jsx';
import useGlobal from '../services/useGlobal.jsx';

export default function Users() {
    const { getUsers, deleteUser } = useUser();
    const { username } = useGlobal();

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    async function loadUsers() {
        setLoading(true);

        try {
            const data = await getUsers();
            setUsers(data);
        } catch (error) {
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    }

    async function handleDelete(user) {
        const result = await Swal.fire({
            title: '¿Eliminar usuario?',
            text: `¿Estás seguro de eliminar a ${user.username}?`,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#b91c1c',
            cancelButtonColor: '#795548',
            confirmButtonText: 'Sí, eliminar',
            cancelButtonText: 'Cancelar'
        });

        if (!result.isConfirmed) {
            return;
        }

        try {
            await deleteUser(user.username);
            toast.success('Usuario eliminado correctamente');
            await loadUsers();
        } catch (error) {
            toast.error(error.message);
        }
    }

    useEffect(() => {
        loadUsers();
    }, []);

    return (
        <div className="users-page">

            <div className="page-header">
                <div>
                    <h1>Gestión de usuarios</h1>
                    <p>Administrá los usuarios de la cafetería.</p>
                </div>

                <Link to="/users/new" className="btn-primary">
                    + Nuevo usuario
                </Link>
            </div>

            {loading ? (
                <p>Cargando usuarios...</p>
            ) : (
                <div className="table-container">
                    <table className="data-table">

                        <thead>
                            <tr>
                                <th>Usuario</th>
                                <th>Nombre completo</th>
                                <th>Correo electrónico</th>
                                <th>Rol</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>

                        <tbody>
                            {users.map((user) => (
                                <tr key={user.username}>

                                    <td>{user.username}</td>
                                    <td>{user.displayName}</td>
                                    <td>{user.email}</td>

                                    <td>
                                        <span className={`role-badge ${user.role}`}>
                                            {user.role}
                                        </span>
                                    </td>

                                    <td>
                                        <div className="table-actions">

                                            <Link
                                                to={`/users/edit/${encodeURIComponent(user.username)}`}
                                                className="btn-edit"
                                            >
                                                ✏️ Editar
                                            </Link>

                                            {user.username !== username && (
                                                <button
                                                    type="button"
                                                    className="btn-delete"
                                                    onClick={() => handleDelete(user)}
                                                >
                                                    🗑️ Eliminar
                                                </button>
                                            )}

                                        </div>
                                    </td>

                                </tr>
                            ))}

                            {users.length === 0 && (
                                <tr>
                                    <td colSpan="5">
                                        No hay usuarios registrados.
                                    </td>
                                </tr>
                            )}
                        </tbody>

                    </table>
                </div>
            )}

        </div>
    );
}
