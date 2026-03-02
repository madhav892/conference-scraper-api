// index.js

const express = require('express');
const conferenceRoutes = require('./routes/conferenceRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Mount the routes under the /api prefix
app.use('/api', conferenceRoutes);

// Start Server
app.listen(PORT, () => {
    console.log(`Conference API is running on http://localhost:${PORT}`);
    console.log(`\n--- Available Endpoints ---`);
    console.log(`GET http://localhost:${PORT}/api/conferences`);
    console.log(`GET http://localhost:${PORT}/api/countries`);
    console.log(`GET http://localhost:${PORT}/api/topics`);
});