const { 
  ActionRowBuilder, 
  ButtonBuilder, 
  ButtonStyle 
} = require("discord.js");
const embed = require("../utils/embed");

const AUTHORIZED_RANKS = [
    "Suç Örgütü Sorumlusu II",
    "Suç Örgütü Sorumlusu III"
];

async function openPanel(interaction, userRank) {

    if (!AUTHORIZED_RANKS.includes(userRank))
        return interaction.reply({ 
            content: "❌ Bu paneli kullanma yetkiniz yok.", 
            ephemeral: true 
        });

    const row = new ActionRowBuilder().addComponents(
        new ButtonBuilder()
            .setCustomId("panel_rank")
            .setLabel("🎖️ Rütbe")
            .setStyle(ButtonStyle.Primary),

        new ButtonBuilder()
            .setCustomId("panel_economy")
            .setLabel("💰 Ekonomi")
            .setStyle(ButtonStyle.Success),

        new ButtonBuilder()
            .setCustomId("panel_logs")
            .setLabel("📊 Loglar")
            .setStyle(ButtonStyle.Secondary),

        new ButtonBuilder()
            .setCustomId("panel_vip")
            .setLabel("💎 VIP")
            .setStyle(ButtonStyle.Danger)
    );

    interaction.reply({
        embeds: [embed(
            "Merkezi Yönetim Paneli",
            "Sistemleri yönetmek için aşağıdaki butonları kullanınız."
        )],
        components: [row]
    });
}

module.exports = { openPanel };
