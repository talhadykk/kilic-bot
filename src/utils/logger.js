const Log = require("../database/models/Log");

async function log(guildId, type, userId, action) {
    await Log.create({
        guildId,
        type,
        userId,
        action,
        createdAt: new Date()
    });
}

module.exports = log;
