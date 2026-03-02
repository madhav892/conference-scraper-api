// routes/conferenceRoutes.js

const express = require('express');
const router = express.Router();
const { getConferences, getCountries, getTopics } = require('../controllers/conferenceController');

// Define Routes
router.get('/conferences', getConferences);
router.get('/countries', getCountries);
router.get('/topics', getTopics);

module.exports = router;