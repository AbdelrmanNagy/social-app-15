import { BaseRepository } from "./index.js";
import User from "../models/user.model.js";
class UserRepository extends BaseRepository {
    constructor() {
        super(User);
    }
}
export default new UserRepository();
//# sourceMappingURL=user.repo.js.map