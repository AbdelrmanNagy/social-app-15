import type { NextFunction, Request, Response } from 'express';
import type { IHttpAppError } from '../common/types/index.js';
/** Global error handler middleware
 * @param {Error} err - The error object thrown in the application
 * @param{object} req - The Express request object
 * @param{object} res - The Express response object
 * @param{function} next - The next middleware function in the Express pipeline

*/
declare const globalErrorHandler: (err: IHttpAppError, req: Request, res: Response, next: NextFunction) => void;
export default globalErrorHandler;
//# sourceMappingURL=global-error-handeler.middleware.d.ts.map