import type { NextFunction, Request, Response } from "express";
export declare const responseFormatter: (handler: Function) => (req: Request, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
export default responseFormatter;
//# sourceMappingURL=response-formatter.middleware.d.ts.map