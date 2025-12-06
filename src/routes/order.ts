import { Router } from 'express';
// models
import Order from '@models/order';

const orderRoutes = Router();

orderRoutes.get('/', async (req, res) => {
  const orders = await Order.getMany();

  return res.json({ orders, message: 'hello!' });
});

export default orderRoutes;
