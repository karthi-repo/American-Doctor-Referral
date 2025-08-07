const express = require('express');
const router = express.Router();

const byZip = require('./drByZip');
const byCity = require('./drByCity');
const byState = require('./drByState');

router.use('/doctors', byZip);
router.use('/doctors', byCity);
router.use('/doctors', byState);

module.exports = router;