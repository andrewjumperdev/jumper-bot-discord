const { EmbedBuilder } = require('discord.js');
const { welcomeChannelId, defaultRoleId } = require('../config');

module.exports = {
    name: 'guildMemberAdd',
    async execute(member) {
        const channel = member.guild.channels.cache.get(welcomeChannelId);
        if (!channel || !channel.permissionsFor(member.guild.members.me).has('SendMessages')) return;

        const embed = new EmbedBuilder()
            .setColor('#1E90FF')
            .setTitle('Bienvenido a Jumper Enterprise!')
            .setDescription(`¡Hola <@${member.id}>! 👋\n📌 Reglas: #reglas\n📚 Recursos: #recursos\n💬 Soporte: #soporte`)
            .setThumbnail('assets/images/logo.png')
            .setFooter({ text: 'Jumper Enterprise – AI Solutions for Smarter Sales' })
            .setTimestamp();

        await channel.send({ content: `<@${member.id}>`, embeds: [embed] });

        const role = member.guild.roles.cache.get(defaultRoleId);
        if (role) member.roles.add(role).catch(console.error);
    }
};
