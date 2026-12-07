
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import useProduct from '../services/useProduct.jsx';

export default function Product() {
    const {
        getProducts,
        createProduct,
        updateProduct
    } = useProduct();

    const navigate = useNavigate();
    const { id } = useParams();

    const isEditing = Boolean(id);

    const [product, setProduct] = useState({
        nombre: '',
        descripcion: '',
        precio: '',
        categoria: 'bebida',
        disponible: true
    });

    const [loading, setLoading] = useState(false);
    const [loadingProduct, setLoadingProduct] = useState(isEditing);

    useEffect(() => {
        if (isEditing) {
            loadProduct();
        }
    }, [id]);

    async function loadProduct() {
        setLoadingProduct(true);

        try {
            const products = await getProducts();

            const foundProduct = products.find(
                (p) => p._id === id
            );

            if (!foundProduct) {
                throw new Error('Producto no encontrado');
            }

            setProduct({
                nombre: foundProduct.nombre,
                descripcion: foundProduct.descripcion || '',
                precio: foundProduct.precio,
                categoria: foundProduct.categoria,
                disponible: foundProduct.disponible
            });

        } catch (error) {
            toast.error(error.message);
            navigate('/products');
        } finally {
            setLoadingProduct(false);
        }
    }

    function handleChange(event) {
        const { name, value, type, checked } = event.target;

        setProduct({
            ...product,
            [name]: type === 'checkbox' ? checked : value
        });
    }

    async function handleSubmit(event) {
        event.preventDefault();
        setLoading(true);

        try {
            const data = {
                ...product,
                precio: Number(product.precio)
            };

            if (isEditing) {
                await updateProduct(id, data);
                toast.success('Producto actualizado correctamente');
            } else {
                await createProduct(data);
                toast.success('Producto creado correctamente');
            }

            navigate('/products');

        } catch (error) {
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    }

    if (loadingProduct) {
        return <p>Cargando producto...</p>;
    }

    return (
        <div className="product-page">

            <div className="page-header">
                <div>
                    <h1>
                        {isEditing
                            ? 'Editar producto'
                            : 'Nuevo producto'}
                    </h1>

                    <p>
                        {isEditing
                            ? 'Modificá los datos del producto.'
                            : 'Agregá un producto a la carta de la cafetería.'}
                    </p>
                </div>
            </div>

            <form className="user-form" onSubmit={handleSubmit}>

                <label>Nombre del producto</label>
                <input
                    type="text"
                    name="nombre"
                    value={product.nombre}
                    onChange={handleChange}
                    required
                />

                <label>Descripción</label>
                <input
                    type="text"
                    name="descripcion"
                    value={product.descripcion}
                    onChange={handleChange}
                />

                <label>Precio</label>
                <input
                    type="number"
                    name="precio"
                    value={product.precio}
                    onChange={handleChange}
                    min="0.01"
                    step="0.01"
                    required
                />

                <label>Categoría</label>
                <select
                    name="categoria"
                    value={product.categoria}
                    onChange={handleChange}
                >
                    <option value="bebida">Bebida</option>
                    <option value="comida">Comida</option>
                    <option value="postre">Postre</option>
                </select>

                <label className="checkbox-field">
                    <input
                        type="checkbox"
                        name="disponible"
                        checked={product.disponible}
                        onChange={handleChange}
                    />
                    Producto disponible
                </label>

                <div className="form-actions">

                    <button
                        type="button"
                        className="btn-secondary"
                        onClick={() => navigate('/products')}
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
                                : 'Guardar producto'}
                    </button>

                </div>

            </form>

        </div>
    );
}
