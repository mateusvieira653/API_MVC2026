const sequelize = require('../config/database');
const user = require('./user');
sequelize.sync();
module.exports = {
    sequelize,
    user
}
