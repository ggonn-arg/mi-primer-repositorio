
import { useEffect, useState } from 'react';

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

export default function OrderScreen({
    session,
    onBack
}) {

    const isClient = session.role === 'cliente';

    const [products, setProducts] = useState([]);
    const [items, setItems] = useState([]);
    const [numeroMesa, setNumeroMesa] = useState('');
    const [clienteNombre, setClienteNombre] = useState(
        isClient ? session.username : ''
    );

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        loadProducts();
    }, []);

    async function loadProducts() {

        setLoading(true);

        try {

            const data = await request(
                '/products',
                'GET',
                null,
                session.authorizationToken
            );

            setProducts(
                data.filter((product) => product.disponible)
            );

        } catch (error) {

            Alert.alert('Error', error.message);

        } finally {

            setLoading(false);

        }
    }

    function addProduct(product) {

        setItems((previous) => {

            const existing = previous.find(
                (item) => item.productoId === product._id
            );

            if (existing) {

                return previous.map((item) =>
                    item.productoId === product._id
                        ? {
                            ...item,
                            cantidad: item.cantidad + 1
                        }
                        : item
                );

            }

            return [
                ...previous,
                {
                    productoId: product._id,
                    nombre: product.nombre,
                    precio: product.precio,
                    cantidad: 1
                }
            ];

        });
    }

    function removeProduct(id) {

        setItems((previous) =>
            previous.map((item) =>
                item.productoId === id
                    ? {
                        ...item,
                        cantidad: item.cantidad - 1
                    }
                    : item
            ).filter((item) => item.cantidad > 0)
        );
    }

    function formatPrice(price) {

        return price.toLocaleString('es-AR', {
            style: 'currency',
            currency: 'ARS'
        });

    }

    const total = items.reduce(
        (sum, item) =>
            sum + item.precio * item.cantidad,
        0
    );

    async function handleSave() {

        const mesa = Number(numeroMesa);

        if (
            !Number.isInteger(mesa) ||
            mesa < 1 ||
            !clienteNombre.trim()
        ) {

            Alert.alert(
                'Atención',
                'Ingresá una mesa y un nombre válido'
            );

            return;
        }

        if (items.length === 0) {

            Alert.alert(
                'Atención',
                'Agregá al menos un producto'
            );

            return;
        }

        setSaving(true);

        try {

            await request(
                '/orders',
                'POST',
                {
                    numeroMesa: mesa,
                    clienteNombre: clienteNombre.trim(),
                    items: items.map((item) => ({
                        productoId: item.productoId,
                        cantidad: item.cantidad
                    }))
                },
                session.authorizationToken
            );

            Alert.alert(
                'Éxito',
                'Pedido creado correctamente'
            );

            onBack();

        } catch (error) {

            Alert.alert('Error', error.message);

        } finally {

            setSaving(false);

        }
    }

    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.content}
            keyboardShouldPersistTaps="handled"
        >

            <Text style={styles.title}>
                {isClient ? 'Mi carrito' : 'Nuevo pedido'}
            </Text>

            <View style={styles.card}>

                <Text style={styles.label}>
                    Número de mesa
                </Text>

                <TextInput
                    style={styles.input}
                    value={numeroMesa}
                    onChangeText={setNumeroMesa}
                    keyboardType="number-pad"
                    placeholder="Número de mesa"
                    placeholderTextColor="#a1887f"
                    editable={!saving}
                />

                <Text style={styles.label}>
                    Nombre del cliente
                </Text>

                <TextInput
                    style={styles.input}
                    value={clienteNombre}
                    onChangeText={setClienteNombre}
                    placeholder="Nombre del cliente"
                    placeholderTextColor="#a1887f"
                    editable={!saving}
                />

            </View>

            <Text style={styles.sectionTitle}>
                Productos disponibles
            </Text>

            {loading ? (

                <ActivityIndicator
                    size="large"
                    color="#795548"
                />

            ) : products.length === 0 ? (

                <Text style={styles.detail}>
                    No hay productos disponibles.
                </Text>

            ) : (

                products.map((product) => (

                    <View
                        key={product._id}
                        style={styles.productCard}
                    >

                        <View style={styles.productInfo}>

                            <Text style={styles.productName}>
                                {product.nombre}
                            </Text>

                            <Text style={styles.detail}>
                                {formatPrice(product.precio)}
                            </Text>

                        </View>

                        <TouchableOpacity
                            style={styles.addButton}
                            disabled={saving}
                            onPress={() => addProduct(product)}
                        >

                            <Text style={styles.buttonText}>
                                + Agregar
                            </Text>

                        </TouchableOpacity>

                    </View>

                ))

            )}

            <Text style={styles.sectionTitle}>
                Detalle del pedido
            </Text>

            <View style={styles.card}>

                {items.length === 0 && (

                    <Text style={styles.detail}>
                        Todavía no agregaste productos.
                    </Text>

                )}

                {items.map((item) => (

                    <View
                        key={item.productoId}
                        style={styles.orderItem}
                    >

                        <View style={styles.productInfo}>

                            <Text style={styles.productName}>
                                {item.nombre}
                            </Text>

                            <Text style={styles.detail}>
                                {item.cantidad} x {formatPrice(item.precio)}
                            </Text>

                            <Text style={styles.productName}>
                                {formatPrice(
                                    item.precio * item.cantidad
                                )}
                            </Text>

                        </View>

                        <TouchableOpacity
                            style={styles.removeButton}
                            disabled={saving}
                            onPress={() =>
                                removeProduct(item.productoId)
                            }
                        >

                            <Text style={styles.buttonText}>
                                −
                            </Text>

                        </TouchableOpacity>

                    </View>

                ))}

                <Text style={styles.total}>
                    Total: {formatPrice(total)}
                </Text>

            </View>

            <TouchableOpacity
                style={[
                    styles.confirmButton,
                    saving && styles.disabled
                ]}
                disabled={saving || loading}
                onPress={handleSave}
            >

                <Text style={styles.buttonText}>
                    {saving
                        ? 'Guardando...'
                        : 'Confirmar pedido'}
                </Text>

            </TouchableOpacity>

            <TouchableOpacity
                style={styles.cancelButton}
                onPress={onBack}
                disabled={saving}
            >

                <Text style={styles.cancelText}>
                    Cancelar
                </Text>

            </TouchableOpacity>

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
        marginBottom: 20
    },

    sectionTitle: {
        color: '#3e2723',
        fontSize: 21,
        fontWeight: 'bold',
        marginTop: 15,
        marginBottom: 15
    },

    card: {
        backgroundColor: '#ffffff',
        borderRadius: 12,
        padding: 18,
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
        marginBottom: 16
    },

    productCard: {
        backgroundColor: '#ffffff',
        padding: 15,
        borderRadius: 10,
        marginBottom: 12,
        flexDirection: 'row',
        alignItems: 'center'
    },

    productInfo: {
        flex: 1
    },

    productName: {
        color: '#3e2723',
        fontSize: 17,
        fontWeight: 'bold',
        marginBottom: 5
    },

    detail: {
        color: '#795548',
        fontSize: 14
    },

    addButton: {
        backgroundColor: '#795548',
        padding: 12,
        borderRadius: 8
    },

    removeButton: {
        backgroundColor: '#b91c1c',
        paddingVertical: 10,
        paddingHorizontal: 18,
        borderRadius: 8
    },

    orderItem: {
        flexDirection: 'row',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#eee4d9',
        paddingVertical: 14
    },

    total: {
        fontSize: 23,
        color: '#3e2723',
        fontWeight: 'bold',
        marginTop: 20
    },

    confirmButton: {
        backgroundColor: '#3e2723',
        padding: 17,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 10
    },

    buttonText: {
        color: '#ffffff',
        fontSize: 15,
        fontWeight: 'bold'
    },

    cancelButton: {
        borderWidth: 1,
        borderColor: '#795548',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 12
    },

    cancelText: {
        color: '#795548',
        fontWeight: 'bold',
        fontSize: 16
    },

    disabled: {
        opacity: 0.6
    }

});
