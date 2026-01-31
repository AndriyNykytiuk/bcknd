import Event from '../models/Event.js';
import { Op } from 'sequelize';

// Create event
export const createEvent = async (req, res) => {
    try {
        const { title, description, date, location } = req.body;
        const photos = req.files ? req.files.map(file => `/uploads/${file.filename}`) : [];

        const event = await Event.create({
            title,
            description,
            date,
            location,
            photos
        });

        res.status(201).json({
            success: true,
            message: 'Подію успішно створено',
            data: event
        });
    } catch (error) {
        console.error('Create event error:', error);
        res.status(500).json({
            success: false,
            message: 'Помилка при створенні події'
        });
    }
};

// Get all events
export const getAllEvents = async (req, res) => {
    try {
        const { filter } = req.query; // filter: 'upcoming', 'past', or undefined (all)

        const where = {};
        const now = new Date();

        if (filter === 'upcoming') {
            // Майбутні події (дата >= сьогодні)
            where.date = {
                [Op.gte]: now
            };
        } else if (filter === 'past') {
            // Минулі події (дата < сьогодні)
            where.date = {
                [Op.lt]: now
            };
        }

        const events = await Event.findAll({
            where,
            order: [['date', filter === 'past' ? 'DESC' : 'ASC']]
        });

        res.json({
            success: true,
            data: events,
            count: events.length
        });
    } catch (error) {
        console.error('Get all events error:', error);
        res.status(500).json({
            success: false,
            message: 'Помилка при отриманні подій'
        });
    }
};

// Get upcoming events (заплановані події)
export const getUpcomingEvents = async (req, res) => {
    try {
        const now = new Date();

        const events = await Event.findAll({
            where: {
                date: {
                    [Op.gte]: now
                }
            },
            order: [['date', 'ASC']]
        });

        res.json({
            success: true,
            data: events,
            count: events.length,
            message: 'Заплановані події'
        });
    } catch (error) {
        console.error('Get upcoming events error:', error);
        res.status(500).json({
            success: false,
            message: 'Помилка при отриманні запланованих подій'
        });
    }
};

// Get past events (події що відбулися)
export const getPastEvents = async (req, res) => {
    try {
        const now = new Date();

        const events = await Event.findAll({
            where: {
                date: {
                    [Op.lt]: now
                }
            },
            order: [['date', 'DESC']]
        });

        res.json({
            success: true,
            data: events,
            count: events.length,
            message: 'Події що відбулися'
        });
    } catch (error) {
        console.error('Get past events error:', error);
        res.status(500).json({
            success: false,
            message: 'Помилка при отриманні минулих подій'
        });
    }
};

// Get single event
export const getEventById = async (req, res) => {
    try {
        const { id } = req.params;

        const event = await Event.findByPk(id);

        if (!event) {
            return res.status(404).json({
                success: false,
                message: 'Подію не знайдено'
            });
        }

        res.json({
            success: true,
            data: event
        });
    } catch (error) {
        console.error('Get event by id error:', error);
        res.status(500).json({
            success: false,
            message: 'Помилка при отриманні події'
        });
    }
};

// Update event
export const updateEvent = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, date, location } = req.body;

        const event = await Event.findByPk(id);

        if (!event) {
            return res.status(404).json({
                success: false,
                message: 'Подію не знайдено'
            });
        }

        const photos = req.files && req.files.length > 0
            ? req.files.map(file => `/uploads/${file.filename}`)
            : event.photos;

        await event.update({
            title: title || event.title,
            description: description || event.description,
            date: date || event.date,
            location: location !== undefined ? location : event.location,
            photos
        });

        res.json({
            success: true,
            message: 'Подію успішно оновлено',
            data: event
        });
    } catch (error) {
        console.error('Update event error:', error);
        res.status(500).json({
            success: false,
            message: 'Помилка при оновленні події'
        });
    }
};

// Delete event
export const deleteEvent = async (req, res) => {
    try {
        const { id } = req.params;

        const event = await Event.findByPk(id);

        if (!event) {
            return res.status(404).json({
                success: false,
                message: 'Подію не знайдено'
            });
        }

        await event.destroy();

        res.json({
            success: true,
            message: 'Подію успішно видалено'
        });
    } catch (error) {
        console.error('Delete event error:', error);
        res.status(500).json({
            success: false,
            message: 'Помилка при видаленні події'
        });
    }
};
