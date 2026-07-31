import { config } from "dotenv";
import { access } from "node:fs";
config({
    path: [`.${process.env.NODE_ENV}.env`, `.env`]
});
const envconfig = {
    app: {
        port: Number(process.env.PORT ?? 3000),
        NodeEnv: process.env.NODE_ENV ?? 'dev'
    },
    database: {
        MONGO_URI: process.env.MONGO_URI ?? 'mongodb://localhost:27017/socialapp'
    },
    encryption: {
        ENCRYPTION_KEY: process.env.ENC_KEY ?? 'encryption_key_9834h3@',
        IV_LENGTH: process.env.EVC_IV_LENGTH ?? '16'
    },
    jwt: {
        user: {
            accessSignature: process.env.JWT_ACCESS_SECRET_USER ?? 'default_user_access_secret',
            accessExpiration: process.env.JWT_ACCESS_EXP_USER ?? '3600',
            refreshSignature: process.env.JWT_ACCESS_REFRESH_USER ?? 'default_user_refresh_secret',
            refreshExpiration: process.env.JWT_REFRESH_EXP_USER ?? '86400',
        },
        admin: {
            accessSignature: process.env.JWT_ACCESS_SECRET_ADMIN ?? 'default_admin_access_secret',
            accessExpiration: process.env.JWT_ACCESS_EXP_ADMIN ?? '3600',
            refreshSignature: process.env.JWT_ACCESS_REFRESH_ADMIN ?? 'default_admin_refresh_secret',
            refreshExpiration: process.env.JWT_REFRESH_EXP_ADMIN ?? '86400',
        }
    },
    cross: {}
};
export default envconfig;
//# sourceMappingURL=env.config.js.map