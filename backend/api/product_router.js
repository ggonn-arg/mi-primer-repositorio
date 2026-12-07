
import { getDependency } from '../dependency.js';
import checkRoleMiddleware from '../middlewares/check_role_middleware.js';

export function configureProductRouter(router) {
    const productService = getDependency('productService');

    // Consultar productos
    router.get('/products', checkRoleMiddleware(['cliente', 'empleado', 'admin']), async (req, res, next) => {
        try {
            const products = req.session.role === 'admin'
                ? await productService.getAll()
                : await productService.getList();

            res.json(products);
        } catch (error) {
            next(error);
        }
    });

    // Crear producto - Solo administrador
    router.post('/products', checkRoleMiddleware(['admin']), async (req, res, next) => {
        try {
            const product = req.body;
            const newProduct = await productService.add(product);

            res.json(newProduct);
        } catch (error) {
            next(error);
        }
    });

    // Actualizar producto - Solo administrador
    router.patch('/products/:id', checkRoleMiddleware(['admin']), async (req, res, next) => {
        try {
            const id = req.params.id;
            const product = req.body;

            const updatedProduct = await productService.update(id, product);

            res.json(updatedProduct);
        } catch (error) {
            next(error);
        }
    });

    // Eliminar producto - Solo administrador
    router.delete('/products/:id', checkRoleMiddleware(['admin']), async (req, res, next) => {
        try {
            const id = req.params.id;

            await productService.delete(id);

            res.json({ message: 'Producto eliminado' });
        } catch (error) {
            next(error);
        }
    });
}
