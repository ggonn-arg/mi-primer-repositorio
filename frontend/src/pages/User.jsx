
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import useUser from '../services/useUser.jsx';

export default function User() {
    const { getUsers, createUser, updateUser } = useUser();

    const navigate = useNavigate();
    const { username } = useParams();

    const isEditing = Boolean(username);

    const [user, setUser] = useState({
        username: '',
        displayName: '',
        email: '',
        password: '',
        role: 'cliente'
    });

    const [loading, setLoading] = useState(false);
    const [loadingUser, setLoadingUser] = useState(isEditing);

    useEffect(() => {
        if (isEditing) {
            loadUser();
        }
    }, [username]);

    async function loadUser() {
        setLoadingUser(true);

        try {
            const users = await getUsers();

            const foundUser = users.find(
                (u) => u.username === username
            );

            if (!foundUser) {
                throw new Error('Usuario no encontrado');
            }

            setUser({
                ...foundUser,
                password: ''
            });

        } catch (error) {
            toast.error(error.message);
            navigate('/users');
        } finally {
            setLoadingUser(false);
        }
    }

    function handleChange(event) {
        const { name, value } = event.target;

        setUser({
            ...user,
            [name]: value
        });
    }

    async function handleSubmit(event) {
        event.preventDefault();
        setLoading(true);

        try {
            if (isEditing) {
                const data = {
                    displayName: user.displayName,
                    email: user.email,
                    role: user.role
                };

                if (user.password) {
                    data.password = user.password;
                }

                await updateUser(username, data);

                toast.success('Usuario actualizado correctamente');

            } else {
                await createUser(user);

                toast.success('Usuario creado correctamente');
            }

            navigate('/users');

        } catch (error) {
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    }

    if (loadingUser) {
        return <p>Cargando usuario...</p>;
    }

    return (
        <div className="user-page">

            <div className="page-header">
                <div>
                    <h1>
                        {isEditing ? 'Editar usuario' : 'Nuevo usuario'}
                    </h1>

                    <p>
                        {isEditing
                            ? 'Modificá los datos del usuario.'
                            : 'Registrá un usuario de la cafetería.'}
                    </p>
                </div>
            </div>

            <form className="user-form" onSubmit={handleSubmit}>

                <label>Nombre de usuario</label>
                <input
                    type="text"
                    name="username"
                    value={user.username}
                    onChange={handleChange}
                    disabled={isEditing}
                    required
                />

                <label>Nombre completo</label>
                <input
                    type="text"
                    name="displayName"
                    value={user.displayName}
                    onChange={handleChange}
                    required
                />

                <label>Correo electrónico</label>
                <input
                    type="email"
                    name="email"
                    value={user.email}
                    onChange={handleChange}
                    required
                />

                <label>Contraseña</label>
                <input
                    type="password"
                    name="password"
                    value={user.password}
                    onChange={handleChange}
                    placeholder={
                        isEditing
                            ? 'Dejar vacío para conservar la contraseña'
                            : 'Ingresá una contraseña'
                    }
                    required={!isEditing}
                />

                <label>Rol</label>
                <select
                    name="role"
                    value={user.role}
                    onChange={handleChange}
                >
                    <option value="cliente">Cliente</option>
                    <option value="empleado">Empleado</option>
                    <option value="admin">Administrador</option>
                </select>

                <div className="form-actions">

                    <button
                        type="button"
                        className="btn-secondary"
                        onClick={() => navigate('/users')}
                    >
                        Cancelar
                    </button>

                    <button
                        type="submit"
                        className="btn-primary"
                        disabled={loading}
                    >
                        {loading
                            ? 'Guardando...'
                            : isEditing
                                ? 'Guardar cambios'
                                : 'Guardar usuario'}
                    </button>

                </div>

            </form>

        </div>
    );
}
