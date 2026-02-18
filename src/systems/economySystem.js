const Economy = require("../database/models/Economy");
const embed = require("../utils/embed");

async function getBalance(interaction, member) {
    const data = await Economy.findOne({
        guildId: interaction.guild.id,
        userId: member.id
    });

    return interaction.reply({
        embeds: [embed("Kılıç Puanı Bakiye",
            `💰 ${member} bakiyesi: **${data?.balance || 0} KP**`)]
    });
}

async function addBalance(guildId, userId, amount) {
    await Economy.findOneAndUpdate(
        { guildId, userId },
        { $inc: { balance: amount } },
        { upsert: true }
    );
}

module.exports = { getBalance, addBalance };
