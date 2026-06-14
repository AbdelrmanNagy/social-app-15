import { Router } from "express";
import authService from "./auth.service.js";
import { responseFormatter } from "../../middleware/index.js";
const authcontlloer = Router();
authcontlloer.get('/health', responseFormatter(async (req, res, next) => {
    const result = await new authService().health(req.body);
    return { message: "user registered successfully", data: result, meta: { statuscode: 200 } };
}));
export default authcontlloer;
//# sourceMappingURL=auth.controller.js.map