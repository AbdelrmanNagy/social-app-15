import type { NextFunction, Request, Response } from 'express';
import envconfig from '../config/env.config.js';
import type { IHttpAppError } from '../common/types/index.js';

/** Global error handler middleware 
 * @param {Error} err - The error object thrown in the application
 * @param{object} req - The Express request object
 * @param{object} res - The Express response object         
 * @param{function} next - The next middleware function in the Express pipeline

*/
const globalErrorHandler = (err:IHttpAppError, req: Request, res: Response, next: NextFunction) => {
    console.log(err);

res.status(err?.statuscode || 500).json({
    message: err.message || 'internal server error',
    stack: envconfig.app.NodeEnv === 'dev' ? err.stack : undefined,
    error:{
        code:err.code,
        details:err.details

    }
});
}
export default globalErrorHandler;