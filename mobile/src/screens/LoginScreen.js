
import { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Alert,
    ActivityIndicator
} from 'react-native';

import { request } from '../services/api';

export default function LoginScreen({ onLogin }) {

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    async function handleLogin() {

        if (!username.trim() || !password) {
            Alert.alert(
                'Atención',
                'Completá todos los campos'
            );
            return;
        }

        setLoading(true);

        try {
            const session = await request(
                '/login',
                'POST',
                {
                    username: username.trim(),
                    password
                }
            );

            onLogin(session);

        } catch (error) {
            Alert.alert(
                'Error de inicio de sesión',
                error.message
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <View style={styles.container}>

            <View style={styles.card}>

                <Text style={styles.logo}>☕</Text>

                <Text style={styles.title}>
                    Cafetería
                </Text>

                <Text style={styles.subtitle}>
                    Sistema de gestión
                </Text>

                <Text style={styles.label}>
                    Usuario
                </Text>

                <TextInput
                    style={styles.input}
                    placeholder="Ingresá tu usuario"
                    placeholderTextColor="#a1887f"
                    value={username}
                    onChangeText={setUsername}
                    autoCapitalize="none"
                    autoCorrect={false}
                />

                <Text style={styles.label}>
                    Contraseña
                </Text>

                <TextInput
                    style={styles.input}
                    placeholder="Ingresá tu contraseña"
                    placeholderTextColor="#a1887f"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                    autoCapitalize="none"
                />

                <TouchableOpacity
                    style={[
                        styles.button,
                        loading && styles.buttonDisabled
                    ]}
                    onPress={handleLogin}
                    disabled={loading}
                >

                    {loading ? (
                        <ActivityIndicator color="#ffffff" />
                    ) : (
                        <Text style={styles.buttonText}>
                            Iniciar sesión
                        </Text>
                    )}

                </TouchableOpacity>

            </View>

            <Text style={styles.footer}>
                Sistema de Gestión de Cafetería — 2026
            </Text>

        </View>
    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: '#f5efe6',
        justifyContent: 'center',
        padding: 24
    },

    card: {
        backgroundColor: '#ffffff',
        padding: 28,
        borderRadius: 18,
        elevation: 4
    },

    logo: {
        fontSize: 60,
        textAlign: 'center',
        marginBottom: 10
    },

    title: {
        fontSize: 30,
        fontWeight: 'bold',
        color: '#3e2723',
        textAlign: 'center'
    },

    subtitle: {
        fontSize: 16,
        color: '#795548',
        textAlign: 'center',
        marginTop: 8,
        marginBottom: 30
    },

    label: {
        fontSize: 15,
        fontWeight: '600',
        color: '#3e2723',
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

    button: {
        backgroundColor: '#3e2723',
        padding: 16,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 8
    },

    buttonDisabled: {
        opacity: 0.6
    },

    buttonText: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: 'bold'
    },

    footer: {
        textAlign: 'center',
        color: '#795548',
        fontSize: 12,
        marginTop: 25
    }

});
