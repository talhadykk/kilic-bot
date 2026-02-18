const Rank = require("../database/models/Rank");
const embed = require("../utils/embed");

const ranks = [
    "Koruma I",
    "Koruma II",
    "Koruma III",
    "Tetikçi",
    "Baş Tetikçi",
    "Baş Koruma",
    "Suç Örgütü Sorumlusu I",
    "Suç Örgütü Sorumlusu II",
    "Suç Örgütü Sorumlusu III"
];

async function promote(interaction, member) {
    let data = await Rank.findOne({
        guildId: interaction.guild.id,
        userId: member.id
    });

    let level = data ? data.level + 1 : 1;

    if (level > ranks.length)
        return interaction.reply({
            embeds: [embed("Maksimum Rütbe",
                `${member} zaten en yüksek rütbede.`)],
            ephemeral: true
        });

    await Rank.findOneAndUpdate(
        { guildId: interaction.guild.id, userId: member.id },
        {
            level,
            name: ranks[level - 1],
            assignedBy: interaction.user.id,
            assignedAt: new Date()
        },
        { upsert: true }
    );

    return interaction.reply({
        embeds: [embed("Rütbe Yükseltildi",
            `${member} yeni rütbe: **${ranks[level - 1]}**`)]
    });
}

module.exports = { promote, ranks };
