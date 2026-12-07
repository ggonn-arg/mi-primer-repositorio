
import { useState } from 'react';
import { toast } from 'react-toastify';
import Swal from 'sweetalert2';
import useOrder from '../services/useOrder.jsx';

export default function Tables() {
    const { getOrdersByMesa, updateOrderStatus } = useOrder();

    const [numeroMesa, setNumeroMesa] = useState('');
    const [mesa, setMesa] = useState(null);
    const [loading, setLoading] = useState(false);
    const [paying, setPaying] = useState(false);

    function formatPrice(price) {
        return price.toLocaleString('es-AR', {
            style: 'currency',
            currency: 'ARS'
        });
    }

    async function handleSearch(event) {
        event.preventDefault();

        setLoading(true);
        setMesa(null);

        try {
            const data = await getOrdersByMesa(numeroMesa);
            setMesa(data);

        } catch (error) {
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    }

    async function handlePayment() {
        const result = await Swal.fire({
            title: `¿Cobrar mesa ${mesa.numeroMesa}?`,
            text: `Total a cobrar: ${formatPrice(mesa.totalACobrar)}`,
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: '#166534',
            cancelButtonColor: '#795548',
            confirmButtonText: 'Confirmar cobro',
            cancelButtonText: 'Cancelar'
        });

        if (!result.isConfirmed) {
            return;
        }

        setPaying(true);

        try {
            for (const order of mesa.pedidos) {
                await updateOrderStatus(order._id, 'pagado');
            }

            toast.success('Mesa cobrada correctamente');

        } catch (error) {
            toast.error(
                'No se pudo completar el cobro: ' + error.message
            );
        } finally {
            try {
                const data = await getOrdersByMesa(mesa.numeroMesa);
                setMesa(data);
            } catch (error) {
                setMesa(null);
                toast.error('Volvé a consultar la mesa');
            }

            setPaying(false);
        }
    }

    return (
        <div className="tables-page">

            <div className="page-header">
                <div>
                    <h1>Gestión de mesas</h1>
                    <p>Consultá los pedidos y el total a cobrar.</p>
                </div>
            </div>

            <form className="user-form" onSubmit={handleSearch}>

                <label>Número de mesa</label>

                <input
                    type="number"
                    min="1"
                    step="1"
                    value={numeroMesa}
                    onChange={(e) => setNumeroMesa(e.target.value)}
                    placeholder="Ingresá el número de mesa"
                    disabled={paying}
                    required
                />

                <button
                    type="submit"
                    className="btn-primary"
                    disabled={loading || paying}
                >
                    {loading ? 'Buscando...' : 'Consultar mesa'}
                </button>

            </form>

            {mesa && (
                <div className="mesa-result">

                    <h2>Mesa {mesa.numeroMesa}</h2>

                    {mesa.pedidos.length === 0 ? (
                        <p>Esta mesa no tiene pedidos pendientes de pago.</p>
                    ) : (
                        <>
                            <div className="table-container">

                                <table className="data-table">

                                    <thead>
                                        <tr>
                                            <th>Cliente</th>
                                            <th>Productos</th>
                                            <th>Estado</th>
                                            <th>Importe</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {mesa.pedidos.map((order) => (
                                            <tr key={order._id}>

                                                <td>
                                                    {order.clienteNombre}
                                                </td>

                                                <td>
                                                    {order.items.map((item, index) => (
                                                        <div key={index}>
                                                            {item.cantidad} x {item.nombre}
                                                        </div>
                                                    ))}
                                                </td>

                                                <td>
                                                    <span className={`order-status ${order.estado}`}>
                                                        {order.estado.replaceAll('_', ' ')}
                                                    </span>
                                                </td>

                                                <td>
                                                    {formatPrice(order.total)}
                                                </td>

                                            </tr>
                                        ))}
                                    </tbody>

                                </table>
                            </div>

                            <div className="mesa-total">
                                <h2>Total a cobrar</h2>

                                <h1>
                                    {formatPrice(mesa.totalACobrar)}
                                </h1>
                            </div>

                            <div className="payment-actions">
                                <button
                                    className="btn-payment"
                                    onClick={handlePayment}
                                    disabled={paying || loading}
                                >
                                    {paying
                                        ? 'Procesando...'
                                        : '💵 Cobrar mesa'}
                                </button>
                            </div>
                        </>
                    )}

                </div>
            )}

        </div>
    );
}
