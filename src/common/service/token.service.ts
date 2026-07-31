import jwt, { type SignOptions, type VerifyOptions } from 'jsonwebtoken'
import { envconfig } from '../../config/index.js'
import { BadRequestException } from '../Utils/index.js'
import UserRepository from '../../DB/repository/user.repo.js'
import { TOKEN_TYPES, USER_ROLES } from '../types/enum.types.js'

const jwtSecrets = envconfig.jwt || {}

type JWTPayload = Record<string, any>

export class TokenService {
    generateToken(payload: JWTPayload | string | Buffer, secret: string, options?: SignOptions) {
        return jwt.sign(payload as any, secret, options)
    }

    verifyToken<T = any>(token: string, secret: string, options?: VerifyOptions): T {
        return jwt.verify(token, secret, options) as T
    }

    createLoginCredentials({ payload, options, requiredToken }: { payload: JWTPayload, options: { access: SignOptions, refresh: SignOptions }, requiredToken?: TOKEN_TYPES }) {
        const signatures = this.getSignatureByTypeAndRole({ role: payload.role, both: true })

        let accessToken: string | undefined
        let refreshToken: string | undefined

        if (!signatures || typeof signatures !== 'object') throw new BadRequestException('Invalid signing configuration')

        const accessSecret = (signatures as any).accessSignature
        const refreshSecret = (signatures as any).refreshSignature

        switch (requiredToken) {
            case TOKEN_TYPES.ACCESS:
                accessToken = this.generateToken(payload, accessSecret, options.access)
                break
            case TOKEN_TYPES.REFRESH:
                refreshToken = this.generateToken(payload, refreshSecret, options.refresh)
                break
            default:
                accessToken = this.generateToken(payload, accessSecret, options.access)
                refreshToken = this.generateToken(payload, refreshSecret, options.refresh)
                break
        }

        return { accessToken, refreshToken }
    }

    async decodeToken({ token, tokenType }: { token: string, tokenType: TOKEN_TYPES }) {
        const decoded = jwt.decode(token)

        if (!decoded || typeof decoded !== 'object' || !('role' in decoded)) {
            throw new BadRequestException('Invalid token payload')
        }

        const role = (decoded as any).role as USER_ROLES
        const signature = this.getSignatureByTypeAndRole({ role, tokenType })

        if (!signature || typeof signature !== 'string') {
            throw new BadRequestException('Invalid token signature')
        }

        const verified = this.verifyToken<any>(token, signature)

        if (!verified || !verified._id) {
            throw new BadRequestException('Invalid token data')
        }

        const user = await UserRepository.findDocumentById(verified._id)

        return { user, decoded: verified }
    }

    private detectSignatureByRole(role: USER_ROLES) {
        const secretsForRole = role === USER_ROLES.ADMIN ? jwtSecrets.admin : jwtSecrets.user

        if (!secretsForRole) return null

        return {
            accessSignature: (secretsForRole as any).accessSignature ?? (secretsForRole as any).acesssignnature ?? (secretsForRole as any).accessSecret,
            refreshSignature: (secretsForRole as any).refreshSignature ?? (secretsForRole as any).refreshsignnature ?? (secretsForRole as any).refreshnature,
            accessExpiresIn: (secretsForRole as any).accessExpiration,
            refreshExpiresIn: (secretsForRole as any).refreshExpiration,
        }
    }

    getSignatureByTypeAndRole({ role, tokenType, both = false }: { role: USER_ROLES, tokenType?: TOKEN_TYPES, both?: boolean }) {
        const signatures = this.detectSignatureByRole(role)

        if (!signatures) throw new BadRequestException('Signing configuration not found')

        if (both) return signatures

        if (tokenType === TOKEN_TYPES.ACCESS) return (signatures as any).accessSignature
        if (tokenType === TOKEN_TYPES.REFRESH) return (signatures as any).refreshSignature

        throw new BadRequestException('Invalid token type')
    }
}

export default new TokenService()