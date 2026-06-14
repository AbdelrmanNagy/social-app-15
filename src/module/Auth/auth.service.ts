import userRepository from "../../DB/repository/user.repo.js";

class authService {
    private readonly userRepository = userRepository;

    health = (body:object) => {
        return  body
    };
}

export default authService
