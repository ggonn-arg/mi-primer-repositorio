
import useApi from './useApi.jsx';

export default function useOrder() {
    const {
        getJson,
        postJson,
        patchJson,
        deleteJson
    } = useApi();

    async function getOrders() {
        return await getJson('/orders');
    }

    async function createOrder(order) {
        return await postJson('/orders', order);
    }

    async function getOrdersByMesa(numeroMesa) {
        return await getJson(`/orders/mesa/${numeroMesa}`);
    }

    async function updateOrderStatus(id, estado) {
        return await patchJson(`/orders/${id}/status`, {
            estado
        });
    }

    async function deleteOrder(id) {
        return await deleteJson(`/orders/${id}`);
    }

    return {
        getOrders,
        createOrder,
        getOrdersByMesa,
        updateOrderStatus,
        deleteOrder
    };
}
