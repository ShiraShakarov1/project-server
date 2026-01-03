import jwt, { JwtPayload } from 'jsonwebtoken';
import { logger } from '../../Utils/Logger';

const SECRET_KEY = "my_secret_key";
//crypto - אתגר יצירת מידע מוגן
// export const generateToken = (userId: string, role: string) => {
//     const payload = { userId, role };
//     const token = crypto.sign(payload, SECRET_KEY, { expiresIn: '100d' });
//     return token;
// };

export const generateToken = (userId: string, role: string) => {
    logger.info(`Generating token for userId: ${userId}, role: ${role}`);
    return jwt.sign({ userId, role }, SECRET_KEY, { expiresIn: '100d' });
};

// פונקציה לבדיקת הטוקן ב-Middleware
export const verifyToken = (token: string) => {
    try {
        return jwt.verify(token, SECRET_KEY);
    } catch (error) {
        logger.error(`Token verification failed: ${error}`);
        throw new Error("Invalid Token");
    }
};