import userRepository from "../../DB/repository/user.repo.js";
class authService {
    userRepository = userRepository;
    health = (body) => {
        return body;
    };
}
export default authService;
//# sourceMappingURL=auth.service.js.map