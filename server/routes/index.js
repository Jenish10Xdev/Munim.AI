const express = require('express');
const dataRoutes = require('./data');
const permissionsRoutes = require('./permissions');
const queryRoutes = require('./query');

const router = express.Router();

// Health check route
router.get('/health', (req, res) => {
    res.json({ status: 'ok', message: 'API is running' });
});

// Mount routes
router.use('/api', dataRoutes);
router.use('/api/permissions', permissionsRoutes);
router.use('/api/query', queryRoutes);

module.exports = router;