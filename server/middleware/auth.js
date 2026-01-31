import { verifyToken } from '../utils/jwt.js';
import Admin from '../models/Admin.js';

export const authenticate = async (req, res, next) => {
    try {
        // Get token from header
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                success: false,
                message: 'Немає токену авторизації'
            });
        }

        const token = authHeader.substring(7); // Remove 'Bearer ' prefix

        // Verify token
        const decoded = verifyToken(token);

        if (!decoded) {
            return res.status(401).json({
                success: false,
                message: 'Невалідний або прострочений токен'
            });
        }

        // Get admin from database
        const admin = await Admin.findByPk(decoded.id, {
            attributes: { exclude: ['password'] }
        });

        if (!admin) {
            return res.status(401).json({
                success: false,
                message: 'Адміністратора не знайдено'
            });
        }

        // Attach admin to request
        req.admin = admin;
        next();
    } catch (error) {
        console.error('Auth middleware error:', error);
        return res.status(500).json({
            success: false,
            message: 'Помилка авторизації'
        });
    }
};
