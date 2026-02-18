const DiceGame = require("../database/models/DiceGame");
const Dice = require("../database/models/Dice");
const embed = require("../utils/embed");

async function openTable(interaction) {
    await DiceGame.findOneAndUpdate(
        { guildId: interaction.guild.id },
        { players: [], active: true },
        { upsert: true }
    );

    interaction.reply({
        embeds: [embed("🎲 Zar Masası Açıldı",
            "Oyuncular `/katıl` komutu ile masaya katılabilir.")]
    });
}

async function joinTable(interaction) {
    const game = await DiceGame.findOne({ guildId: interaction.guild.id });

    if (!game || !game.active)
        return interaction.reply("❌ Aktif masa yok.");

    if (game.players.includes(interaction.user.id))
        return interaction.reply("❌ Zaten katıldınız.");

    game.players.push(interaction.user.id);
    await game.save();

    interaction.reply("✅ Masaya katıldınız.");
}

async function startGame(interaction) {
    const game = await DiceGame.findOne({ guildId: interaction.guild.id });
    if (!game.players.length)
        return interaction.reply("❌ Oyuncu yok.");

    let results = [];

    for (const id of game.players) {
        const roll = Math.floor(Math.random() * 6) + 1;
        results.push({ id, roll });
    }

    results.sort((a, b) => b.roll - a.roll);
    const winner = results[0];

    game.active = false;
    await game.save();

    interaction.reply({
        embeds: [embed("🎲 Oyun Sonucu",
            results.map(r => `<@${r.id}>: 🎲 ${r.roll}`).join("\n") +
            `\n\n🏆 Kazanan: <@${winner.id}>`)]
    });
}

module.exports = { openTable, joinTable, startGame };
