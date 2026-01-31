import sequelize from '../config/database.js';
import Admin from './Admin.js';
import News from './News.js';
import Member from './Member.js';
import Partner from './Partner.js';
import Project from './Project.js';
import Event from './Event.js';
import Photo from './Photo.js';

const models = {
    Admin,
    News,
    Member,
    Partner,
    Project,
    Event,
    Photo
};

// Define associations here if needed
// Example: News.belongsTo(Admin);

export { sequelize };
export default models;
