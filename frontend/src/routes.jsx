
import { Routes, Route, Navigate } from 'react-router-dom';
import useGlobal from './services/useGlobal.jsx';

import Login from './pages/Login.jsx';
import Home from './pages/Home.jsx';
import Users from './pages/Users.jsx';
import User from './pages/User.jsx';
import Products from './pages/Products.jsx';
import Product from './pages/Product.jsx';
import Orders from './pages/Orders.jsx';
import Order from './pages/Order.jsx';
import Tables from './pages/Tables.jsx';
import MainLayout from './layouts/MainLayout.jsx';

export default function AppRoutes() {
    const { username, role } = useGlobal();

    return (
        <Routes>
            <Route path="/login" element={
                username ? <Navigate to="/" replace /> : <Login />
            } />

            <Route path="/" element={
                username ? <MainLayout /> : <Navigate to="/login" replace />
            }>

                <Route index element={<Home />} />

                <Route path="users" element={
                    role === 'admin'
                        ? <Users />
                        : <Navigate to="/" replace />
                } />

                <Route path="users/new" element={
                    role === 'admin'
                        ? <User />
                        : <Navigate to="/" replace />
                } />

                <Route path="users/edit/:username" element={
                    role === 'admin'
                        ? <User />
                        : <Navigate to="/" replace />
                } />

                <Route path="products" element={<Products />} />

                <Route path="products/new" element={
                    role === 'admin'
                        ? <Product />
                        : <Navigate to="/" replace />
                } />

                <Route path="products/edit/:id" element={
                    role === 'admin'
                        ? <Product />
                        : <Navigate to="/" replace />
                } />

                <Route path="orders" element={
                    role === 'empleado'
                        ? <Orders />
                        : <Navigate to="/" replace />
                } />

                <Route path="orders/new" element={
                    role === 'empleado'
                        ? <Order />
                        : <Navigate to="/" replace />
                } />

                <Route path="tables" element={
                    role === 'empleado'
                        ? <Tables />
                        : <Navigate to="/" replace />
                } />

                <Route path="cart" element={
                    role === 'cliente'
                        ? <Order />
                        : <Navigate to="/" replace />
                } />

            </Route>

            <Route path="*" element={
                <Navigate to="/" replace />
            } />
        </Routes>
    );
}
