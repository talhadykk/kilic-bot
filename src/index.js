require("dotenv").config();
const { 
  Client, 
  GatewayIntentBits, 
  REST, 
  Routes, 
  SlashCommandBuilder 
} = require("discord.js");
const { MongoClient } = require("mongodb");

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

// ===== SLASH KOMUT =====
const commands = [
  new SlashCommandBuilder()
    .setName("ping")
    .setDescription("Bot gecikmesini gösterir")
    .toJSON()
];

// ===== BAŞLAT =====
async function start() {
  try {

    // Mongo
    const mongo = new MongoClient(process.env.MONGO_URI);
    await mongo.connect();
    console.log("✅ MongoDB bağlandı");

    // Slash Register
    const rest = new REST({ version: "10" }).setToken(process.env.DISCORD_TOKEN);

    await rest.put(
      Routes.applicationGuildCommands(
        process.env.CLIENT_ID,
        process.env.GUILD_ID
      ),
      { body: commands }
    );

    console.log("🚀 Slash komutları yüklendi!");

    // Discord Login
    await client.login(process.env.DISCORD_TOKEN);
    console.log("✅ Discord bot giriş yaptı");

  } catch (err) {
    console.error("❌ Hata:", err);
  }
}

client.on("clientReady", () => {
  console.log(`🤖 Bot hazır: ${client.user.tag}`);
});

// Komut çalıştırma
client.on("interactionCreate", async interaction => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === "ping") {
    await interaction.reply(`🏓 Pong! ${client.ws.ping}ms`);
  }
});

start();
