
import { useState } from 'react';

import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet
} from 'react-native';

import { StatusBar } from 'expo-status-bar';

import LoginScreen from './src/screens/LoginScreen';
import HomeScreen from './src/screens/HomeScreen';
import ProductsScreen from './src/screens/ProductsScreen';
import ProductScreen from './src/screens/ProductScreen';
import UsersScreen from './src/screens/UsersScreen';
import UserScreen from './src/screens/UserScreen';
import OrdersScreen from './src/screens/OrdersScreen';
import OrderScreen from './src/screens/OrderScreen';
import TablesScreen from './src/screens/TablesScreen';

export default function App() {

    const [session, setSession] = useState(null);
    const [screen, setScreen] = useState('home');

    const [selectedProduct, setSelectedProduct] = useState(null);
    const [selectedUser, setSelectedUser] = useState(null);

    function handleLogin(data) {
        setSession(data);
        setScreen('home');
    }

    function handleLogout() {
        setSession(null);
        setScreen('home');
        setSelectedProduct(null);
        setSelectedUser(null);
    }

    function handleNavigate(newScreen) {
        setScreen(newScreen);
    }

    function handleBack() {

        if (screen === 'productForm') {

            setScreen('products');
            setSelectedProduct(null);

        } else if (screen === 'userForm') {

            setScreen('users');
            setSelectedUser(null);

        } else if (screen === 'newOrder') {

            setScreen('orders');

        } else {

            setScreen('home');

        }
    }

    function handleCreateProduct() {
        setSelectedProduct(null);
        setScreen('productForm');
    }

    function handleEditProduct(product) {
        setSelectedProduct(product);
        setScreen('productForm');
    }

    function handleCreateUser() {
        setSelectedUser(null);
        setScreen('userForm');
    }

    function handleEditUser(user) {
        setSelectedUser(user);
        setScreen('userForm');
    }

    function handleCreateOrder() {
        setScreen('newOrder');
    }

    if (!session) {

        return (
            <>
                <StatusBar style="dark" />

                <LoginScreen onLogin={handleLogin} />
            </>
        );

    }

    if (screen === 'home') {

        return (
            <>
                <StatusBar style="light" />

                <HomeScreen
                    session={session}
                    onNavigate={handleNavigate}
                    onLogout={handleLogout}
                />
            </>
        );

    }

    const titles = {

        users: 'Usuarios',

        userForm: selectedUser
            ? 'Editar usuario'
            : 'Nuevo usuario',

        products: session.role === 'cliente'
            ? 'Nuestra carta'
            : 'Productos',

        productForm: selectedProduct
            ? 'Editar producto'
            : 'Nuevo producto',

        orders: 'Pedidos',

        newOrder: 'Nuevo pedido',

        tables: 'Mesas',

        cart: 'Mi carrito'

    };

    function renderScreen() {

        switch (screen) {

            case 'products':

                return (
                    <ProductsScreen
                        session={session}
                        onCreate={handleCreateProduct}
                        onEdit={handleEditProduct}
                    />
                );

            case 'productForm':

                return session.role === 'admin' ? (
                    <ProductScreen
                        session={session}
                        product={selectedProduct}
                        onBack={handleBack}
                    />
                ) : null;

            case 'users':

                return session.role === 'admin' ? (
                    <UsersScreen
                        session={session}
                        onCreate={handleCreateUser}
                        onEdit={handleEditUser}
                    />
                ) : null;

            case 'userForm':

                return session.role === 'admin' ? (
                    <UserScreen
                        session={session}
                        user={selectedUser}
                        onBack={handleBack}
                    />
                ) : null;

            case 'orders':

                return session.role === 'empleado' ? (
                    <OrdersScreen
                        session={session}
                        onCreate={handleCreateOrder}
                    />
                ) : null;

            case 'newOrder':

                return session.role === 'empleado' ? (
                    <OrderScreen
                        session={session}
                        onBack={handleBack}
                    />
                ) : null;

            case 'tables':

                return session.role === 'empleado' ? (
                    <TablesScreen
                        session={session}
                    />
                ) : null;

            case 'cart':

                return session.role === 'cliente' ? (
                    <OrderScreen
                        session={session}
                        onBack={handleBack}
                    />
                ) : null;

            default:

                return (
                    <View style={styles.content}>

                        <Text style={styles.title}>
                            Pantalla no disponible
                        </Text>

                    </View>
                );
        }
    }

    return (
        <View style={styles.container}>

            <StatusBar style="light" />

            <View style={styles.header}>

                <TouchableOpacity onPress={handleBack}>

                    <Text style={styles.backButton}>
                        ← Volver
                    </Text>

                </TouchableOpacity>

                <Text style={styles.headerTitle}>
                    {titles[screen]}
                </Text>

            </View>

            {renderScreen()}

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

    backButton: {
        color: '#ffffff',
        fontSize: 16
    },

    headerTitle: {
        color: '#ffffff',
        fontSize: 20,
        fontWeight: 'bold'
    },

    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20
    },

    title: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#3e2723'
    }

});
