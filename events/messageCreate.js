const { findProductByMessage, createProductEmbed } = require('../services/products');
const db = require('../services/firebase');

module.exports = {
    name: 'messageCreate',
    async execute(message, client) {
        if (message.author.bot) return;

        // Solo responder si el bot es mencionado
        if (!message.mentions.has(client.user)) return;

        const msg = message.content.toLowerCase();

        // Saludo
        if (msg.includes('hola')) return message.reply('¡Hola! 👋 Soy Jumper-Bot, tu asistente de ventas. Puedo ayudarte a crear tickets y gestionar leads.');

        // Help
        if (msg.includes('help')) return message.reply('Aquí tienes los comandos disponibles: `/lead` para CRM, `ticket:` para crear tickets y mencionar productos para info.');

        // Tickets
        if (msg.startsWith('ticket:')) {
            const content = message.content.slice(7).trim();
            if (!content) return message.reply('Describe tu problema después de "ticket:".');
            try {
                const ticketRef = db.ref('tickets').push();
                await ticketRef.set({ userId: message.author.id, userTag: message.author.tag, content, status:'abierto', createdAt: Date.now() });
                return message.reply('✅ Tu ticket ha sido creado. Nuestro equipo te contactará pronto.');
            } catch (err) {
                console.error(err);
                return message.reply('❌ Error creando ticket.');
            }
        }

        // Productos
        const product = findProductByMessage(msg);
        if (product) {
            const { embed, row } = createProductEmbed(product);
            return message.reply({ embeds: [embed], components: [row] });
        }
    }
};
