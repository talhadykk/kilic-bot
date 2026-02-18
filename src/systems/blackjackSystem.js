const Economy = require("../database/models/Economy");
const embed = require("../utils/embed");

async function blackjack(interaction, bet) {
    if (bet <= 0) return interaction.reply("❌ Geçersiz bahis.");

    const player = Math.floor(Math.random() * 21) + 1;
    const dealer = Math.floor(Math.random() * 21) + 1;

    let result;

    if (player > 21) result = "lose";
    else if (dealer > 21 || player > dealer) result = "win";
    else result = "lose";

    const amount = result === "win" ? bet : -bet;

    await Economy.findOneAndUpdate(
        { guildId: interaction.guild.id, userId: interaction.user.id },
        { $inc: { balance: amount } },
        { upsert: true }
    );

    interaction.reply({
        embeds: [embed("🎰 Blackjack Sonuç",
            `Oyuncu: ${player}
Krupiye: ${dealer}

Sonuç: ${result === "win" ? "Kazandınız!" : "Kaybettiniz!"}`)]
    });
}

module.exports = { blackjack };
