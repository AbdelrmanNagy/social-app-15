import { Router } from "express"
import type { NextFunction, Request, Response } from "express"
import authService from "./auth.service.js"
import { responseFormatter } from "../../middleware/index.js";
const authcontlloer = Router()

authcontlloer.get('/health', responseFormatter(async (req:Request, res:Response, next:NextFunction) => {
  const result = await new authService().health(req.body)
  return { message: "user registered successfully", data: result, meta: { statuscode: 200 } }
}))

export default authcontlloer
