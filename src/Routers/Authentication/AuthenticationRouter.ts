import { Router, Request, Response } from 'express';
import { generateToken } from './JwtUtils';
import { validateRegistration } from '../../Middlware/UserValidationMid';
import { UserService } from '../../DB_Service/Users/UserService';
import { logger } from '../../Utils/Logger';
import bcrypt from 'bcryptjs';

export const authRouter = Router();   

const userService = new UserService();

// רישום משתמש חדש
authRouter.post('/register', validateRegistration, async (req: Request, res: Response) => {
    const { name, userId, email, password, role } = req.body;
    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = await userService.registerUser(name, userId, email, hashedPassword, role);
        logger.info(`New user registered: ${name} with role: ${role}`);
        return res.status(201).json({ message: `User ${name} registered successfully` });
    } catch (error: any) {
        logger.error(`User registration failed: ${error.message}`);
        return res.status(400).json({ error: error.message });
    }
});

// התחברות משתמש קיים
authRouter.post('/login', async (req: Request, res: Response) => {
    const { name, email, password } = req.body;
    
    try {
        const user = await userService.authenticateUser(name, email, password);
        const token = generateToken(user.userId, user.role);
        logger.info(`User logged in: ${name}`);
        return res.status(200).json({ message: 'Login successful', token });
    } catch (error: any) {
        logger.error(`User login failed: ${error.message}`);
        return res.status(401).json({ error: error.message });
    }
});