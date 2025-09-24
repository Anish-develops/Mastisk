const morgan = require('morgan');

// Morgan logger stream wrapper for future extensions
const logger = morgan('combined');

module.exports = logger;
