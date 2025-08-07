const express = require('express');
const router = express.Router();
const db = require('../dataBase');
const redisClient = require('../redisCache');

router.get('/by-zip', async (req, res) => {
    const {ZipCode, Specialization} = req.query;

    const cacheKey = `doctors:zip:${ZipCode}${Specialization ? `:spec:${Specialization}`: ''}`;
    try{

    const cacheData = await redisClient.get(cacheKey);

    if (cacheData) {
        console.log('Cache deliverd data');
        return res.json(JSON.parse(cacheData));
    }

    //const [doctors] = await db.query(`SELECT Name FROM americandoctors WHERE ZipCode = ? ${Specialization ? 'AND Specialization = ?' : ''}`,Specialization ? [ZipCode, Specialization] : [ZipCode]);

    await redisClient.set(cacheKey, JSON.stringify(doctors), {EX:3600});
    res.json(doctors);

    }catch(e) {
    console.error(e);
    res.json({ message: 'Server Error' });   
    }

});
module.exports = router;