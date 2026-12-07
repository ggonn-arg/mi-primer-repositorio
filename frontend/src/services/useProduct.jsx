
import useApi from './useApi.jsx';

export default function useProduct() {
    const {
        getJson,
        postJson,
        patchJson,
        deleteJson
    } = useApi();

    async function getProducts() {
        return await getJson('/products');
    }

    async function createProduct(product) {
        return await postJson('/products', product);
    }

    async function updateProduct(id, product) {
        return await patchJson(`/products/${id}`, product);
    }

    async function deleteProduct(id) {
        return await deleteJson(`/products/${id}`);
    }

    return {
        getProducts,
        createProduct,
        updateProduct,
        deleteProduct
    };
}
