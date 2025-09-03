require('dotenv').config();
const {
    Client,
    GatewayIntentBits,
    EmbedBuilder,
    ActionRowBuilder,
    ButtonBuilder,
    ButtonStyle,
    Routes,
    REST,
    InteractionType
} = require('discord.js');

const admin = require('firebase-admin');
const { Client: NotionClient } = require('@notionhq/client');

// -------------------- Firebase --------------------
const serviceAccount = {
    "type": "service_account",
    "project_id": process.env.FIREBASE_PROJECT_ID,
    "private_key": process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
    "client_email": process.env.FIREBASE_CLIENT_EMAIL
};

admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    databaseURL: process.env.FIREBASE_DATABASE_URL
});

const db = admin.database();

// -------------------- Notion --------------------
const notion = new NotionClient({ auth: process.env.NOTION_TOKEN });
const notionDatabaseId = process.env.NOTION_DATABASE_ID;

// -------------------- Cliente Discord --------------------
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
    ],
});

// -------------------- Productos --------------------
const products = {
    'agente-whatsapp': {
        title: 'Agente WhatsApp - Agendador de Citas',
        description: 'Gestión automática de conversaciones, agenda llamadas y manejo de objeciones.',
        color: '#00BFFF',
        fields: [
            { name: 'Beneficios', value: '⏱️ Ahorra tiempo\n🎯 Mayor tasa de conversión\n📈 Escalable' },
            { name: 'Precio', value: 'Pro: $1900 | Mantenimiento: $200\nNormal: $1200 | Mantenimiento: $200' },
        ],
        url: 'https://agents-ai.andrewcr.com'
    },
    'shopify': {
        title: 'Agente Manager E-Commerce Shopify',
        description: 'Gestiona pedidos, productos y Meta Ads con IA.',
        color: '#8A2BE2',
        fields: [
            { name: 'Beneficios', value: 'Automatiza atención y gestión de pedidos\n📈 Mejora eficiencia' },
            { name: 'Precio', value: 'Normal: $3000 | Mantenimiento: $450' },
        ],
        url: 'https://agents-ai.andrewcr.com'
    }
    // ... agrega el resto de tus productos
};

// -------------------- Bienvenida --------------------
client.on('guildMemberAdd', async member => {
    if (member.guild.id !== process.env.GUILD_ID) return;

    const welcomeEmbed = new EmbedBuilder()
        .setColor('#1E90FF')
        .setTitle('Bienvenido a Jumper Enterprise!')
        .setDescription(`
            ¡Hola <@${member.id}>! 👋

            📌 Reglas: #reglas
            📚 Recursos: #recursos
            💬 Soporte: #soporte
        `)
        .setThumbnail('assets/images/logo.png')
        .setFooter({ text: 'Jumper Enterprise – AI Solutions for Smarter Sales' })
        .setTimestamp();

    const channel = member.guild.channels.cache.get(process.env.WELCOME_CHANNEL_ID);
    if (channel) channel.send({ content: `<@${member.id}>`, embeds: [welcomeEmbed] });

    const role = member.guild.roles.cache.get(process.env.ROLE_ID);
    if (role) member.roles.add(role).catch(console.error);
});

