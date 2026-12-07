
import { useEffect, useState } from 'react';

import {
    View,
    Text,
    TouchableOpacity,
    ScrollView,
    StyleSheet,
    ActivityIndicator,
    Alert
} from 'react-native';

import { request } from '../services/api';

const estados = [
    { value: 'pendiente', label: 'Pendiente' },
    { value: 'en_preparacion', label: 'En preparación' },
    { value: 'listo', label: 'Listo' },
    { value: 'entregado', label: 'Entregado' },
    { value: 'pagado', label: 'Pagado' }
];

export default function OrdersScreen({
    session,
    onCreate
}) {

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [processing, setProcessing] = useState(false);

    useEffect(() => {
        loadOrders();
    }, []);

    async function loadOrders() {

        setLoading(true);

        try {

            const data = await request(
                '/orders',
                'GET',
                null,
                session.authorizationToken
            );

            setOrders(data);

        } catch (error) {

            Alert.alert('Error', error.message);

        } finally {

            setLoading(false);

        }
    }

    async function updateStatus(order, estado) {

        setProcessing(true);

        try {

            await request(
                `/orders/${order._id}/status`,
                'PATCH',
                { estado },
                session.authorizationToken
            );

            await loadOrders();

            Alert.alert(
                'Éxito',
                'Estado actualizado correctamente'
            );

        } catch (error) {

            Alert.alert('Error', error.message);

        } finally {

            setProcessing(false);

        }
    }

    function handleStatus(order, estado) {

        if (estado === 'pagado') {

            Alert.alert(
                'Confirmar pago',
                '¿Querés marcar este pedido como pagado?',
                [
                    {
                        text: 'Cancelar',
                        style: 'cancel'
                    },
                    {
                        text: 'Confirmar',
                        onPress: () =>
                            updateStatus(order, estado)
                    }
                ]
            );

        } else {

            updateStatus(order, estado);

        }
    }

    function handleCancel(order) {

        Alert.alert(
            'Cancelar pedido',
            `¿Querés cancelar el pedido de la mesa ${order.numeroMesa}?`,
            [
                {
                    text: 'Volver',
                    style: 'cancel'
                },
                {
                    text: 'Cancelar pedido',
                    style: 'destructive',
                    onPress: async () => {

                        setProcessing(true);

                        try {

                            await request(
                                `/orders/${order._id}`,
                                'DELETE',
                                null,
                                session.authorizationToken
                            );

                            await loadOrders();

                            Alert.alert(
                                'Éxito',
                                'Pedido cancelado correctamente'
                            );

                        } catch (error) {

                            Alert.alert(
                                'Error',
                                error.message
                            );

                        } finally {

                            setProcessing(false);

                        }
                    }
                }
            ]
        );
    }

    function formatPrice(price) {

        return price.toLocaleString('es-AR', {
            style: 'currency',
            currency: 'ARS'
        });
    }

    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.content}
        >

            <Text style={styles.title}>
                Gestión de pedidos
            </Text>

            <Text style={styles.subtitle}>
                Administrá los pedidos de la cafetería.
            </Text>

            <TouchableOpacity
                style={styles.primaryButton}
                onPress={onCreate}
                disabled={processing}
            >

                <Text style={styles.buttonText}>
                    + Nuevo pedido
                </Text>

            </TouchableOpacity>

            <TouchableOpacity
                style={styles.refreshButton}
                onPress={loadOrders}
                disabled={loading || processing}
            >

                <Text style={styles.buttonText}>
                    Actualizar pedidos
                </Text>

            </TouchableOpacity>

            {loading ? (

                <ActivityIndicator
                    size="large"
                    color="#795548"
                />

            ) : orders.length === 0 ? (

                <Text style={styles.empty}>
                    No hay pedidos activos.
                </Text>

            ) : (

                orders.map((order) => (

                    <View
                        key={order._id}
                        style={styles.card}
                    >

                        <View style={styles.cardHeader}>

                            <Text style={styles.tableTitle}>
                                🪑 Mesa {order.numeroMesa}
                            </Text>

                            <Text style={styles.status}>
                                {estados.find(
                                    (e) => e.value === order.estado
                                )?.label || order.estado}
                            </Text>

                        </View>

                        <Text style={styles.detail}>
                            Cliente: {order.clienteNombre}
                        </Text>

                        <Text style={styles.detail}>
                            Atendido por: {order.atendidoPor}
                        </Text>

                        <Text style={styles.detail}>
                            {new Date(order.fecha).toLocaleString('es-AR')}
                        </Text>

                        <View style={styles.separator} />

                        {order.items.map((item, index) => (

                            <Text
                                key={index}
                                style={styles.item}
                            >
                                {item.cantidad} x {item.nombre}
                            </Text>

                        ))}

                        <Text style={styles.total}>
                            Total: {formatPrice(order.total)}
                        </Text>

                        <View style={styles.separator} />

                        <Text style={styles.label}>
                            Cambiar estado
                        </Text>

                        <View style={styles.statusOptions}>

                            {estados.map((estado) => (

                                <TouchableOpacity
                                    key={estado.value}
                                    disabled={
                                        processing ||
                                        order.estado === estado.value
                                    }
                                    style={[
                                        styles.statusButton,
                                        order.estado === estado.value &&
                                            styles.statusSelected
                                    ]}
                                    onPress={() =>
                                        handleStatus(
                                            order,
                                            estado.value
                                        )
                                    }
                                >

                                    <Text style={[
                                        styles.statusText,
                                        order.estado === estado.value &&
                                            styles.statusTextSelected
                                    ]}>
                                        {estado.label}
                                    </Text>

                                </TouchableOpacity>

                            ))}

                        </View>

                        <TouchableOpacity
                            style={styles.deleteButton}
                            disabled={processing}
                            onPress={() =>
                                handleCancel(order)
                            }
                        >

                            <Text style={styles.buttonText}>
                                Cancelar pedido
                            </Text>

                        </TouchableOpacity>

                    </View>

                ))

            )}

        </ScrollView>
    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: '#f5efe6'
    },

    content: {
        padding: 20,
        paddingBottom: 40
    },

    title: {
        color: '#3e2723',
        fontSize: 25,
        fontWeight: 'bold',
        marginBottom: 8
    },

    subtitle: {
        color: '#795548',
        fontSize: 14,
        marginBottom: 20
    },

    primaryButton: {
        backgroundColor: '#3e2723',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
        marginBottom: 12
    },

    refreshButton: {
        backgroundColor: '#795548',
        padding: 14,
        borderRadius: 8,
        alignItems: 'center',
        marginBottom: 20
    },

    buttonText: {
        color: '#ffffff',
        fontSize: 15,
        fontWeight: 'bold'
    },

    card: {
        backgroundColor: '#ffffff',
        borderRadius: 12,
        padding: 18,
        marginBottom: 15,
        elevation: 2
    },

    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15
    },

    tableTitle: {
        color: '#3e2723',
        fontSize: 21,
        fontWeight: 'bold'
    },

    status: {
        backgroundColor: '#eee4d9',
        color: '#795548',
        fontSize: 12,
        fontWeight: 'bold',
        padding: 7,
        borderRadius: 6
    },

    detail: {
        color: '#795548',
        fontSize: 14,
        marginBottom: 7
    },

    separator: {
        height: 1,
        backgroundColor: '#eee4d9',
        marginVertical: 15
    },

    item: {
        fontSize: 16,
        color: '#3e2723',
        marginBottom: 8
    },

    total: {
        color: '#3e2723',
        fontSize: 21,
        fontWeight: 'bold',
        marginTop: 10
    },

    label: {
        color: '#3e2723',
        fontSize: 15,
        fontWeight: 'bold',
        marginBottom: 12
    },

    statusOptions: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        marginBottom: 18
    },

    statusButton: {
        borderWidth: 1,
        borderColor: '#d7b899',
        borderRadius: 8,
        padding: 10
    },

    statusSelected: {
        backgroundColor: '#795548',
        borderColor: '#795548'
    },

    statusText: {
        color: '#795548',
        fontSize: 12
    },

    statusTextSelected: {
        color: '#ffffff',
        fontWeight: 'bold'
    },

    deleteButton: {
        backgroundColor: '#b91c1c',
        padding: 14,
        borderRadius: 8,
        alignItems: 'center'
    },

    empty: {
        color: '#795548',
        textAlign: 'center',
        marginTop: 25
    }

});
