const Trucking = require("../database/models/Trucking");
const Economy = require("../database/models/Economy");

async function weeklyReward(guildId) {

    const top = await Trucking.aggregate([
        { $match: { guildId } },
        { $group: { _id: "$userId", total: { $sum: 1 } } },
        { $sort: { total: -1 } },
        { $limit: 1 }
    ]);

    if (!top.length) return;

    await Economy.findOneAndUpdate(
        { guildId, userId: top[0]._id },
        { $inc: { balance: 50000 } }
    );
}

module.exports = { weeklyReward };
