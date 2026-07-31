import { object, ZodType } from "zod";
const vaildtion = (schema) => {
    return async (req, res, next) => {
        for (const key in schema) {
            const vaildkey = key;
            const result = schema[vaildkey]?.safeParse(req[vaildkey]);
            console.log(key, result);
        }
    };
};
export default vaildtion;
//# sourceMappingURL=validation-middeleware.js.map