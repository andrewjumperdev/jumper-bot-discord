const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');

const products = {
    'agente-whatsapp': {
        title: 'Agente WhatsApp - Agendador de Citas',
        description: 'Gestión automática de conversaciones, agenda llamadas y manejo de objeciones.',
        color: '#00BFFF',
        fields: [
            { name: 'Beneficios', value: '⏱️ Ahorra tiempo\n🎯 Mayor tasa de conversión\n📈 Escalable' },
            { name: 'Precio', value: 'Pro: $1900 | Mantenimiento: $200\nNormal: $1200 | Mantenimiento: $200' },
        ],
        url: 'https://agents-ai.andrewcr.com',
        keywords: ['whatsapp','agenda','llamada','cita','objeciones']
    },
    'shopify': {
        title: 'Agente Manager E-Commerce Shopify',
        description: 'Gestiona pedidos, productos y Meta Ads con IA.',
        color: '#8A2BE2',
        fields: [
            { name: 'Beneficios', value: 'Automatiza atención y gestión de pedidos\n📈 Mejora eficiencia' },
            { name: 'Precio', value: 'Normal: $3000 | Mantenimiento: $450' },
        ],
        url: 'https://agents-ai.andrewcr.com',
        keywords: ['shopify','ecommerce','pedido','producto','meta ads']
    }
};

function findProductByMessage(msg) {
    for (const key in products) if (products[key].keywords.some(k => msg.includes(k))) return products[key];
    return null;
}

function createProductEmbed(product) {
    const embed = new EmbedBuilder()
        .setTitle(product.title)
        .setDescription(product.description)
        .setColor(product.color)
        .setURL(product.url)
        .setTimestamp();
    product.fields.forEach(f => embed.addFields(f));

    const row = new ActionRowBuilder()
        .addComponents(new ButtonBuilder().setLabel('Más información').setStyle(ButtonStyle.Link).setURL(product.url));

    return { embed, row };
}

module.exports = { products, findProductByMessage, createProductEmbed };
