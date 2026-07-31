import { type SignOptions, type VerifyOptions } from 'jsonwebtoken';
import { TOKEN_TYPES, USER_ROLES } from '../types/enum.types.js';
type JWTPayload = Record<string, any>;
export declare class TokenService {
    generateToken(payload: JWTPayload | string | Buffer, secret: string, options?: SignOptions): string;
    verifyToken<T = any>(token: string, secret: string, options?: VerifyOptions): T;
    createLoginCredentials({ payload, options, requiredToken }: {
        payload: JWTPayload;
        options: {
            access: SignOptions;
            refresh: SignOptions;
        };
        requiredToken?: TOKEN_TYPES;
    }): {
        accessToken: string | undefined;
        refreshToken: string | undefined;
    };
    decodeToken({ token, tokenType }: {
        token: string;
        tokenType: TOKEN_TYPES;
    }): Promise<{
        user: import("../types/interface.types.js").IUser | null;
        decoded: any;
    }>;
    private detectSignatureByRole;
    getSignatureByTypeAndRole({ role, tokenType, both }: {
        role: USER_ROLES;
        tokenType?: TOKEN_TYPES;
        both?: boolean;
    }): any;
}
declare const _default: TokenService;
export default _default;
//# sourceMappingURL=token.service.d.ts.map