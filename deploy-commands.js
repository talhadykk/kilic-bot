require("dotenv").config();
const { REST, Routes, SlashCommandBuilder } = require("discord.js");

const commands = [
  new SlashCommandBuilder()
    .setName("ping")
    .setDescription("Bot ping testi")
    .toJSON(),
];

const rest = new REST({ version: "10" }).setToken(process.env.DISCORD_TOKEN);

(async () => {
  try {
    console.log("Slash komutları yükleniyor...");

    await rest.put(
      Routes.applicationGuildCommands(
        "1463475079345344563",
        "1436411286874226711"
      ),
      { body: commands }
    );

    console.log("Slash komutları yüklendi!");
  } catch (error) {
    console.error(error);
  }
})();
