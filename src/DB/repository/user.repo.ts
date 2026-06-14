import { BaseRepository } from "./index.js";
import User from "../models/user.model.js";
import type { IUser } from "../../common/types/interface.types.js"

class UserRepository extends BaseRepository<IUser>{

    constructor() {
        super(User)
    }
}





export default new UserRepository()