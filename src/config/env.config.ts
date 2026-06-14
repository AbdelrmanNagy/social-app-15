import{config}from "dotenv";
import { access } from "node:fs";
config({
    path:[`.${process.env.NODE_ENV}.env`,`.env`]
})




const envconfig={
    app:{
        port:process.env.PORT ?? 3000,
        NodeEnv:process.env.NODE_ENV ?? 'dev'
    },
    database:{
        MONGO_URI:process.env.MONGO_URI ?? 'mongodb://localhost:27017/socialapp'

    },
    encryption:{
        ENCRYPTION_KEY:process.env.ENC_KEY??'encryption_key_9834h3@',
        IV_LENTH:process.env.EVC_IV_LENGTH
    },
    jwt:{
        user:
        {acesssignnature:process.env.JWT_ACCESS_SECRET_USER,
            accessExpiration:process.env.JWT_ACCESS_EXP_USER,


           refreshnature:process.env.JWT_ACCESS_REFRESH_USER,
           refreshExpiration:process.env.JWT_REFRESH_EXP_USER,


        },
        admin:
        {
            acesssignnature:process.env.JWT_ACCESS_SECRET_ADMIN,
            accessExpiration:process.env.JWT_ACCESS_EXP_ADMIN,






           refreshsignnature:process.env.JWT_ACCESS_REFRESH_ADMIN,
           refreshExpiration:process.env.JWT_REFRESH_EXP_ADMIN,


        }
    },
    cross:
    {

    }
}

export default envconfig