// -------------------- Tickets --------------------
client.on('messageCreate', async message => {
    if (message.author.bot) return;

    const msg = message.content.toLowerCase();

    // ---- Saludo ----
    if (msg.includes('hola jumper-bot')) {
        return message.reply('¡Hola! 👋 Soy Jumper-Bot, tu asistente de ventas. Puedo ayudarte a crear tickets y gestionar leads.');
    }

    // ---- Instrucciones / Help ----
    if (msg.includes('help') || msg.includes(`<@${client.user.id}> help`)) {
        const helpEmbed = new EmbedBuilder()
            .setColor('#1E90FF')
            .setTitle('🤖 Jumper-Bot - Guía rápida')
            .setDescription('Aquí tienes lo que puedo hacer:')
            .addFields(
                { name: 'Tickets', value: 'Crea un ticket escribiendo: `ticket: tu mensaje`' },
                { name: 'CRM / Leads', value: 'Usa el comando slash `/lead` con las acciones:\n- crear\n- listar\n- asignar\n- actualizar' },
                { name: 'Productos', value: 'Menciona un producto o función y te daré información (ej. shopify, agente-whatsapp)' }
            )
            .setFooter({ text: 'Jumper Enterprise – AI Solutions for Smarter Sales' })
            .setTimestamp();

        return message.reply({ embeds: [helpEmbed] });
    }


    // ---- Tickets ----
    if (msg.startsWith('ticket:')) {
        const ticketContent = message.content.slice(7).trim();
        if (!ticketContent) {
            return message.reply('Por favor, describe tu problema después de "ticket:".');
        }

        try {
            const ticketRef = db.ref('tickets').push();
            await ticketRef.set({
                userId: message.author.id,
                userTag: message.author.tag,
                content: ticketContent,
                status: 'abierto',
                createdAt: Date.now()
            });

            return message.reply('✅ Tu ticket ha sido creado. Nuestro equipo te contactará pronto.');
        } catch (err) {
            console.error('Error creando ticket:', err);
            return message.reply('❌ Hubo un error al crear tu ticket. Intenta de nuevo más tarde.');
        }
    }

    // ---- Keywords Productos ----
    const keywords = {
        'agente-whatsapp': ['whatsapp', 'agenda', 'llamada', 'cita', 'objeciones'],
        'shopify': ['shopify', 'ecommerce', 'pedido', 'producto', 'meta ads']
        // Agrega aquí el resto de productos
    };

    let foundProduct = null;
    for (const key in keywords) {
        if (keywords[key].some(k => msg.includes(k))) {
            foundProduct = products[key];
            break;
        }
    }

    if (foundProduct) {
        const embed = new EmbedBuilder()
            .setTitle(foundProduct.title)
            .setDescription(foundProduct.description)
            .setColor(foundProduct.color)
            .setURL(foundProduct.url)
            .setTimestamp();

        foundProduct.fields.forEach(f => embed.addFields(f));

        const row = new ActionRowBuilder()
            .addComponents(
                new ButtonBuilder()
                    .setLabel('Más información')
                    .setStyle(ButtonStyle.Link)
                    .setURL(foundProduct.url)
            );

        return message.reply({ embeds: [embed], components: [row] });
    }
});

// -------------------- Notion CRM --------------------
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

        if (lead.nextFollowUp) {
            properties['Next Follow-up'] = { date: { start: lead.nextFollowUp } };
        }

        const page = await notion.pages.create({
            parent: { database_id: notionDatabaseId },
            properties
        });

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
            properties: {
                'Vendedor asignado': { 
                    people: [{ 
                        object: 'user', 
                        name: discordUser.username, // o id de Notion si lo tienes mapeado
                    }] 
                }
            }
        });
        console.log(`Lead ${pageId} asignado a ${discordUser.tag}`);
    } catch (err) {
        console.error('Error asignando lead:', err);
    }
}

async function listLeads(filter = {}) {
    try {
        const query = { database_id: notionDatabaseId };

        // Filtrar por estado si se pasa
        if (filter.status) {
            query.filter = {
                property: 'Estado',
                select: { equals: filter.status }
            };
        }

        const response = await notion.databases.query(query);

        // Mapear los resultados de manera segura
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



// -------------------- Comandos Slash --------------------
const commands = [
    {
        name: 'lead',
        description: 'Gestión de leads',
        options: [
            { name: 'accion', type: 3, description: 'crear, asignar, listar, actualizar', required: true },
            { name: 'nombre', type: 3, description: 'Nombre del lead', required: false },
            { name: 'email', type: 3, description: 'Email del lead', required: false },
            { name: 'empresa', type: 3, description: 'Empresa del lead', required: false },
            { name: 'id', type: 3, description: 'ID del lead', required: false },
            { name: 'estado', type: 3, description: 'Estado del lead', required: false },
        ]
    }
];

const rest = new REST({ version: '10' }).setToken(process.env.DISCORD_TOKEN);
(async () => {
    try {
        await rest.put(Routes.applicationGuildCommands(process.env.CLIENT_ID, process.env.GUILD_ID), { body: commands });
        console.log('Comandos slash CRM registrados!');
    } catch (err) { console.error(err); }
})();

// -------------------- Interacciones --------------------
client.on('interactionCreate', async interaction => {
    if (interaction.type !== InteractionType.ApplicationCommand) return;

    if (interaction.commandName === 'lead') {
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
            const leads = await listLeads(); // puedes pasar { status: 'Nuevo' } para filtrar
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
});

// -------------------- Bot listo --------------------
client.once('ready', () => console.log(`Bot activo como ${client.user.tag} - CRM y Tickets listos!`));
client.login(process.env.DISCORD_TOKEN);
