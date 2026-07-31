declare const envconfig: {
    app: {
        port: number;
        NodeEnv: string;
    };
    database: {
        MONGO_URI: string;
    };
    encryption: {
        ENCRYPTION_KEY: string;
        IV_LENGTH: string;
    };
    jwt: {
        user: {
            accessSignature: string;
            accessExpiration: string;
            refreshSignature: string;
            refreshExpiration: string;
        };
        admin: {
            accessSignature: string;
            accessExpiration: string;
            refreshSignature: string;
            refreshExpiration: string;
        };
    };
    cross: {};
};
export default envconfig;
//# sourceMappingURL=env.config.d.ts.map