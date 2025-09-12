const { Client } = require('@notionhq/client');
const { notionToken, notionDatabaseId } = require('../config');

const notion = new Client({ auth: notionToken });

async function createLead(lead) {
    try {
        const properties = {
            'Nombre': { title: [{ text: { content: lead.name } }] },
            'Email': { rich_text: [{ text: { content: lead.email } }] },
            'Empresa': { rich_text: [{ text: { content: lead.company } }] },
            'Telefono': { rich_text: [{ text: { content: lead.telefono || '' } }] },
            'Fecha de registro': { date: { start: lead.fechaRegistro || new Date().toISOString() } },
            'Tags': { multi_select: (lead.tags || []).map(t => ({ name: t })) },
            'Source': { select: { name: lead.source || 'Sin source' } },
            'Estado del lead': { select: { name: lead.estadoLead || 'Nuevo' } },
            'Estado': { select: { name: lead.status || 'Nuevo' } }
        };
        if (lead.nextFollowUp) properties['Next Follow-up'] = { date: { start: lead.nextFollowUp } };

        const page = await notion.pages.create({ parent: { database_id: notionDatabaseId }, properties });
        console.log('Lead creado en Notion con ID:', page.id);
        return page.id;
    } catch (err) {
        console.error('Error creando lead en Notion:', err);
    }
}

async function updateLeadStatus(pageId, status) {
    try {
        await notion.pages.update({
            page_id: pageId,
            properties: {
                'Estado': { select: { name: status } },
                'Estado del lead': { select: { name: status } }
            }
        });
        console.log(`Lead ${pageId} actualizado a estado: ${status}`);
    } catch (err) {
        console.error('Error actualizando lead:', err);
    }
}

async function assignLead(pageId, discordUser) {
    try {
        await notion.pages.update({
            page_id: pageId,
            properties: { 'Vendedor asignado': { people: [{ object: 'user', name: discordUser.username }] } }
        });
        console.log(`Lead ${pageId} asignado a ${discordUser.tag}`);
    } catch (err) { console.error('Error asignando lead:', err); }
}

async function listLeads(filter = {}) {
    try {
        const query = { database_id: notionDatabaseId };
        if (filter.status) query.filter = { property: 'Estado', select: { equals: filter.status } };
        const response = await notion.databases.query(query);

        return response.results.map(p => ({
            id: p.id,
            nombre: p.properties['Nombre']?.title?.[0]?.text?.content || 'Sin nombre',
            empresa: p.properties['Empresa']?.rich_text?.[0]?.text?.content || 'Sin empresa',
            status: p.properties['Estado']?.select?.name || 'Sin status',
            email: p.properties['Email']?.rich_text?.[0]?.text?.content || 'Sin email',
            telefono: p.properties['Telefono']?.rich_text?.[0]?.text?.content || 'Sin teléfono',
            fechaRegistro: p.properties['Fecha de registro']?.date?.start || 'Sin fecha',
            nextFollowUp: p.properties['Next Follow-up']?.date?.start || 'Sin seguimiento',
            tags: p.properties['Tags']?.multi_select?.map(t => t.name) || [],
            vendedorAsignado: p.properties['Vendedor asignado']?.people?.[0]?.name || 'Sin asignar',
            source: p.properties['Source']?.select?.name || 'Sin source',
            estadoLead: p.properties['Estado del lead']?.select?.name || 'Sin estado'
        }));
    } catch (err) {
        console.error('Error leyendo leads de Notion:', err);
        return [];
    }
}

module.exports = { createLead, updateLeadStatus, assignLead, listLeads };
