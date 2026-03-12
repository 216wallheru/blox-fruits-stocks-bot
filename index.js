const { Client, GatewayIntentBits, EmbedBuilder } = require("discord.js");
const fetch = require("node-fetch");

const client = new Client({
 intents: [
  GatewayIntentBits.Guilds,
  GatewayIntentBits.GuildMessages,
  GatewayIntentBits.MessageContent
 ]
});

const TOKEN = "29ae891238023553578d2bdd232bfde7fd5e599c473ef0ede3e34b75edcffcbd";
const CHANNEL_ID = "1481717510268125218";

async function getStock() {
 try {
  const res = await fetch("https://blox-fruits-stock-fruit-api.vercel.app/api/stock");
  const data = await res.json();
  return data;
 } catch (err) {
  console.log("Error getting stock");
 }
}

async function postStock() {
 const channel = await client.channels.fetch(CHANNEL_ID);
 const stock = await getStock();

 if(!stock) return;

 const embed = new EmbedBuilder()
  .setTitle("🍎 Blox Fruits Stock")
  .setColor("Red")
  .setDescription(stock.join("\n"))
  .setTimestamp();

 channel.send({ embeds:[embed] });
}

client.once("ready", () => {
 console.log("Blox Fruits Stocks Bot Online");

 postStock();

 setInterval(postStock, 4 * 60 * 60 * 1000);
});

client.login(TOKEN);
