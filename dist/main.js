import express, {} from 'express';
import envconfig from './config/env.config.js';
import { authcontlloer, userController, postcontlloer, commentController, } from './module/index.js';
import { dbconnection } from './DB/db.connection.js';
import { globalErrorHandler } from './middleware/index.js';
const app = express();
function initializeCommonMiddlewares(app) {
    // Initialize common middlewares here
    app.use(express.json());
}
function initializeControllers(app) {
    app.use('/api/auth', authcontlloer);
    app.use('/api/user', userController);
    app.use('/api/post', postcontlloer);
    app.use('/api/comment', commentController);
    app.get('/health', (req, res) => {
        res.json({
            status: 'ok',
            message: 'Health check',
        });
    });
    app.use((_req, res) => {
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
const port = envconfig.app.port;
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
//# sourceMappingURL=main.js.map