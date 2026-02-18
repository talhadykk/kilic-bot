const VIP = require("../database/models/VIP");

async function isVIP(guildId, userId) {
    const vip = await VIP.findOne({ guildId, userId });
    if (!vip) return false;

    if (vip.expiresAt < new Date()) {
        await VIP.deleteOne({ guildId, userId });
        return false;
    }

    return true;
}

module.exports = { isVIP };
