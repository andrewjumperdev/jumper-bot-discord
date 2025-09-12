const db = require('./firebase');

async function createTicket(user, content) {
    if (!content) throw new Error('No hay contenido para el ticket.');

    const ticketRef = db.ref('tickets').push();
    await ticketRef.set({
        userId: user.id,
        userTag: user.tag,
        content,
        status: 'abierto',
        createdAt: Date.now()
    });

    console.log(`Ticket creado: ${ticketRef.key} por ${user.tag}`);
    return ticketRef.key;
}

module.exports = { createTicket };
