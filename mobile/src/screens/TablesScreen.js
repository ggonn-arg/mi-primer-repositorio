
import { useState } from 'react';

import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    ScrollView,
    StyleSheet,
    ActivityIndicator,
    Alert
} from 'react-native';

import { request } from '../services/api';

export default function TablesScreen({ session }) {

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

    async function loadTable() {

        const number = Number(numeroMesa);

        if (!Number.isInteger(number) || number < 1) {

            Alert.alert(
                'Atención',
                'Ingresá un número de mesa válido'
            );

            return;
        }

        setLoading(true);
        setMesa(null);

        try {

            const data = await request(
                `/orders/mesa/${number}`,
                'GET',
                null,
                session.authorizationToken
            );

            setMesa(data);

        } catch (error) {

            Alert.alert('Error', error.message);

        } finally {

            setLoading(false);

        }
    }

    function handlePayment() {

        Alert.alert(
            `¿Cobrar mesa ${mesa.numeroMesa}?`,
            `Total a cobrar: ${formatPrice(mesa.totalACobrar)}`,
            [
                {
                    text: 'Cancelar',
                    style: 'cancel'
                },
                {
                    text: 'Confirmar cobro',
                    onPress: payTable
                }
            ]
        );
    }

    async function payTable() {

        setPaying(true);

        try {

            for (const order of mesa.pedidos) {

                await request(
                    `/orders/${order._id}/status`,
                    'PATCH',
                    { estado: 'pagado' },
                    session.authorizationToken
                );

            }

            Alert.alert(
                'Éxito',
                'Mesa cobrada correctamente'
            );

        } catch (error) {

            Alert.alert(
                'Error',
                'No se pudo completar el cobro: ' +
                    error.message
            );

        } finally {

            try {

                const data = await request(
                    `/orders/mesa/${mesa.numeroMesa}`,
                    'GET',
                    null,
                    session.authorizationToken
                );

                setMesa(data);

            } catch (error) {

                setMesa(null);

                Alert.alert(
                    'Error',
                    'Volvé a consultar la mesa'
                );

            }

            setPaying(false);
        }
    }

    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.content}
            keyboardShouldPersistTaps="handled"
        >

            <Text style={styles.title}>
                Gestión de mesas
            </Text>

            <Text style={styles.subtitle}>
                Consultá los pedidos y el total a cobrar.
            </Text>

            <View style={styles.card}>

                <Text style={styles.label}>
                    Número de mesa
                </Text>

                <TextInput
                    style={styles.input}
                    value={numeroMesa}
                    onChangeText={(value) => {
                        setNumeroMesa(value);
                        setMesa(null);
                    }}
                    keyboardType="number-pad"
                    placeholder="Ingresá el número de mesa"
                    placeholderTextColor="#a1887f"
                    editable={!paying && !loading}
                />

                <TouchableOpacity
                    style={styles.searchButton}
                    onPress={loadTable}
                    disabled={loading || paying}
                >

                    <Text style={styles.buttonText}>
                        {loading
                            ? 'Buscando...'
                            : 'Consultar mesa'}
                    </Text>

                </TouchableOpacity>

            </View>

            {loading && (

                <ActivityIndicator
                    size="large"
                    color="#795548"
                />

            )}

            {mesa && (

                <>

                    <Text style={styles.sectionTitle}>
                        🪑 Mesa {mesa.numeroMesa}
                    </Text>

                    {mesa.pedidos.length === 0 ? (

                        <View style={styles.card}>

                            <Text style={styles.empty}>
                                Esta mesa no tiene pedidos
                                pendientes de pago.
                            </Text>

                        </View>

                    ) : (

                        <>

                            {mesa.pedidos.map((order) => (

                                <View
                                    key={order._id}
                                    style={styles.card}
                                >

                                    <Text style={styles.client}>
                                        {order.clienteNombre}
                                    </Text>

                                    <Text style={styles.status}>
                                        Estado: {
                                            order.estado.replace(
                                                /_/g,
                                                ' '
                                            )
                                        }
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

                                    <Text style={styles.orderTotal}>
                                        Subtotal: {
                                            formatPrice(order.total)
                                        }
                                    </Text>

                                </View>

                            ))}

                            <View style={styles.totalCard}>

                                <Text style={styles.totalLabel}>
                                    Total a cobrar
                                </Text>

                                <Text style={styles.totalAmount}>
                                    {formatPrice(mesa.totalACobrar)}
                                </Text>

                            </View>

                            <TouchableOpacity
                                style={[
                                    styles.paymentButton,
                                    paying && styles.disabled
                                ]}
                                onPress={handlePayment}
                                disabled={paying || loading}
                            >

                                <Text style={styles.buttonText}>
                                    {paying
                                        ? 'Procesando...'
                                        : '💵 Cobrar mesa'}
                                </Text>

                            </TouchableOpacity>

                        </>

                    )}

                </>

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
        fontSize: 26,
        fontWeight: 'bold',
        marginBottom: 8
    },

    subtitle: {
        color: '#795548',
        fontSize: 14,
        marginBottom: 20
    },

    card: {
        backgroundColor: '#ffffff',
        borderRadius: 12,
        padding: 20,
        marginBottom: 15,
        elevation: 2
    },

    label: {
        color: '#3e2723',
        fontSize: 15,
        fontWeight: '600',
        marginBottom: 8
    },

    input: {
        backgroundColor: '#faf7f2',
        borderWidth: 1,
        borderColor: '#d7b899',
        borderRadius: 8,
        padding: 14,
        fontSize: 16,
        color: '#3e2723',
        marginBottom: 15
    },

    searchButton: {
        backgroundColor: '#3e2723',
        borderRadius: 8,
        padding: 15,
        alignItems: 'center'
    },

    buttonText: {
        color: '#ffffff',
        fontWeight: 'bold',
        fontSize: 16
    },

    sectionTitle: {
        fontSize: 24,
        color: '#3e2723',
        fontWeight: 'bold',
        marginTop: 15,
        marginBottom: 18
    },

    client: {
        fontSize: 19,
        color: '#3e2723',
        fontWeight: 'bold',
        marginBottom: 10
    },

    status: {
        color: '#795548',
        fontSize: 14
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

    orderTotal: {
        fontSize: 18,
        color: '#3e2723',
        fontWeight: 'bold',
        marginTop: 15
    },

    totalCard: {
        backgroundColor: '#3e2723',
        borderRadius: 12,
        padding: 24,
        alignItems: 'center',
        marginTop: 15
    },

    totalLabel: {
        color: '#e8d5c4',
        fontSize: 17,
        marginBottom: 10
    },

    totalAmount: {
        color: '#ffffff',
        fontSize: 32,
        fontWeight: 'bold'
    },

    paymentButton: {
        backgroundColor: '#166534',
        padding: 17,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 18
    },

    disabled: {
        opacity: 0.6
    },

    empty: {
        color: '#795548',
        fontSize: 15,
        textAlign: 'center'
    }

});
