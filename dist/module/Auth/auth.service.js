import { SecurityService, TokenService } from "../../common/service/index.js";
import { envconfig } from "../../config/index.js";
import userRepository from "../../DB/repository/user.repo.js";
class AuthService {
    userRepositoryInstance = userRepository;
    securityService = new SecurityService();
    tokenService = new TokenService();
    constructor() { }
    health = (body) => {
        if (body.phone) {
            body.phone = this.securityService.encrypt(body.phone);
        }
        const token = this.tokenService.generateToken(body, envconfig.jwt.user.accessSignature, { expiresIn: parseInt(envconfig.jwt.user.accessExpiration) });
        return token;
    };
}
export default new AuthService();
//# sourceMappingURL=auth.service.js.map