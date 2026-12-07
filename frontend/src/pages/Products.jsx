
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import Swal from 'sweetalert2';
import useProduct from '../services/useProduct.jsx';
import useGlobal from '../services/useGlobal.jsx';

export default function Products() {
    const { getProducts, deleteProduct } = useProduct();
    const { role } = useGlobal();

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    async function loadProducts() {
        setLoading(true);

        try {
            const data = await getProducts();
            setProducts(data);
        } catch (error) {
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    }

    async function handleDelete(product) {
        const result = await Swal.fire({
            title: '¿Eliminar producto?',
            text: `¿Estás seguro de eliminar ${product.nombre}?`,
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
            await deleteProduct(product._id);
            toast.success('Producto eliminado correctamente');
            await loadProducts();
        } catch (error) {
            toast.error(error.message);
        }
    }

    useEffect(() => {
        loadProducts();
    }, []);

    return (
        <div className="products-page">

            <div className="page-header">
                <div>
                    <h1>Productos de la cafetería</h1>
                    <p>Consultá nuestra carta de productos.</p>
                </div>

                {role === 'admin' && (
                    <Link to="/products/new" className="btn-primary">
                        + Nuevo producto
                    </Link>
                )}
            </div>

            {loading ? (
                <p>Cargando productos...</p>
            ) : (
                <div className="table-container">
                    <table className="data-table">

                        <thead>
                            <tr>
                                <th>Nombre</th>
                                <th>Descripción</th>
                                <th>Categoría</th>
                                <th>Precio</th>
                                <th>Estado</th>

                                {role === 'admin' && (
                                    <th>Acciones</th>
                                )}
                            </tr>
                        </thead>

                        <tbody>
                            {products.map((product) => (
                                <tr key={product._id}>

                                    <td>{product.nombre}</td>
                                    <td>{product.descripcion || '-'}</td>

                                    <td>
                                        <span className={`category-badge ${product.categoria}`}>
                                            {product.categoria}
                                        </span>
                                    </td>

                                    <td>
                                        {product.precio.toLocaleString('es-AR', {
                                            style: 'currency',
                                            currency: 'ARS'
                                        })}
                                    </td>

                                    <td>
                                        <span className={
                                            product.disponible
                                                ? 'status-available'
                                                : 'status-unavailable'
                                        }>
                                            {product.disponible
                                                ? 'Disponible'
                                                : 'No disponible'}
                                        </span>
                                    </td>

                                    {role === 'admin' && (
                                        <td>
                                            <div className="table-actions">

                                                <Link
                                                    to={`/products/edit/${product._id}`}
                                                    className="btn-edit"
                                                >
                                                    ✏️ Editar
                                                </Link>

                                                <button
                                                    type="button"
                                                    className="btn-delete"
                                                    onClick={() => handleDelete(product)}
                                                >
                                                    🗑️ Eliminar
                                                </button>

                                            </div>
                                        </td>
                                    )}

                                </tr>
                            ))}

                            {products.length === 0 && (
                                <tr>
                                    <td colSpan={role === 'admin' ? 6 : 5}>
                                        No hay productos registrados.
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
