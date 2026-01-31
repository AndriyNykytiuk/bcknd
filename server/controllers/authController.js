import Admin from '../models/Admin.js';
import { generateToken } from '../utils/jwt.js';

// Register new admin
export const register = async (req, res) => {
    try {
        const { email, password, name } = req.body;

        // Validate input
        if (!email || !password || !name) {
            return res.status(400).json({
                success: false,
                message: 'Будь ласка, заповніть всі поля'
            });
        }

        // Check if admin already exists
        const existingAdmin = await Admin.findOne({ where: { email } });
        if (existingAdmin) {
            return res.status(400).json({
                success: false,
                message: 'Адміністратор з таким email вже існує'
            });
        }

        // Create admin
        const admin = await Admin.create({ email, password, name });

        // Generate token
        const token = generateToken({ id: admin.id, email: admin.email });

        res.status(201).json({
            success: true,
            message: 'Адміністратора успішно створено',
            data: {
                admin: {
                    id: admin.id,
                    email: admin.email,
                    name: admin.name
                },
                token
            }
        });
    } catch (error) {
        console.error('Register error:', error);
        res.status(500).json({
            success: false,
            message: 'Помилка при реєстрації'
        });
    }
};

// Login admin
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validate input
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Будь ласка, введіть email та пароль'
            });
        }

        // Find admin
        const admin = await Admin.findOne({ where: { email } });
        if (!admin) {
            return res.status(401).json({
                success: false,
                message: 'Невірний email або пароль'
            });
        }

        // Check password
        const isPasswordValid = await admin.comparePassword(password);
        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: 'Невірний email або пароль'
            });
        }

        // Generate token
        const token = generateToken({ id: admin.id, email: admin.email });

        res.json({
            success: true,
            message: 'Успішний вхід',
            data: {
                admin: {
                    id: admin.id,
                    email: admin.email,
                    name: admin.name
                },
                token
            }
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({
            success: false,
            message: 'Помилка при вході'
        });
    }
};

// Get current admin profile
export const getProfile = async (req, res) => {
    try {
        res.json({
            success: true,
            data: {
                admin: req.admin
            }
        });
    } catch (error) {
        console.error('Get profile error:', error);
        res.status(500).json({
            success: false,
            message: 'Помилка при отриманні профілю'
        });
    }
};
