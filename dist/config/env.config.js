import { config } from "dotenv";
config({
    path: [`.${process.env.NODE_ENV}.env`, `.env`]
});
const envconfig = {
    app: {
        port: process.env.PORT ?? 3000,
        NodeEnv: process.env.NODE_ENV ?? 'dev'
    },
    database: {
        MONGO_URI: process.env.MONGO_URI ?? 'mongodb://localhost:27017/socialapp'
    }
};
export default envconfig;
//# sourceMappingURL=env.config.js.map