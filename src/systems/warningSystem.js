const Warning = require("../database/models/Warning");
const embed = require("../utils/embed");
const Economy = require("../database/models/Economy");

async function addWarning(interaction, member, reason) {
    await Warning.create({
        guildId: interaction.guild.id,
        userId: member.id,
        reason,
        issuedBy: interaction.user.id,
        issuedAt: new Date()
    });

    const count = await Warning.countDocuments({
        guildId: interaction.guild.id,
        userId: member.id
    });

    if (count >= 4) {
        await member.kick("4 Uyarı Limitine Ulaştı");
    }

    return interaction.reply({
        embeds: [embed("Uyarı Verildi",
            `${member} kullanıcısına uyarı verildi.
📌 Sebep: ${reason}
⚠️ Toplam Uyarı: ${count}`)]
    });
}

async function getWarnings(interaction, member) {
    const warnings = await Warning.find({
        guildId: interaction.guild.id,
        userId: member.id
    });

    if (!warnings.length)
        return interaction.reply({
            embeds: [embed("Uyarı Kaydı Yok",
                `${member} için uyarı kaydı bulunmamaktadır.`)]
        });

    const list = warnings.map((w, i) =>
        `**${i + 1}.** ${w.reason} (<@${w.issuedBy}>)`
    ).join("\n");

    return interaction.reply({
        embeds: [embed("Uyarı Geçmişi", list)]
    });
}

module.exports = { addWarning, getWarnings };
