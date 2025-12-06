import { Router } from 'express';

const routes = Router();

routes.get('/', (_, res) =>
  res.send('Hello there, welcome to the app!').status(200),
);

export default routes;
