
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import Swal from 'sweetalert2';
import useOrder from '../services/useOrder.jsx';

export default function Orders() {
    const { getOrders, updateOrderStatus, deleteOrder } = useOrder();

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    async function loadOrders() {
        setLoading(true);

        try {
            const data = await getOrders();
            setOrders(data);
        } catch (error) {
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    }

async function handleCancelOrder(order) {
    const result = await Swal.fire({
        title: '¿Cancelar pedido?',
        text: `Se cancelará el pedido de la mesa ${order.numeroMesa}.`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#b91c1c',
        cancelButtonColor: '#795548',
        confirmButtonText: 'Sí, cancelar pedido',
        cancelButtonText: 'Volver'
    });

    if (!result.isConfirmed) {
        return;
    }

    try {
        await deleteOrder(order._id);

        toast.success('Pedido cancelado correctamente');

        await loadOrders();

    } catch (error) {
        toast.error(error.message);
    }
}


    async function handleStatusChange(order, estado) {
        if (estado === 'pagado') {
            const result = await Swal.fire({
                title: '¿Confirmar pago?',
                text: 'El pedido dejará de aparecer entre los pedidos activos.',
                icon: 'question',
                showCancelButton: true,
                confirmButtonColor: '#3e2723',
                confirmButtonText: 'Confirmar pago',
                cancelButtonText: 'Cancelar'
            });

            if (!result.isConfirmed) {
                return;
            }
        }

        try {
            await updateOrderStatus(order._id, estado);

            toast.success('Estado actualizado correctamente');

            await loadOrders();

        } catch (error) {
            toast.error(error.message);
        }
    }

    useEffect(() => {
        loadOrders();
    }, []);

    return (
        <div className="orders-page">

            <div className="page-header">
                <div>
                    <h1>Gestión de pedidos</h1>
                    <p>Administrá los pedidos activos de la cafetería.</p>
                </div>

                <div className="table-actions">
                    <button
                        className="btn-secondary"
                        onClick={loadOrders}
                    >
                        Actualizar pedidos
                    </button>

                    <Link
                        to="/orders/new"
                        className="btn-primary"
                    >
                        + Nuevo pedido
                    </Link>
                </div>
            </div>

            {loading ? (
                <p>Cargando pedidos...</p>
            ) : (
                <div className="table-container">

                    <table className="data-table">

                        <thead>
                            <tr>
                                <th>Mesa</th>
                                <th>Cliente</th>
                                <th>Productos</th>
                                <th>Total</th>
                                <th>Estado</th>
                                <th>Atendido por</th>
                                <th>Fecha</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>

                        <tbody>
                            {orders.map((order) => (
                                <tr key={order._id}>

                                    <td>Mesa {order.numeroMesa}</td>

                                    <td>{order.clienteNombre}</td>

                                    <td>
                                        {order.items.map((item, index) => (
                                            <div key={index}>
                                                {item.cantidad} x {item.nombre}
                                            </div>
                                        ))}
                                    </td>

                                    <td>
                                        {order.total.toLocaleString('es-AR', {
                                            style: 'currency',
                                            currency: 'ARS'
                                        })}
                                    </td>

                                    <td>
                                        <span className={`order-status ${order.estado}`}>
                                            {order.estado.replaceAll('_', ' ')}
                                        </span>
                                    </td>

                                    <td>{order.atendidoPor}</td>

                                    <td>
                                        {new Date(order.fecha).toLocaleString('es-AR')}
                                    </td>

                                    <td>
                                        <select
                                            className="status-select"
                                            value={order.estado}
                                            onChange={(e) =>
                                                handleStatusChange(
                                                    order,
                                                    e.target.value
                                                )
                                            }
                                        >
                                            <option value="pendiente">
                                                Pendiente
                                            </option>

                                            <option value="en_preparacion">
                                                En preparación
                                            </option>

                                            <option value="listo">
                                                Listo
                                            </option>

                                            <option value="entregado">
                                                Entregado
                                            </option>

                                            <option value="pagado">
                                                Pagado
                                            </option>
                                        </select>
                                        <button
                                            type="button"
                                            className="btn-delete"
                                            onClick={() => handleCancelOrder(order)}
>
                                        Cancelar pedido
                                        </button>
                                    </td>

                                </tr>
                            ))}

                            {orders.length === 0 && (
                                <tr>
                                    <td colSpan="8">
                                        No hay pedidos activos.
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
