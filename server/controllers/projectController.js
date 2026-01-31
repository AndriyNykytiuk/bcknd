import Project from '../models/Project.js';

// Create project
export const createProject = async (req, res) => {
    try {
        const { title, description, status } = req.body;
        const photos = req.files ? req.files.map(file => `/uploads/${file.filename}`) : [];

        const project = await Project.create({
            title,
            description,
            photos,
            status: status || 'active'
        });

        res.status(201).json({
            success: true,
            message: 'Проект успішно створено',
            data: project
        });
    } catch (error) {
        console.error('Create project error:', error);
        res.status(500).json({
            success: false,
            message: 'Помилка при створенні проекту'
        });
    }
};

// Get all projects
export const getAllProjects = async (req, res) => {
    try {
        const { status } = req.query;

        const where = {};
        if (status) {
            where.status = status;
        }

        const projects = await Project.findAll({
            where,
            order: [['createdAt', 'DESC']]
        });

        res.json({
            success: true,
            data: projects
        });
    } catch (error) {
        console.error('Get all projects error:', error);
        res.status(500).json({
            success: false,
            message: 'Помилка при отриманні проектів'
        });
    }
};

// Get single project
export const getProjectById = async (req, res) => {
    try {
        const { id } = req.params;

        const project = await Project.findByPk(id);

        if (!project) {
            return res.status(404).json({
                success: false,
                message: 'Проект не знайдено'
            });
        }

        res.json({
            success: true,
            data: project
        });
    } catch (error) {
        console.error('Get project by id error:', error);
        res.status(500).json({
            success: false,
            message: 'Помилка при отриманні проекту'
        });
    }
};

// Update project
export const updateProject = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, status } = req.body;

        const project = await Project.findByPk(id);

        if (!project) {
            return res.status(404).json({
                success: false,
                message: 'Проект не знайдено'
            });
        }

        const photos = req.files && req.files.length > 0
            ? req.files.map(file => `/uploads/${file.filename}`)
            : project.photos;

        await project.update({
            title: title || project.title,
            description: description || project.description,
            photos,
            status: status || project.status
        });

        res.json({
            success: true,
            message: 'Проект успішно оновлено',
            data: project
        });
    } catch (error) {
        console.error('Update project error:', error);
        res.status(500).json({
            success: false,
            message: 'Помилка при оновленні проекту'
        });
    }
};

// Delete project
export const deleteProject = async (req, res) => {
    try {
        const { id } = req.params;

        const project = await Project.findByPk(id);

        if (!project) {
            return res.status(404).json({
                success: false,
                message: 'Проект не знайдено'
            });
        }

        await project.destroy();

        res.json({
            success: true,
            message: 'Проект успішно видалено'
        });
    } catch (error) {
        console.error('Delete project error:', error);
        res.status(500).json({
            success: false,
            message: 'Помилка при видаленні проекту'
        });
    }
};
