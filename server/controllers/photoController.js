import Photo from '../models/Photo.js';

// Upload photo
export const uploadPhoto = async (req, res) => {
    try {
        const { description, category } = req.body;

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'Будь ласка, завантажте фото'
            });
        }

        const url = `/uploads/${req.file.filename}`;

        const photo = await Photo.create({
            url,
            description,
            category
        });

        res.status(201).json({
            success: true,
            message: 'Фото успішно завантажено',
            data: photo
        });
    } catch (error) {
        console.error('Upload photo error:', error);
        res.status(500).json({
            success: false,
            message: 'Помилка при завантаженні фото'
        });
    }
};

// Get all photos
export const getAllPhotos = async (req, res) => {
    try {
        const { category } = req.query;

        const where = {};
        if (category) {
            where.category = category;
        }

        const photos = await Photo.findAll({
            where,
            order: [['createdAt', 'DESC']]
        });

        res.json({
            success: true,
            data: photos
        });
    } catch (error) {
        console.error('Get all photos error:', error);
        res.status(500).json({
            success: false,
            message: 'Помилка при отриманні фото'
        });
    }
};

// Get single photo
export const getPhotoById = async (req, res) => {
    try {
        const { id } = req.params;

        const photo = await Photo.findByPk(id);

        if (!photo) {
            return res.status(404).json({
                success: false,
                message: 'Фото не знайдено'
            });
        }

        res.json({
            success: true,
            data: photo
        });
    } catch (error) {
        console.error('Get photo by id error:', error);
        res.status(500).json({
            success: false,
            message: 'Помилка при отриманні фото'
        });
    }
};

// Update photo
export const updatePhoto = async (req, res) => {
    try {
        const { id } = req.params;
        const { description, category } = req.body;

        const photo = await Photo.findByPk(id);

        if (!photo) {
            return res.status(404).json({
                success: false,
                message: 'Фото не знайдено'
            });
        }

        await photo.update({
            description: description !== undefined ? description : photo.description,
            category: category !== undefined ? category : photo.category
        });

        res.json({
            success: true,
            message: 'Фото успішно оновлено',
            data: photo
        });
    } catch (error) {
        console.error('Update photo error:', error);
        res.status(500).json({
            success: false,
            message: 'Помилка при оновленні фото'
        });
    }
};

// Delete photo
export const deletePhoto = async (req, res) => {
    try {
        const { id } = req.params;

        const photo = await Photo.findByPk(id);

        if (!photo) {
            return res.status(404).json({
                success: false,
                message: 'Фото не знайдено'
            });
        }

        await photo.destroy();

        res.json({
            success: true,
            message: 'Фото успішно видалено'
        });
    } catch (error) {
        console.error('Delete photo error:', error);
        res.status(500).json({
            success: false,
            message: 'Помилка при видаленні фото'
        });
    }
};
