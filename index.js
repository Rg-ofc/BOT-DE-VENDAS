require("dotenv").config();

const {Client , GatewayIntentBits,Collection, Partials } = require("discord.js");
console.clear();

const token = process.env.DISCORD_TOKEN;

if (!token) {
    throw new Error("A variável DISCORD_TOKEN não foi definida. Configure o arquivo .env.");
}

const client = new Client({
    intents: Object.values(GatewayIntentBits),
    partials: Object.values(Partials)
});

module.exports = client;

client.slashCommands = new Collection();

client.login(token);

const evento = require("./handler/Events");

evento.run(client);

require("./handler/index")(client);
process.on('unhandRejection', (reason, promise) => {

    console.log(`🚫 Erro Detectado:\n\n` + reason, promise)

  });

  process.on('uncaughtException', (error, origin) => {

    console.log(`🚫 Erro Detectado:\n\n` + error, origin)
    
  });