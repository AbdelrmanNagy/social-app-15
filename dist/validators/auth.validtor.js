import { z } from "zod";
import { GENDER } from "../common/types/enum.types.js";
export const authSchema = {
    body: z.object({
        email: z.string().email(),
        password: z.string().regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/),
        confirm: z.string().regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/),
        phone: z.string(),
        gender: z.nativeEnum(GENDER),
    }).refine((data) => {
        console.log(data);
    })
};
//# sourceMappingURL=auth.validtor.js.map