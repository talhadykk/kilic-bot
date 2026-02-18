const { EmbedBuilder } = require("discord.js");

module.exports = (title, description, user = null) => {
    const embed = new EmbedBuilder()
        .setColor("#8B0000")
        .setAuthor({ name: "KILIÇ AİLESİ YÖNETİM SİSTEMİ" })
        .setTitle(`🗡️ ${title}`)
        .setDescription(description)
        .setFooter({ text: "Kılıç Ailesi • Disiplin • Sadakat • Güç" })
        .setTimestamp();

    if (user) embed.setThumbnail(user.displayAvatarURL());

    return embed;
};
