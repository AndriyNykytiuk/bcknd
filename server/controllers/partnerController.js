import Partner from '../models/Partner.js';

// Create partner
export const createPartner = async (req, res) => {
    try {
        const { name, website, description } = req.body;
        const logo = req.file ? `/uploads/${req.file.filename}` : null;

        const partner = await Partner.create({
            name,
            logo,
            website,
            description
        });

        res.status(201).json({
            success: true,
            message: 'Партнера успішно додано',
            data: partner
        });
    } catch (error) {
        console.error('Create partner error:', error);
        res.status(500).json({
            success: false,
            message: 'Помилка при додаванні партнера'
        });
    }
};

// Get all partners
export const getAllPartners = async (req, res) => {
    try {
        const partners = await Partner.findAll({
            order: [['createdAt', 'DESC']]
        });

        res.json({
            success: true,
            data: partners
        });
    } catch (error) {
        console.error('Get all partners error:', error);
        res.status(500).json({
            success: false,
            message: 'Помилка при отриманні партнерів'
        });
    }
};

// Get single partner
export const getPartnerById = async (req, res) => {
    try {
        const { id } = req.params;

        const partner = await Partner.findByPk(id);

        if (!partner) {
            return res.status(404).json({
                success: false,
                message: 'Партнера не знайдено'
            });
        }

        res.json({
            success: true,
            data: partner
        });
    } catch (error) {
        console.error('Get partner by id error:', error);
        res.status(500).json({
            success: false,
            message: 'Помилка при отриманні партнера'
        });
    }
};

// Update partner
export const updatePartner = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, website, description } = req.body;

        const partner = await Partner.findByPk(id);

        if (!partner) {
            return res.status(404).json({
                success: false,
                message: 'Партнера не знайдено'
            });
        }

        const logo = req.file ? `/uploads/${req.file.filename}` : partner.logo;

        await partner.update({
            name: name || partner.name,
            logo,
            website: website !== undefined ? website : partner.website,
            description: description !== undefined ? description : partner.description
        });

        res.json({
            success: true,
            message: 'Партнера успішно оновлено',
            data: partner
        });
    } catch (error) {
        console.error('Update partner error:', error);
        res.status(500).json({
            success: false,
            message: 'Помилка при оновленні партнера'
        });
    }
};

// Delete partner
export const deletePartner = async (req, res) => {
    try {
        const { id } = req.params;

        const partner = await Partner.findByPk(id);

        if (!partner) {
            return res.status(404).json({
                success: false,
                message: 'Партнера не знайдено'
            });
        }

        await partner.destroy();

        res.json({
            success: true,
            message: 'Партнера успішно видалено'
        });
    } catch (error) {
        console.error('Delete partner error:', error);
        res.status(500).json({
            success: false,
            message: 'Помилка при видаленні партнера'
        });
    }
};
