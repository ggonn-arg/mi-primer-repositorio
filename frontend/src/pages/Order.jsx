
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import useOrder from '../services/useOrder.jsx';
import useProduct from '../services/useProduct.jsx';
import useGlobal from '../services/useGlobal.jsx';

export default function Order() {
    const { createOrder } = useOrder();
    const { getProducts } = useProduct();
    const { role, username } = useGlobal();

    const navigate = useNavigate();
    const isClient = role === 'cliente';

    const [products, setProducts] = useState([]);
    const [items, setItems] = useState([]);
    const [numeroMesa, setNumeroMesa] = useState('');
    const [clienteNombre, setClienteNombre] = useState(
        isClient ? username : ''
    );
    const [productoId, setProductoId] = useState('');
    const [cantidad, setCantidad] = useState(1);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        loadProducts();
    }, []);

    async function loadProducts() {
        try {
            const data = await getProducts();

            setProducts(
                data.filter((p) => p.disponible)
            );

        } catch (error) {
            toast.error(error.message);
        }
    }

    function addProduct() {
        const product = products.find(
            (p) => p._id === productoId
        );

        const units = Number(cantidad);

        if (!product || !Number.isInteger(units) || units < 1) {
            toast.warning('Seleccioná un producto y una cantidad válida');
            return;
        }

        const existing = items.find(
            (item) => item.productoId === productoId
        );

        if (existing) {
            setItems(items.map((item) =>
                item.productoId === productoId
                    ? {
                        ...item,
                        cantidad: item.cantidad + units
                    }
                    : item
            ));
        } else {
            setItems([
                ...items,
                {
                    productoId: product._id,
                    nombre: product.nombre,
                    precio: product.precio,
                    cantidad: units
                }
            ]);
        }

        setProductoId('');
        setCantidad(1);
    }

    function removeProduct(id) {
        setItems(items.filter(
            (item) => item.productoId !== id
        ));
    }

    const total = items.reduce(
        (sum, item) => sum + item.precio * item.cantidad,
        0
    );

    async function handleSubmit(event) {
        event.preventDefault();

        if (items.length === 0) {
            toast.warning('Agregá al menos un producto');
            return;
        }

        setLoading(true);

        try {
            await createOrder({
                numeroMesa: Number(numeroMesa),
                clienteNombre,
                items: items.map((item) => ({
                    productoId: item.productoId,
                    cantidad: item.cantidad
                }))
            });

            toast.success('Pedido creado correctamente');

            navigate(isClient ? '/products' : '/orders');

        } catch (error) {
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="order-page">

            <div className="page-header">
                <div>
                    <h1>
                        {isClient ? 'Mi carrito' : 'Nuevo pedido'}
                    </h1>

                    <p>
                        {isClient
                            ? 'Elegí tus productos favoritos.'
                            : 'Registrá un pedido de la cafetería.'}
                    </p>
                </div>
            </div>

            <form className="user-form" onSubmit={handleSubmit}>

                <label>Número de mesa</label>
                <input
                    type="number"
                    min="1"
                    step="1"
                    value={numeroMesa}
                    onChange={(e) => setNumeroMesa(e.target.value)}
                    required
                />

                <label>Nombre del cliente</label>
                <input
                    type="text"
                    value={clienteNombre}
                    onChange={(e) => setClienteNombre(e.target.value)}
                    placeholder="Nombre del cliente"
                    required
                />

                <label>Producto</label>
                <select
                    value={productoId}
                    onChange={(e) => setProductoId(e.target.value)}
                >
                    <option value="">
                        Seleccioná un producto
                    </option>

                    {products.map((product) => (
                        <option
                            key={product._id}
                            value={product._id}
                        >
                            {product.nombre} - ${product.precio}
                        </option>
                    ))}
                </select>

                <label>Cantidad</label>
                <input
                    type="number"
                    min="1"
                    step="1"
                    value={cantidad}
                    onChange={(e) => setCantidad(e.target.value)}
                />

                <button
                    type="button"
                    className="btn-secondary"
                    onClick={addProduct}
                >
                    + Agregar producto
                </button>

                <h2>Detalle del pedido</h2>

                {items.length === 0 && (
                    <p>No agregaste productos todavía.</p>
                )}

                {items.map((item) => (
                    <div
                        className="order-item"
                        key={item.productoId}
                    >
                        <div>
                            <strong>{item.nombre}</strong>

                            <p>
                                {item.cantidad} x ${item.precio}
                            </p>
                        </div>

                        <strong>
                            ${item.precio * item.cantidad}
                        </strong>

                        <button
                            type="button"
                            className="btn-delete"
                            onClick={() => removeProduct(item.productoId)}
                        >
                            Quitar
                        </button>
                    </div>
                ))}

                <h2 className="order-total">
                    Total: {total.toLocaleString('es-AR', {
                        style: 'currency',
                        currency: 'ARS'
                    })}
                </h2>

                <div className="form-actions">
                    <button
                        type="button"
                        className="btn-secondary"
                        onClick={() =>
                            navigate(isClient ? '/products' : '/orders')
                        }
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
                            : 'Confirmar pedido'}
                    </button>
                </div>

            </form>

        </div>
    );
}
