const { createLead, updateLeadStatus, assignLead, listLeads } = require('../services/notion');

module.exports = {
    name: 'lead',
    description: 'Gestión de leads',
    options: [
        { name: 'accion', type: 3, description: 'crear, asignar, listar, actualizar', required: true },
        { name: 'nombre', type: 3, description: 'Nombre del lead', required: false },
        { name: 'email', type: 3, description: 'Email del lead', required: false },
        { name: 'empresa', type: 3, description: 'Empresa del lead', required: false },
        { name: 'id', type: 3, description: 'ID del lead', required: false },
        { name: 'estado', type: 3, description: 'Estado del lead', required: false },
    ],
    async execute(interaction) {
        const accion = interaction.options.getString('accion');

        if (accion === 'crear') {
            const name = interaction.options.getString('nombre');
            const email = interaction.options.getString('email');
            const company = interaction.options.getString('empresa');
            if (!name || !email || !company) return interaction.reply({ content: 'Debes indicar nombre, email y empresa', ephemeral: true });

            const leadId = await createLead({ name, email, company });
            return interaction.reply(`✅ Lead creado correctamente con ID: ${leadId}`);
        }

        if (accion === 'listar') {
            const leads = await listLeads();
            if (!leads.length) return interaction.reply({ content: 'No hay leads.', ephemeral: true });

            const replyText = leads.map(l =>
                `ID: ${l.id}\nNombre: ${l.nombre}\nEmpresa: ${l.empresa}\nStatus: ${l.status}\nEmail: ${l.email}\nTel: ${l.telefono}\nRegistro: ${l.fechaRegistro}\nNext Follow-up: ${l.nextFollowUp}\nTags: ${l.tags.join(', ')}\nVendedor: ${l.vendedorAsignado}\nSource: ${l.source}\nEstado Lead: ${l.estadoLead}`
            ).join('\n\n');

            return interaction.reply({ content: replyText, ephemeral: true });
        }

        if (accion === 'asignar') {
            const id = interaction.options.getString('id');
            if (!id) return interaction.reply({ content: 'Debes indicar el ID del lead.', ephemeral: true });

            await assignLead(id, interaction.user);
            return interaction.reply(`✅ Lead ${id} asignado a ti.`);
        }

        if (accion === 'actualizar') {
            const id = interaction.options.getString('id');
            const estado = interaction.options.getString('estado');
            if (!id || !estado) return interaction.reply({ content: 'Debes indicar ID y nuevo estado.', ephemeral: true });

            await updateLeadStatus(id, estado);
            return interaction.reply(`✅ Lead ${id} actualizado a estado: ${estado}`);
        }
    }
};
