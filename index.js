const { Client, GatewayIntentBits, REST, Routes } = require('discord.js');
const { discordToken, clientId, guildId } = require('./config');
const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMembers, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent] });

// Cargar eventos
['ready','guildMemberAdd','messageCreate'].forEach(evt => {
    const event = require(`./events/${evt}`);
    if (event.once) client.once(event.name, (...args) => event.execute(...args, client));
    else client.on(event.name, (...args) => event.execute(...args, client));
});

// Comandos slash
const leadCommand = require('./commands/lead');
const commands = [leadCommand];
const rest = new REST({ version: '10' }).setToken(discordToken);

(async () => {
    try {
        await rest.put(Routes.applicationGuildCommands(clientId, guildId), { body: commands });
        console.log('Comandos slash CRM registrados!');
    } catch (err) { console.error(err); }
})();

// Slash interactions
client.on('interactionCreate', async interaction => {
    if (!interaction.isCommand()) return;
    const command = commands.find(c => c.name === interaction.commandName);
    if (command) await command.execute(interaction);
});

client.login(discordToken);
