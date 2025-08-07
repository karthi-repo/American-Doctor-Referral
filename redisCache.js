const redis = require('redis');
const client = redis.createClient({
    socket: {
        host: "localhost",
        port: 6379
    }
});

client.on('error', (e) => {
    console.error('Resid error', e);
});
client.connect();
module.exports = client;