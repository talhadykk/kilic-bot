const cron = require("node-cron");
const { weeklyReward } = require("../systems/weeklyRewardSystem");

function startScheduler(guildId) {
    cron.schedule("0 0 * * 0", () => {
        weeklyReward(guildId);
    });
}

module.exports = startScheduler;
