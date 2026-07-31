import { Router } from "express";
import authService from "./auth.service.js";
import { responseFormatter, vaildtion } from "../../middleware/index.js";
import { authSchema } from "../../validators/auth.validtor.js";
const authcontlloer = Router();
authcontlloer.get('/health', vaildtion(authSchema), responseFormatter(async (req, res, next) => {
    const result = await authService.health(req.body);
    return { message: "user registered successfully", data: result, meta: { statuscode: 200 } };
}));
export default authcontlloer;
//# sourceMappingURL=auth.controller.js.map