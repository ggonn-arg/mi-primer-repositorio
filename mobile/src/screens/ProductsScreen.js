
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

export default function ProductsScreen({
    session,
    onCreate,
    onEdit
}) {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const isAdmin = session.role === 'admin';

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

            setProducts(data);

        } catch (error) {
            Alert.alert('Error', error.message);
        } finally {
            setLoading(false);
        }
    }

    function handleDelete(product) {

        Alert.alert(
            'Eliminar producto',
            `¿Querés eliminar ${product.nombre}?`,
            [
                {
                    text: 'Cancelar',
                    style: 'cancel'
                },
                {
                    text: 'Eliminar',
                    style: 'destructive',
                    onPress: async () => {

                        try {
                            await request(
                                `/products/${product._id}`,
                                'DELETE',
                                null,
                                session.authorizationToken
                            );

                            Alert.alert(
                                'Éxito',
                                'Producto eliminado correctamente'
                            );

                            await loadProducts();

                        } catch (error) {
                            Alert.alert('Error', error.message);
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

    function getIcon(category) {

        switch (category) {
            case 'bebida':
                return '☕';
            case 'comida':
                return '🥪';
            case 'postre':
                return '🍰';
            default:
                return '🍽️';
        }
    }

    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.content}
        >

            <Text style={styles.title}>
                {session.role === 'cliente'
                    ? 'Nuestra carta'
                    : 'Listado de productos'}
            </Text>

            <Text style={styles.subtitle}>
                Consultá los productos de la cafetería.
            </Text>

            {isAdmin && (
                <TouchableOpacity
                    style={styles.primaryButton}
                    onPress={onCreate}
                >
                    <Text style={styles.buttonText}>
                        + Nuevo producto
                    </Text>
                </TouchableOpacity>
            )}

            <TouchableOpacity
                style={styles.refreshButton}
                onPress={loadProducts}
                disabled={loading}
            >
                <Text style={styles.buttonText}>
                    Actualizar productos
                </Text>
            </TouchableOpacity>

            {loading ? (

                <ActivityIndicator
                    size="large"
                    color="#795548"
                />

            ) : products.length === 0 ? (

                <Text style={styles.empty}>
                    No hay productos disponibles.
                </Text>

            ) : (

                products.map((product) => (

                    <View
                        key={product._id}
                        style={styles.card}
                    >

                        <View style={styles.productRow}>

                            <Text style={styles.icon}>
                                {getIcon(product.categoria)}
                            </Text>

                            <View style={styles.cardContent}>

                                <Text style={styles.name}>
                                    {product.nombre}
                                </Text>

                                <Text style={styles.description}>
                                    {product.descripcion}
                                </Text>

                                <Text style={styles.description}>
                                    Categoría: {product.categoria}
                                </Text>

                                <Text style={styles.price}>
                                    {formatPrice(product.precio)}
                                </Text>

                                <Text style={[
                                    styles.status,
                                    product.disponible
                                        ? styles.available
                                        : styles.unavailable
                                ]}>
                                    {product.disponible
                                        ? 'Disponible'
                                        : 'No disponible'}
                                </Text>

                            </View>

                        </View>

                        {isAdmin && (
                            <View style={styles.actions}>

                                <TouchableOpacity
                                    style={styles.editButton}
                                    onPress={() => onEdit(product)}
                                >
                                    <Text style={styles.buttonText}>
                                        Editar
                                    </Text>
                                </TouchableOpacity>

                                <TouchableOpacity
                                    style={styles.deleteButton}
                                    onPress={() => handleDelete(product)}
                                >
                                    <Text style={styles.buttonText}>
                                        Eliminar
                                    </Text>
                                </TouchableOpacity>

                            </View>
                        )}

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
        fontSize: 25,
        fontWeight: 'bold',
        color: '#3e2723',
        marginBottom: 8
    },

    subtitle: {
        fontSize: 14,
        color: '#795548',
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
        fontWeight: 'bold',
        fontSize: 15
    },

    card: {
        backgroundColor: '#ffffff',
        padding: 18,
        borderRadius: 12,
        marginBottom: 15,
        elevation: 2
    },

    productRow: {
        flexDirection: 'row'
    },

    icon: {
        fontSize: 38,
        marginRight: 16
    },

    cardContent: {
        flex: 1
    },

    name: {
        color: '#3e2723',
        fontSize: 19,
        fontWeight: 'bold',
        marginBottom: 6
    },

    description: {
        color: '#795548',
        fontSize: 14,
        marginBottom: 8
    },

    price: {
        fontSize: 21,
        fontWeight: 'bold',
        color: '#3e2723',
        marginBottom: 10
    },

    status: {
        alignSelf: 'flex-start',
        paddingVertical: 5,
        paddingHorizontal: 10,
        borderRadius: 6,
        fontSize: 12,
        fontWeight: 'bold'
    },

    available: {
        backgroundColor: '#dcfce7',
        color: '#166534'
    },

    unavailable: {
        backgroundColor: '#fee2e2',
        color: '#b91c1c'
    },

    actions: {
        flexDirection: 'row',
        gap: 10,
        marginTop: 18
    },

    editButton: {
        flex: 1,
        backgroundColor: '#795548',
        borderRadius: 8,
        padding: 12,
        alignItems: 'center'
    },

    deleteButton: {
        flex: 1,
        backgroundColor: '#b91c1c',
        borderRadius: 8,
        padding: 12,
        alignItems: 'center'
    },

    empty: {
        textAlign: 'center',
        color: '#795548',
        marginTop: 25
    }

});
