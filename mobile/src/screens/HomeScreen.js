
import {
    View,
    Text,
    TouchableOpacity,
    ScrollView,
    StyleSheet
} from 'react-native';

export default function HomeScreen({
    session,
    onNavigate,
    onLogout
}) {

    const menus = {
        admin: [
            {
                icon: '👥',
                title: 'Usuarios',
                description: 'Gestionar usuarios',
                screen: 'users'
            },
            {
                icon: '☕',
                title: 'Productos',
                description: 'Gestionar productos',
                screen: 'products'
            }
        ],

        empleado: [
            {
                icon: '☕',
                title: 'Productos',
                description: 'Consultar productos',
                screen: 'products'
            },
            {
                icon: '📋',
                title: 'Pedidos',
                description: 'Gestionar pedidos activos',
                screen: 'orders'
            },
            {
                icon: '📝',
                title: 'Nuevo pedido',
                description: 'Registrar un pedido',
                screen: 'newOrder'
            },
            {
                icon: '🪑',
                title: 'Mesas',
                description: 'Consultar mesas y cobros',
                screen: 'tables'
            }
        ],

        cliente: [
            {
                icon: '☕',
                title: 'Nuestra carta',
                description: 'Consultar productos disponibles',
                screen: 'products'
            },
            {
                icon: '🛒',
                title: 'Mi carrito',
                description: 'Realizar un pedido',
                screen: 'cart'
            }
        ]
    };

    const options = menus[session.role] || [];

    return (
        <View style={styles.container}>

            <View style={styles.header}>

                <Text style={styles.headerTitle}>
                    ☕ Cafetería
                </Text>

                <Text style={styles.headerRole}>
                    {session.role}
                </Text>

            </View>

            <ScrollView
                contentContainerStyle={styles.content}
            >

                <View style={styles.banner}>

                    <Text style={styles.welcome}>
                        ¡Bienvenido, {session.username}!
                    </Text>

                    <Text style={styles.subtitle}>
                        Sistema de gestión de cafetería
                    </Text>

                </View>

                <Text style={styles.sectionTitle}>
                    Accesos rápidos
                </Text>

                {options.map((option) => (

                    <TouchableOpacity
                        key={option.screen}
                        style={styles.card}
                        onPress={() =>
                            onNavigate(option.screen)
                        }
                    >

                        <Text style={styles.icon}>
                            {option.icon}
                        </Text>

                        <View style={styles.cardContent}>

                            <Text style={styles.cardTitle}>
                                {option.title}
                            </Text>

                            <Text style={styles.cardDescription}>
                                {option.description}
                            </Text>

                        </View>

                        <Text style={styles.arrow}>›</Text>

                    </TouchableOpacity>

                ))}

                <TouchableOpacity
                    style={styles.logoutButton}
                    onPress={onLogout}
                >

                    <Text style={styles.logoutText}>
                        Cerrar sesión
                    </Text>

                </TouchableOpacity>

                <Text style={styles.footer}>
                    Sistema de Gestión de Cafetería — 2026
                </Text>

            </ScrollView>

        </View>
    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: '#f5efe6'
    },

    header: {
        backgroundColor: '#3e2723',
        paddingTop: 50,
        paddingBottom: 20,
        paddingHorizontal: 20,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },

    headerTitle: {
        color: '#ffffff',
        fontSize: 22,
        fontWeight: 'bold'
    },

    headerRole: {
        color: '#e8d5c4',
        fontSize: 14
    },

    content: {
        padding: 20
    },

    banner: {
        backgroundColor: '#795548',
        borderRadius: 15,
        padding: 24,
        marginBottom: 25
    },

    welcome: {
        color: '#ffffff',
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 10
    },

    subtitle: {
        color: '#e8d5c4',
        fontSize: 14
    },

    sectionTitle: {
        color: '#3e2723',
        fontSize: 21,
        fontWeight: 'bold',
        marginBottom: 18
    },

    card: {
        backgroundColor: '#ffffff',
        borderRadius: 12,
        padding: 18,
        marginBottom: 15,
        flexDirection: 'row',
        alignItems: 'center',
        elevation: 2
    },

    icon: {
        fontSize: 34,
        marginRight: 16
    },

    cardContent: {
        flex: 1
    },

    cardTitle: {
        color: '#3e2723',
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 5
    },

    cardDescription: {
        color: '#795548',
        fontSize: 13
    },

    arrow: {
        color: '#795548',
        fontSize: 28
    },

    logoutButton: {
        backgroundColor: '#3e2723',
        borderRadius: 8,
        padding: 16,
        alignItems: 'center',
        marginTop: 15
    },

    logoutText: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: 'bold'
    },

    footer: {
        textAlign: 'center',
        fontSize: 12,
        color: '#795548',
        marginTop: 25
    }

});
