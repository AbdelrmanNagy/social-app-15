import jwt, {} from 'jsonwebtoken';
import { envconfig } from '../../config/index.js';
import { BadRequestException } from '../Utils/index.js';
import UserRepository from '../../DB/repository/user.repo.js';
import { TOKEN_TYPES, USER_ROLES } from '../types/enum.types.js';
const jwtSecrets = envconfig.jwt || {};
export class TokenService {
    generateToken(payload, secret, options) {
        return jwt.sign(payload, secret, options);
    }
    verifyToken(token, secret, options) {
        return jwt.verify(token, secret, options);
    }
    createLoginCredentials({ payload, options, requiredToken }) {
        const signatures = this.getSignatureByTypeAndRole({ role: payload.role, both: true });
        let accessToken;
        let refreshToken;
        if (!signatures || typeof signatures !== 'object')
            throw new BadRequestException('Invalid signing configuration');
        const accessSecret = signatures.accessSignature;
        const refreshSecret = signatures.refreshSignature;
        switch (requiredToken) {
            case TOKEN_TYPES.ACCESS:
                accessToken = this.generateToken(payload, accessSecret, options.access);
                break;
            case TOKEN_TYPES.REFRESH:
                refreshToken = this.generateToken(payload, refreshSecret, options.refresh);
                break;
            default:
                accessToken = this.generateToken(payload, accessSecret, options.access);
                refreshToken = this.generateToken(payload, refreshSecret, options.refresh);
                break;
        }
        return { accessToken, refreshToken };
    }
    async decodeToken({ token, tokenType }) {
        const decoded = jwt.decode(token);
        if (!decoded || typeof decoded !== 'object' || !('role' in decoded)) {
            throw new BadRequestException('Invalid token payload');
        }
        const role = decoded.role;
        const signature = this.getSignatureByTypeAndRole({ role, tokenType });
        if (!signature || typeof signature !== 'string') {
            throw new BadRequestException('Invalid token signature');
        }
        const verified = this.verifyToken(token, signature);
        if (!verified || !verified._id) {
            throw new BadRequestException('Invalid token data');
        }
        const user = await UserRepository.findDocumentById(verified._id);
        return { user, decoded: verified };
    }
    detectSignatureByRole(role) {
        const secretsForRole = role === USER_ROLES.ADMIN ? jwtSecrets.admin : jwtSecrets.user;
        if (!secretsForRole)
            return null;
        return {
            accessSignature: secretsForRole.accessSignature ?? secretsForRole.acesssignnature ?? secretsForRole.accessSecret,
            refreshSignature: secretsForRole.refreshSignature ?? secretsForRole.refreshsignnature ?? secretsForRole.refreshnature,
            accessExpiresIn: secretsForRole.accessExpiration,
            refreshExpiresIn: secretsForRole.refreshExpiration,
        };
    }
    getSignatureByTypeAndRole({ role, tokenType, both = false }) {
        const signatures = this.detectSignatureByRole(role);
        if (!signatures)
            throw new BadRequestException('Signing configuration not found');
        if (both)
            return signatures;
        if (tokenType === TOKEN_TYPES.ACCESS)
            return signatures.accessSignature;
        if (tokenType === TOKEN_TYPES.REFRESH)
            return signatures.refreshSignature;
        throw new BadRequestException('Invalid token type');
    }
}
export default new TokenService();
//# sourceMappingURL=token.service.js.map