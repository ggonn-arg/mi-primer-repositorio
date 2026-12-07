
import { useState } from 'react';

import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    ScrollView,
    StyleSheet,
    Alert
} from 'react-native';

import { request } from '../services/api';

export default function UserScreen({
    session,
    user,
    onBack
}) {

    const isEditing = Boolean(user);

    const [username, setUsername] = useState(
        user?.username || ''
    );

    const [displayName, setDisplayName] = useState(
        user?.displayName || ''
    );

    const [email, setEmail] = useState(
        user?.email || ''
    );

    const [password, setPassword] = useState('');

    const [role, setRole] = useState(
        user?.role || 'cliente'
    );

    const [loading, setLoading] = useState(false);

    const isOwnUser = user?.username === session.username;

    async function handleSave() {

        if (
            !username.trim() ||
            !displayName.trim() ||
            !email.trim() ||
            (!isEditing && !password)
        ) {
            Alert.alert(
                'Atención',
                'Completá todos los campos obligatorios'
            );
            return;
        }

        setLoading(true);

        try {

            const data = {
                displayName: displayName.trim(),
                email: email.trim(),
                role
            };

            if (password) {
                data.password = password;
            }

            if (isEditing) {

                await request(
                    `/users/${encodeURIComponent(user.username)}`,
                    'PATCH',
                    data,
                    session.authorizationToken
                );

            } else {

                data.username = username.trim();

                await request(
                    '/users',
                    'POST',
                    data,
                    session.authorizationToken
                );

            }

            Alert.alert(
                'Éxito',
                isEditing
                    ? 'Usuario actualizado correctamente'
                    : 'Usuario creado correctamente'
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
                    ? 'Editar usuario'
                    : 'Nuevo usuario'}
            </Text>

            <View style={styles.card}>

                <Text style={styles.label}>
                    Nombre de usuario
                </Text>

                <TextInput
                    style={[
                        styles.input,
                        isEditing && styles.readOnly
                    ]}
                    value={username}
                    onChangeText={setUsername}
                    editable={!isEditing}
                    autoCapitalize="none"
                    autoCorrect={false}
                    placeholder="Nombre de usuario"
                    placeholderTextColor="#a1887f"
                />

                <Text style={styles.label}>
                    Nombre completo
                </Text>

                <TextInput
                    style={styles.input}
                    value={displayName}
                    onChangeText={setDisplayName}
                    placeholder="Nombre completo"
                    placeholderTextColor="#a1887f"
                />

                <Text style={styles.label}>
                    Correo electrónico
                </Text>

                <TextInput
                    style={styles.input}
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                    placeholder="correo@ejemplo.com"
                    placeholderTextColor="#a1887f"
                />

                <Text style={styles.label}>
                    Contraseña
                </Text>

                <TextInput
                    style={styles.input}
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                    autoCapitalize="none"
                    placeholder={
                        isEditing
                            ? 'Dejar vacío para conservarla'
                            : 'Ingresá una contraseña'
                    }
                    placeholderTextColor="#a1887f"
                />

                <Text style={styles.label}>
                    Rol del usuario
                </Text>

                <View style={styles.roles}>

                    {['admin', 'empleado', 'cliente'].map((item) => (

                        <TouchableOpacity
                            key={item}
                            disabled={isOwnUser}
                            style={[
                                styles.roleButton,
                                role === item &&
                                    styles.roleSelected
                            ]}
                            onPress={() => setRole(item)}
                        >

                            <Text style={[
                                styles.roleText,
                                role === item &&
                                    styles.roleTextSelected
                            ]}>
                                {item}
                            </Text>

                        </TouchableOpacity>

                    ))}

                </View>

                <TouchableOpacity
                    style={[
                        styles.saveButton,
                        loading && styles.disabled
                    ]}
                    disabled={loading}
                    onPress={handleSave}
                >

                    <Text style={styles.buttonText}>
                        {loading
                            ? 'Guardando...'
                            : 'Guardar usuario'}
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

    readOnly: {
        backgroundColor: '#eee4d9'
    },

    roles: {
        flexDirection: 'row',
        gap: 8,
        marginBottom: 25
    },

    roleButton: {
        flex: 1,
        borderWidth: 1,
        borderColor: '#d7b899',
        borderRadius: 8,
        paddingVertical: 12,
        alignItems: 'center'
    },

    roleSelected: {
        backgroundColor: '#795548',
        borderColor: '#795548'
    },

    roleText: {
        color: '#795548',
        fontSize: 13
    },

    roleTextSelected: {
        color: '#ffffff',
        fontWeight: 'bold'
    },

    saveButton: {
        backgroundColor: '#3e2723',
        padding: 16,
        borderRadius: 8,
        alignItems: 'center'
    },

    buttonText: {
        color: '#ffffff',
        fontSize: 16,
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
