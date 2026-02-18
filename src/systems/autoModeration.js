const bannedWords = ["küfür1", "küfür2"];

async function checkMessage(message) {
    if (bannedWords.some(w => message.content.toLowerCase().includes(w))) {
        await message.delete();
        message.channel.send(`${message.author}, lütfen kurallara uyunuz.`);
    }
}

module.exports = { checkMessage };
