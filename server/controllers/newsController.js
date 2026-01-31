import News from '../models/News.js';

// Create news
export const createNews = async (req, res) => {
    try {
        const { title, content, published } = req.body;

        // Get uploaded files
        const photos = req.files?.photos ? req.files.photos.map(file => `/uploads/${file.filename}`) : [];
        const videos = req.files?.videos ? req.files.videos.map(file => `/uploads/${file.filename}`) : [];

        const news = await News.create({
            title,
            content,
            photos,
            videos,
            published: published === 'true' || published === true
        });

        res.status(201).json({
            success: true,
            message: 'Новину успішно створено',
            data: news
        });
    } catch (error) {
        console.error('Create news error:', error);
        res.status(500).json({
            success: false,
            message: 'Помилка при створенні новини'
        });
    }
};

// Get all news
export const getAllNews = async (req, res) => {
    try {
        const { page = 1, limit = 10, published } = req.query;

        const where = {};
        if (published !== undefined) {
            where.published = published === 'true';
        }

        const offset = (page - 1) * limit;

        const { count, rows } = await News.findAndCountAll({
            where,
            limit: parseInt(limit),
            offset: parseInt(offset),
            order: [['createdAt', 'DESC']]
        });

        res.json({
            success: true,
            data: {
                news: rows,
                pagination: {
                    total: count,
                    page: parseInt(page),
                    limit: parseInt(limit),
                    totalPages: Math.ceil(count / limit)
                }
            }
        });
    } catch (error) {
        console.error('Get all news error:', error);
        res.status(500).json({
            success: false,
            message: 'Помилка при отриманні новин'
        });
    }
};

// Get single news
export const getNewsById = async (req, res) => {
    try {
        const { id } = req.params;

        const news = await News.findByPk(id);

        if (!news) {
            return res.status(404).json({
                success: false,
                message: 'Новину не знайдено'
            });
        }

        res.json({
            success: true,
            data: news
        });
    } catch (error) {
        console.error('Get news by id error:', error);
        res.status(500).json({
            success: false,
            message: 'Помилка при отриманні новини'
        });
    }
};

// Update news
export const updateNews = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, content, published } = req.body;

        const news = await News.findByPk(id);

        if (!news) {
            return res.status(404).json({
                success: false,
                message: 'Новину не знайдено'
            });
        }

        // Get uploaded files if any
        const photos = req.files?.photos ? req.files.photos.map(file => `/uploads/${file.filename}`) : news.photos;
        const videos = req.files?.videos ? req.files.videos.map(file => `/uploads/${file.filename}`) : news.videos;

        await news.update({
            title: title || news.title,
            content: content || news.content,
            photos,
            videos,
            published: published !== undefined ? (published === 'true' || published === true) : news.published
        });

        res.json({
            success: true,
            message: 'Новину успішно оновлено',
            data: news
        });
    } catch (error) {
        console.error('Update news error:', error);
        res.status(500).json({
            success: false,
            message: 'Помилка при оновленні новини'
        });
    }
};

// Delete news
export const deleteNews = async (req, res) => {
    try {
        const { id } = req.params;

        const news = await News.findByPk(id);

        if (!news) {
            return res.status(404).json({
                success: false,
                message: 'Новину не знайдено'
            });
        }

        await news.destroy();

        res.json({
            success: true,
            message: 'Новину успішно видалено'
        });
    } catch (error) {
        console.error('Delete news error:', error);
        res.status(500).json({
            success: false,
            message: 'Помилка при видаленні новини'
        });
    }
};
