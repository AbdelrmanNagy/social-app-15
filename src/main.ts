import express, { type Application, type Request, type Response } from 'express';
import envconfig from './config/env.config.js';
import {
  authcontlloer,
  userController,
  postcontlloer,
  commentController,
} from './module/index.js';
import { dbconnection } from './DB/db.connection.js';
import { globalErrorHandler } from './middleware/index.js';

const app: Application = express();

function initializeCommonMiddlewares(app: Application): void {
  // Initialize common middlewares here
  app.use(express.json());
}

function initializeControllers(app: Application): void {
  app.use('/api/auth', authcontlloer);
  app.use('/api/user', userController);
  app.use('/api/post', postcontlloer);
  app.use('/api/comment', commentController);

  app.get('/health', (req: Request, res: Response) => {
    res.json({
      status: 'ok',
      message: 'Health check',
    });
  });

  app.use((_req: Request, res: Response) => {
    res.status(404).json({
      status: 'error',
      message: 'Not found',
    });
  });
}

initializeCommonMiddlewares(app);
initializeControllers(app);

// Error handler must be registered last, after all routes
app.use(globalErrorHandler);

await dbconnection();

const port: number = envconfig.app.port;

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});