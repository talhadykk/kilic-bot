const Trucking = require("../database/models/Trucking");
const Economy = require("../database/models/Economy");
const Rank = require("../database/models/Rank");
const { ranks } = require("./rankSystem");

async function checkAutoPromotion(guildId, userId) {

    const truckingCount = await Trucking.countDocuments({ guildId, userId });
    const economy = await Economy.findOne({ guildId, userId });

    if (!economy) return;

    const data = await Rank.findOne({ guildId, userId });
    let level = data ? data.level : 1;

    if (truckingCount >= 20 || economy.balance >= 200000) {
        if (level < ranks.length) {
            await Rank.findOneAndUpdate(
                { guildId, userId },
                { level: level + 1, name: ranks[level] },
                { upsert: true }
            );
        }
    }
}

module.exports = { checkAutoPromotion };
