const Trucking = require("../database/models/Trucking");
const Economy = require("../database/models/Economy");
const embed = require("../utils/embed");

const TIR_CHANNEL_ID = "KANAL_ID";

async function handleTrucking(message) {
    if (message.channel.id !== TIR_CHANNEL_ID) return;
    if (!message.attachments.size) return;

    await Trucking.create({
        guildId: message.guild.id,
        userId: message.author.id,
        messageId: message.id,
        createdAt: new Date()
    });

    await Economy.findOneAndUpdate(
        { guildId: message.guild.id, userId: message.author.id },
        { $inc: { balance: 5000 } },
        { upsert: true }
    );

    message.reply("🚛 Tırcılık kaydı alındı. +1 xp kazandınız.");
}

async function truckingLeaderboard(interaction) {
    const data = await Trucking.aggregate([
        { $match: { guildId: interaction.guild.id } },
        { $group: { _id: "$userId", total: { $sum: 1 } } },
        { $sort: { total: -1 } },
        { $limit: 10 }
    ]);

    const list = data.map((u, i) =>
        `**${i + 1}.** <@${u._id}> - ${u.total} teslimat`
    ).join("\n");

    interaction.reply({
        embeds: [embed("🚛 Tırcılık Liderlik", list || "Veri bulunamadı.")]
    });
}

module.exports = { handleTrucking, truckingLeaderboard };
