const { findProductByMessage, createProductEmbed, getAllProductsList } = require('../services/products');
const { createTicket } = require('../services/tickets');

module.exports = {
    name: 'messageCreate',
    async execute(message, client) {
        if (message.author.bot) return;

        const msg = message.content.toLowerCase().trim();

        // ---------------- Tickets ----------------
        if (msg.startsWith('ticket:')) {
            const content = message.content.slice(7).trim();
            if (!content) return message.reply('Por favor describe tu problema después de "ticket:".');

            try {
                const ticketId = await createTicket(message.author, content);
                return message.reply(`✅ Tu ticket ha sido creado (ID: ${ticketId}). Nuestro equipo te contactará pronto.`);
            } catch (err) {
                console.error('Error creando ticket:', err);
                return message.reply('❌ Error creando ticket. Intenta de nuevo más tarde.');
            }
        }

        // ---------------- Saludos y productos (solo si se menciona) ----------------
        if (!message.mentions.has(client.user)) return;

        // Saludo
        if (msg.includes('hola')) {
            return message.reply('¡Hola! 👋 Soy Jumper-Bot, tu asistente de ventas. Puedo ayudarte a crear tickets y gestionar leads.');
        }

        // Help
        if (msg.includes('help')) {
            const productList = getAllProductsList(); // reutilizando función existente
            return message.reply(
                `Aquí tienes los comandos disponibles:\n` +
                '- `/lead` → Para CRM y gestión de leads.\n' +
                '- `ticket: [tu problema]` → Para crear un ticket de soporte.\n' +
                '- Menciona un producto por nombre o ID → Para obtener información detallada.\n' +
                '- `productos` → Muestra la lista completa de productos con su ID.\n\n' +
                `📦 **Productos disponibles:**\n${productList}`
            );
        }

        // Mostrar producto si se menciona
        const product = findProductByMessage(msg);
        if (product) {
            const { embed, row } = createProductEmbed(product);
            return message.reply({ embeds: [embed], components: [row] });
        }

        // ---------------- Comando lista de productos ----------------
        if (msg === 'productos') {
            const productList = getAllProductsList(); // reutilizando función existente
            return message.reply(`📦 **Lista de productos disponibles:**\n${productList}`);
        }
    }
};
