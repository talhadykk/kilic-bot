require("dotenv").config();
const { Client, GatewayIntentBits } = require("discord.js");
const { MongoClient } = require("mongodb");

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

async function start() {
  try {
    // MongoDB bağlantısı
    const mongo = new MongoClient(process.env.MONGO_URI);
    await mongo.connect();
    console.log("✅ MongoDB bağlandı");

    // Discord bağlantısı
    await client.login(process.env.DISCORD_TOKEN);
    console.log("✅ Discord bot giriş yaptı");

  } catch (err) {
    console.error("❌ Hata:", err);
  }
}

client.once("ready", () => {
  console.log(`🤖 Bot hazır: ${client.user.tag}`);
});

start();
