import { z } from "zod";
import { GENDER } from "../common/types/enum.types.js";
export declare const authSchema: {
    body: z.ZodObject<{
        email: z.ZodString;
        password: z.ZodString;
        confirm: z.ZodString;
        phone: z.ZodString;
        gender: z.ZodEnum<typeof GENDER>;
    }, z.core.$strip>;
};
//# sourceMappingURL=auth.validtor.d.ts.map