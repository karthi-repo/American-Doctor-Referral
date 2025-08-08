const express = require('express');
const router = express.Router();
const db = require('../dataBase');
const redisClient = require('../redisCache');

router.get('/Specialization/:ZipCode', async (req, res) => {
    try {
        const { ZipCode } = req.params;
        const cacheKey = `Specialization:${ZipCode}`;
        const cacheData = await redisClient.get(cacheKey);

    if (cacheData) {
        console.log(`Served from Redis`);
        return res.json(JSON.parse(cacheData));
    }

    const [Specialization] = await db.query('SELECT Specialization FROM americandoctors WHERE ZipCode = ?', [ZipCode]);

    await redisClient.set(cacheKey, JSON.stringify(Specialization), { EX: 3600 });

    res.json(Specialization);
    } catch (e) {
        console.error(e);
        res.json({ message: 'Server Error' });
    }
});

module.exports = router;