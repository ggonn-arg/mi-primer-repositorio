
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

export default function UsersScreen({
    session,
    onCreate,
    onEdit
}) {

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadUsers();
    }, []);

    async function loadUsers() {

        setLoading(true);

        try {

            const data = await request(
                '/users',
                'GET',
                null,
                session.authorizationToken
            );

            setUsers(data);

        } catch (error) {

            Alert.alert('Error', error.message);

        } finally {

            setLoading(false);

        }
    }

    function handleDelete(user) {

        if (user.username === session.username) {
            Alert.alert(
                'Atención',
                'No podés eliminar tu propio usuario'
            );
            return;
        }

        Alert.alert(
            'Eliminar usuario',
            `¿Querés eliminar a ${user.username}?`,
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
                                `/users/${encodeURIComponent(user.username)}`,
                                'DELETE',
                                null,
                                session.authorizationToken
                            );

                            Alert.alert(
                                'Éxito',
                                'Usuario eliminado correctamente'
                            );

                            await loadUsers();

                        } catch (error) {

                            Alert.alert('Error', error.message);

                        }
                    }
                }
            ]
        );
    }

    function getRoleName(role) {

        const roles = {
            admin: 'Administrador',
            empleado: 'Empleado',
            cliente: 'Cliente'
        };

        return roles[role] || role;
    }

    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.content}
        >

            <Text style={styles.title}>
                Gestión de usuarios
            </Text>

            <Text style={styles.subtitle}>
                Administrá los usuarios de la cafetería.
            </Text>

            <TouchableOpacity
                style={styles.primaryButton}
                onPress={onCreate}
            >

                <Text style={styles.buttonText}>
                    + Nuevo usuario
                </Text>

            </TouchableOpacity>

            <TouchableOpacity
                style={styles.refreshButton}
                onPress={loadUsers}
                disabled={loading}
            >

                <Text style={styles.buttonText}>
                    Actualizar usuarios
                </Text>

            </TouchableOpacity>

            {loading ? (

                <ActivityIndicator
                    size="large"
                    color="#795548"
                />

            ) : users.length === 0 ? (

                <Text style={styles.empty}>
                    No hay usuarios registrados.
                </Text>

            ) : (

                users.map((user) => (

                    <View
                        key={user.username}
                        style={styles.card}
                    >

                        <View style={styles.userRow}>

                            <Text style={styles.icon}>
                                👤
                            </Text>

                            <View style={styles.userInfo}>

                                <Text style={styles.name}>
                                    {user.displayName}
                                </Text>

                                <Text style={styles.detail}>
                                    Usuario: {user.username}
                                </Text>

                                <Text style={styles.detail}>
                                    {user.email}
                                </Text>

                                <Text style={styles.role}>
                                    {getRoleName(user.role)}
                                </Text>

                            </View>

                        </View>

                        <View style={styles.actions}>

                            <TouchableOpacity
                                style={styles.editButton}
                                onPress={() => onEdit(user)}
                            >

                                <Text style={styles.buttonText}>
                                    Editar
                                </Text>

                            </TouchableOpacity>

                            {user.username !== session.username && (

                                <TouchableOpacity
                                    style={styles.deleteButton}
                                    onPress={() => handleDelete(user)}
                                >

                                    <Text style={styles.buttonText}>
                                        Eliminar
                                    </Text>

                                </TouchableOpacity>

                            )}

                        </View>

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
        color: '#795548',
        fontSize: 14,
        marginBottom: 20
    },

    primaryButton: {
        backgroundColor: '#3e2723',
        borderRadius: 8,
        padding: 15,
        alignItems: 'center',
        marginBottom: 12
    },

    refreshButton: {
        backgroundColor: '#795548',
        borderRadius: 8,
        padding: 14,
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

    userRow: {
        flexDirection: 'row',
        alignItems: 'center'
    },

    icon: {
        fontSize: 38,
        marginRight: 15
    },

    userInfo: {
        flex: 1
    },

    name: {
        fontSize: 19,
        color: '#3e2723',
        fontWeight: 'bold',
        marginBottom: 6
    },

    detail: {
        color: '#795548',
        fontSize: 14,
        marginBottom: 5
    },

    role: {
        alignSelf: 'flex-start',
        backgroundColor: '#eee4d9',
        color: '#3e2723',
        paddingVertical: 6,
        paddingHorizontal: 10,
        borderRadius: 6,
        marginTop: 8,
        fontWeight: 'bold',
        fontSize: 12
    },

    actions: {
        flexDirection: 'row',
        gap: 10,
        marginTop: 18
    },

    editButton: {
        flex: 1,
        backgroundColor: '#795548',
        padding: 12,
        borderRadius: 8,
        alignItems: 'center'
    },

    deleteButton: {
        flex: 1,
        backgroundColor: '#b91c1c',
        padding: 12,
        borderRadius: 8,
        alignItems: 'center'
    },

    empty: {
        textAlign: 'center',
        color: '#795548',
        marginTop: 25
    }

});
