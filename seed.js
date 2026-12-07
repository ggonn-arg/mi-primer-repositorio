
import mongoose from 'mongoose';
import bcrypt from 'bcrypt';

import config from './config.js';
import User from './mongo-db/user_mongo.js';
import Product from './mongo-db/product_mongo.js';

const usuarios = [
    {
        username: 'admin',
        displayName: 'Administrador',
        email: 'admin@example.com',
        role: 'admin'
    },
    {
        username: 'mozo1',
        displayName: 'Empleado',
        email: 'mozo1@example.com',
        role: 'empleado'
    },
    {
        username: 'cliente1',
        displayName: 'Cliente',
        email: 'cliente1@example.com',
        role: 'cliente'
    }
];

const productos = [
    {
        nombre: 'Café Doble',
        descripcion: 'Café espresso doble',
        precio: 1500,
        categoria: 'bebida',
        disponible: true
    },
    {
        nombre: 'Café con leche',
        descripcion: 'Café con leche caliente',
        precio: 2000,
        categoria: 'bebida',
        disponible: true
    },
    {
        nombre: 'Tostado',
        descripcion: 'Tostado de jamón y queso',
        precio: 3200,
        categoria: 'comida',
        disponible: true
    },
    {
        nombre: 'Medialuna',
        descripcion: 'Medialuna de manteca',
        precio: 1500,
        categoria: 'comida',
        disponible: true
    }
];

async function seed() {

    try {

        await mongoose.connect(config.dbConnection);

        console.log('Conectado a MongoDB');

        for (const usuario of usuarios) {

            const existe = await User.findOne({
                username: usuario.username
            });

            if (!existe) {

                const password = await bcrypt.hash(
                    '12345',
                    10
                );

                await User.create({
                    ...usuario,
                    password
                });

                console.log(
                    `Usuario creado: ${usuario.username}`
                );

            } else {

                console.log(
                    `Usuario existente: ${usuario.username}`
                );

            }
        }

        for (const producto of productos) {

            const existe = await Product.findOne({
                nombre: producto.nombre
            });

            if (!existe) {

                await Product.create(producto);

                console.log(
                    `Producto creado: ${producto.nombre}`
                );

            } else {

                console.log(
                    `Producto existente: ${producto.nombre}`
                );

            }
        }

        console.log('Datos de demostración preparados');

    } catch (error) {

        console.error('Error:', error.message);
        process.exitCode = 1;

    } finally {

        await mongoose.disconnect();

    }
}

seed();
