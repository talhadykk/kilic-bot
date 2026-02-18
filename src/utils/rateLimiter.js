const cooldowns = new Map();

function rateLimit(userId, command, time = 5) {
    const key = `${userId}_${command}`;
    const now = Date.now();

    if (cooldowns.has(key)) {
        const expire = cooldowns.get(key);
        if (now < expire) return true;
    }

    cooldowns.set(key, now + time * 1000);
    return false;
}

module.exports = rateLimit;
