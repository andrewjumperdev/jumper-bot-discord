const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');
const productsData = require('./productsData');

function findProductByMessage(msg) {
  return productsData.find(p => msg.includes(p.id.toLowerCase()));
}

function createProductEmbed(product) {
  const embed = new EmbedBuilder()
    .setTitle(product.name)
    .setDescription(product.description)
    .setColor(product.color)
    .setURL(product.url)
    .setTimestamp();

  embed.addFields(
    { name: '🔧 Funcionalidades', value: product.functionalities.join('\n'), inline: false },
    { name: '🎯 Beneficios', value: product.benefits.join('\n'), inline: false },
    { name: '📂 Casos de Uso', value: product.cases.join('\n'), inline: false },
    { name: '💡 Ejemplo', value: product.example, inline: false },
    { name: '💰 Precios', value: `Pro: $${product.prices.pro.price} | Mantenimiento: $${product.prices.pro.maintenance}\nNormal: $${product.prices.normal.price} | Mantenimiento: $${product.prices.normal.maintenance}`, inline: false }
  );

  const row = new ActionRowBuilder().addComponents(
    new ButtonBuilder()
      .setLabel('Más información')
      .setStyle(ButtonStyle.Link)
      .setURL(product.url)
  );

  return { embed, row };
}

module.exports = { findProductByMessage, createProductEmbed };
