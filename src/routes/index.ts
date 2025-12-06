import { Router } from 'express';
// routes
import orderRoutes from './order';
import routes from './routes';

const router = Router();

router.use('/', routes);
router.use('/orders', orderRoutes);

export default router;
