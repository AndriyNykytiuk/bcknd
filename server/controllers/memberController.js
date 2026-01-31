import Member from '../models/Member.js';

// Create member
export const createMember = async (req, res) => {
    try {
        const { name, position, bio, order } = req.body;
        const photo = req.file ? `/uploads/${req.file.filename}` : null;

        const member = await Member.create({
            name,
            position,
            bio,
            photo,
            order: order || 0
        });

        res.status(201).json({
            success: true,
            message: 'Члена організації успішно додано',
            data: member
        });
    } catch (error) {
        console.error('Create member error:', error);
        res.status(500).json({
            success: false,
            message: 'Помилка при додаванні члена організації'
        });
    }
};

// Get all members
export const getAllMembers = async (req, res) => {
    try {
        const members = await Member.findAll({
            order: [['order', 'ASC'], ['createdAt', 'DESC']]
        });

        res.json({
            success: true,
            data: members
        });
    } catch (error) {
        console.error('Get all members error:', error);
        res.status(500).json({
            success: false,
            message: 'Помилка при отриманні членів організації'
        });
    }
};

// Get single member
export const getMemberById = async (req, res) => {
    try {
        const { id } = req.params;

        const member = await Member.findByPk(id);

        if (!member) {
            return res.status(404).json({
                success: false,
                message: 'Члена організації не знайдено'
            });
        }

        res.json({
            success: true,
            data: member
        });
    } catch (error) {
        console.error('Get member by id error:', error);
        res.status(500).json({
            success: false,
            message: 'Помилка при отриманні члена організації'
        });
    }
};

// Update member
export const updateMember = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, position, bio, order } = req.body;

        const member = await Member.findByPk(id);

        if (!member) {
            return res.status(404).json({
                success: false,
                message: 'Члена організації не знайдено'
            });
        }

        const photo = req.file ? `/uploads/${req.file.filename}` : member.photo;

        await member.update({
            name: name || member.name,
            position: position || member.position,
            bio: bio !== undefined ? bio : member.bio,
            photo,
            order: order !== undefined ? order : member.order
        });

        res.json({
            success: true,
            message: 'Члена організації успішно оновлено',
            data: member
        });
    } catch (error) {
        console.error('Update member error:', error);
        res.status(500).json({
            success: false,
            message: 'Помилка при оновленні члена організації'
        });
    }
};

// Delete member
export const deleteMember = async (req, res) => {
    try {
        const { id } = req.params;

        const member = await Member.findByPk(id);

        if (!member) {
            return res.status(404).json({
                success: false,
                message: 'Члена організації не знайдено'
            });
        }

        await member.destroy();

        res.json({
            success: true,
            message: 'Члена організації успішно видалено'
        });
    } catch (error) {
        console.error('Delete member error:', error);
        res.status(500).json({
            success: false,
            message: 'Помилка при видаленні члена організації'
        });
    }
};
