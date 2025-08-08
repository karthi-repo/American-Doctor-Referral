const ex = require('express');
const router = ex.Router();
const db = require('../dataBase');
const redisClient = require('../redisCache');

router.get('/doc', async (req, res) => {
    try {
        const { ZipCode, Specialization } = req.query;
        const cacheKey = `doctors:${ZipCode}:${Specialization}`;
        const cacheData = await redisClient.get(cacheKey);

    if (cacheData) {
        console.log(`Served from redis`);
        return res.json(JSON.parse(cacheData));
    }

    const [doctors] = await db.query('SELECT Name FROM americandoctors WHERE ZipCode = ? AND Specialization = ?', [ZipCode, Specialization]);

    await redisClient.set(cacheKey, JSON.stringify(doctors), { EX: 3600 }); 

    res.json(doctors);
    } catch (e) {
        console.error(e);
        res.json({ message: 'Server Error' });
    }
});
module.exports = router;