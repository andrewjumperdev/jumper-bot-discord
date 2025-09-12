module.exports = {
    name: 'clientReady',
    once: true,
    execute(client) { console.log(`Bot activo como ${client.user.tag} - CRM, Tickets y Productos listos!`); }
};
