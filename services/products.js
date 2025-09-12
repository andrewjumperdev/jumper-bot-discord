const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');
const agents = require('./agents');

function getAllProductsList() {
  return agents.map(p => `**${p.name}** → \`${p.id}\``).join('\n');
}


function findProductByMessage(msg) {
  return agents.find(
    agent =>
      msg.toLowerCase().includes(agent.id.toLowerCase()) ||
      msg.toLowerCase().includes(agent.name.toLowerCase())
  );
}

function createProductEmbed(product) {
  const embed = new EmbedBuilder()
    .setTitle(product.name)
    .setDescription(product.description)
    .setColor(product.color || '#00BFFF')
    .setURL(product.url || '')
    .setTimestamp();

  if (product.functionalities)
    embed.addFields({ name: '🔧 Funcionalidades', value: product.functionalities.join('\n'), inline: false });

  if (product.benefits)
    embed.addFields({ name: '🎯 Beneficios', value: product.benefits.join('\n'), inline: false });

  if (product.cases)
    embed.addFields({ name: '📂 Casos de Uso', value: product.cases.join('\n'), inline: false });

  if (product.example)
    embed.addFields({ name: '💡 Ejemplo', value: product.example, inline: false });

  if (product.prices)
    embed.addFields({
      name: '💰 Precios',
      value: `Pro: $${product.prices.pro.price} | Mantenimiento: $${product.prices.pro.maintenance}\n` +
             `Normal: $${product.prices.normal.price} | Mantenimiento: $${product.prices.normal.maintenance}`,
      inline: false
    });

  const row = new ActionRowBuilder().addComponents(
    new ButtonBuilder()
      .setLabel('Más información')
      .setStyle(ButtonStyle.Link)
      .setURL(product.url || '#')
  );

  return { embed, row };
}



module.exports = { findProductByMessage, createProductEmbed, getAllProductsList };

