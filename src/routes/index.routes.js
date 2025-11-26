import { Router } from "express";

import categoryRouter from './category.route.js';
import productsRouter from './products.route.js';

const router = Router();

router
    .use('/category', categoryRouter)
    .use('/products', productsRouter);

export default router;
