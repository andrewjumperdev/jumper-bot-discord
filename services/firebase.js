const admin = require('firebase-admin');
const { firebase } = require('../config');

admin.initializeApp({
    credential: admin.credential.cert({
        projectId: firebase.projectId,
        privateKey: firebase.privateKey,
        clientEmail: firebase.clientEmail
    }),
    databaseURL: firebase.databaseURL
});

module.exports = admin.database();
