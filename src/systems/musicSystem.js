const { 
  joinVoiceChannel, 
  createAudioPlayer, 
  createAudioResource, 
  AudioPlayerStatus 
} = require("@discordjs/voice");
const play = require("play-dl");
const { ActionRowBuilder, ButtonBuilder, ButtonStyle } = require("discord.js");

const queues = new Map();

async function playMusic(interaction, url) {
    const channel = interaction.member.voice.channel;
    if (!channel)
        return interaction.reply("❌ Ses kanalında değilsiniz.");

    const connection = joinVoiceChannel({
        channelId: channel.id,
        guildId: interaction.guild.id,
        adapterCreator: interaction.guild.voiceAdapterCreator
    });

    const stream = await play.stream(url);
    const resource = createAudioResource(stream.stream, { inputType: stream.type });

    let player = createAudioPlayer();
    connection.subscribe(player);
    player.play(resource);

    queues.set(interaction.guild.id, { player, connection });

    const row = new ActionRowBuilder().addComponents(
        new ButtonBuilder().setCustomId("pause").setLabel("⏸️").setStyle(ButtonStyle.Primary),
        new ButtonBuilder().setCustomId("resume").setLabel("▶️").setStyle(ButtonStyle.Success),
        new ButtonBuilder().setCustomId("stop").setLabel("⛔").setStyle(ButtonStyle.Danger)
    );

    interaction.reply({ content: "🎵 Müzik başlatıldı.", components: [row] });
}

module.exports = { playMusic, queues };
