
import { useState } from 'react';

import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    ScrollView,
    Switch,
    StyleSheet,
    Alert
} from 'react-native';

import { request } from '../services/api';

export default function ProductScreen({
    session,
    product,
    onBack
}) {

    const isEditing = Boolean(product);

    const [nombre, setNombre] = useState(
        product?.nombre || ''
    );

    const [descripcion, setDescripcion] = useState(
        product?.descripcion || ''
    );

    const [precio, setPrecio] = useState(
        product ? String(product.precio) : ''
    );

    const [categoria, setCategoria] = useState(
        product?.categoria || 'bebida'
    );

    const [disponible, setDisponible] = useState(
        product?.disponible ?? true
    );

    const [loading, setLoading] = useState(false);

    async function handleSave() {

        const price = Number(precio.replace(',', '.'));

        if (
            !nombre.trim() ||
            !descripcion.trim() ||
            !precio.trim() ||
            !Number.isFinite(price) ||
            price <= 0
        ) {
            Alert.alert(
                'Atención',
                'Completá todos los campos correctamente'
            );
            return;
        }

        setLoading(true);

        try {

            const data = {
                nombre: nombre.trim(),
                descripcion: descripcion.trim(),
                precio: price,
                categoria,
                disponible
            };

            if (isEditing) {

                await request(
                    `/products/${product._id}`,
                    'PATCH',
                    data,
                    session.authorizationToken
                );

            } else {

                await request(
                    '/products',
                    'POST',
                    data,
                    session.authorizationToken
                );

            }

            Alert.alert(
                'Éxito',
                isEditing
                    ? 'Producto actualizado correctamente'
                    : 'Producto creado correctamente'
            );

            onBack();

        } catch (error) {

            Alert.alert('Error', error.message);

        } finally {

            setLoading(false);

        }
    }

    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.content}
            keyboardShouldPersistTaps="handled"
        >

            <Text style={styles.title}>
                {isEditing
                    ? 'Editar producto'
                    : 'Nuevo producto'}
            </Text>

            <View style={styles.card}>

                <Text style={styles.label}>
                    Nombre
                </Text>

                <TextInput
                    style={styles.input}
                    value={nombre}
                    onChangeText={setNombre}
                    placeholder="Nombre del producto"
                    placeholderTextColor="#a1887f"
                />

                <Text style={styles.label}>
                    Descripción
                </Text>

                <TextInput
                    style={[styles.input, styles.textArea]}
                    value={descripcion}
                    onChangeText={setDescripcion}
                    placeholder="Descripción del producto"
                    placeholderTextColor="#a1887f"
                    multiline
                />

                <Text style={styles.label}>
                    Precio
                </Text>

                <TextInput
                    style={styles.input}
                    value={precio}
                    onChangeText={setPrecio}
                    placeholder="1500"
                    placeholderTextColor="#a1887f"
                    keyboardType="decimal-pad"
                />

                <Text style={styles.label}>
                    Categoría
                </Text>

                <View style={styles.categories}>

                    {['bebida', 'comida', 'postre'].map((item) => (

                        <TouchableOpacity
                            key={item}
                            style={[
                                styles.categoryButton,
                                categoria === item &&
                                    styles.categorySelected
                            ]}
                            onPress={() => setCategoria(item)}
                        >

                            <Text style={[
                                styles.categoryText,
                                categoria === item &&
                                    styles.categoryTextSelected
                            ]}>
                                {item}
                            </Text>

                        </TouchableOpacity>

                    ))}

                </View>

                <View style={styles.switchRow}>

                    <Text style={styles.label}>
                        Disponible
                    </Text>

                    <Switch
                        value={disponible}
                        onValueChange={setDisponible}
                        trackColor={{
                            false: '#d7b899',
                            true: '#86efac'
                        }}
                        thumbColor={
                            disponible ? '#166534' : '#795548'
                        }
                    />

                </View>

                <TouchableOpacity
                    style={[
                        styles.saveButton,
                        loading && styles.disabled
                    ]}
                    onPress={handleSave}
                    disabled={loading}
                >

                    <Text style={styles.buttonText}>
                        {loading
                            ? 'Guardando...'
                            : 'Guardar producto'}
                    </Text>

                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.cancelButton}
                    onPress={onBack}
                    disabled={loading}
                >

                    <Text style={styles.cancelText}>
                        Cancelar
                    </Text>

                </TouchableOpacity>

            </View>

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

    card: {
        backgroundColor: '#ffffff',
        padding: 20,
        borderRadius: 14,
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
        marginBottom: 20
    },

    textArea: {
        minHeight: 90,
        textAlignVertical: 'top'
    },

    categories: {
        flexDirection: 'row',
        gap: 8,
        marginBottom: 20
    },

    categoryButton: {
        flex: 1,
        borderWidth: 1,
        borderColor: '#d7b899',
        borderRadius: 8,
        paddingVertical: 12,
        alignItems: 'center'
    },

    categorySelected: {
        backgroundColor: '#795548',
        borderColor: '#795548'
    },

    categoryText: {
        color: '#795548',
        fontSize: 14
    },

    categoryTextSelected: {
        color: '#ffffff',
        fontWeight: 'bold'
    },

    switchRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20
    },

    saveButton: {
        backgroundColor: '#3e2723',
        padding: 16,
        borderRadius: 8,
        alignItems: 'center'
    },

    buttonText: {
        color: '#ffffff',
        fontWeight: 'bold',
        fontSize: 16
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
