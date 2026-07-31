
import type {NextFunction, Request, Response} from "express";
import { object, ZodType } from "zod";
import type { SchemaType } from "mongoose";





// export const authSchema={
//     body:z.object({
//         email: z.email(),
//         password: z.string().regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/),
//         phone: z.enum(GENDER)
        

//     })
// }
type RequestKey = keyof Request
type schematype = Partial<Record<RequestKey, ZodType>>
const vaildtion = (schema: schematype) => 
    {
    return async (req: Request, res: Response, next: NextFunction)=>
    {
    for (const key in schema)
    {
        const vaildkey = key as RequestKey
        const result = schema[vaildkey]?.safeParse(req[vaildkey])

        console.log(key, result);
        
    }
     }

    
}
export default vaildtion