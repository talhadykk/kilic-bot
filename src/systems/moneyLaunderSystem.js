const Economy = require("../database/models/Economy");
const rateLimit = require("../utils/rateLimiter");

async function launder(interaction, amount) {

    if (rateLimit(interaction.user.id, "launder", 86400))
        return interaction.reply("❌ 24 saat beklemelisiniz.");

    const clean = Math.floor(amount * 0.7);

    await Economy.findOneAndUpdate(
        { guildId: interaction.guild.id, userId: interaction.user.id },
        { $inc: { balance: clean } }
    );

    interaction.reply(`💰 ${clean}₺ temiz para hesabınıza aktarıldı.`);
}

module.exports = { launder };
