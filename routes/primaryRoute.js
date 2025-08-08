const express = require('express');
const router = express.Router();

const byZip = require('./drByZip');
const byCity = require('./drByCity');
const byState = require('./drByState');
const bySpecialization = require('./drBySpecialization');
const doc = require('./doc');

router.use('/doctors', byZip);
router.use('/doctors', byCity);
router.use('/doctors', byState);
router.use('/doctors', bySpecialization);
router.use('/doctors', doc);

module.exports = router;