import { SecurityService, TokenService } from "../../common/service/index.js"
import { envconfig } from "../../config/index.js"
import userRepository from "../../DB/repository/user.repo.js"

interface data {
    phone: string
}

class AuthService {
    private userRepositoryInstance = userRepository
    private securityService: SecurityService = new SecurityService()
    private tokenService: TokenService = new TokenService()

    constructor() {}

    health = (body: data) => {
        if (body.phone) { body.phone = this.securityService.encrypt(body.phone) }
        const token = this.tokenService.generateToken(
            body,
            envconfig.jwt.user.accessSignature,
            { expiresIn: parseInt(envconfig.jwt.user.accessExpiration as string) }
        )
        return token
    }
}

export default new AuthService()