const express = require('express');
const router  = express.Router();
const db = require('../dataBase');
const redisClient = require('../redisCache');

router.get('/by-State', async (req, res) => {
    const {StateCode, Specialization} = req.query;
    const cacheKey = `doctors:state:${StateCode}${Specialization ? `:spec:${Specialization}` : ''}`;
    try {
        const cacheData = await redisClient.get(cacheKey);
        if (cacheData) {
            console.log('delivered from cache');
            return res.json(JSON.parse(cacheData));
        }
        const [Zipp] = await db.query('SELECT ZipCode FROM americanpostal WHERE StateCode = ?', [StateCode]);
        const ZipCode = Zipp.map(row => row.ZipCode);

        //const [doctors] = await db.query(`SELECT Name FROM americandoctors WHERE ZipCode IN (?) ${Specialization ? 'AND Specialization = ?' : ''}`,Specialization ? [ZipCode, Specialization] : [ZipCode]);
        let sql = `SELECT Name FROM americandoctors WHERE ZipCode IN (${ZipCode.map(() => '?').join(', ')})`;
        const params = [];
        for (let i = 0; i < ZipCode.length; i++) {
            params.push(ZipCode[i]);
        }


        if (Specialization) {
            sql += ' AND Specialization = ?';
            params.push(Specialization);
        }

        const [doctors] = await db.query(sql, params);

        await redisClient.set(cacheKey, JSON.stringify(doctors), { EX: 3600 });
        res.json(doctors);
        } catch (err) {
        console.error(err);
        res.json({ message: 'Server Error' });
        }
});
module.exports = router;