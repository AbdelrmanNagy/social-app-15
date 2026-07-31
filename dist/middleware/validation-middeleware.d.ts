import type { NextFunction, Request, Response } from "express";
import { ZodType } from "zod";
type RequestKey = keyof Request;
type schematype = Partial<Record<RequestKey, ZodType>>;
declare const vaildtion: (schema: schematype) => (req: Request, res: Response, next: NextFunction) => Promise<void>;
export default vaildtion;
//# sourceMappingURL=validation-middeleware.d.ts.map