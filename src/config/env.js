const dotenv = require('dotenv');
dotenv.config();


const env = {
    port: process.env.PORT || 5000,

    db: {
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        server: process.env.DB_SERVER,
        database: process.env.DB_DATABASE
    },
    jwt: {
        secret: process.env.JWT_SECRET,
        expiresIn: process.env.JWT_EXPIRES_IN
    },

    nodeEnv: process.env.NODE_ENV
};

if(!env.jwt.secret){
    throw new Error("JWT_SECRETE is missing");
}

module.exports = env;