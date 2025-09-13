const express = require('express');
const router = express.Router();
const DataService = require('../services/dataService');

// Helper function to handle API responses
const handleApiResponse = async (req, res, category) => {
    try {
        const data = await DataService.getAllData(category);
        res.json(data);
    } catch (error) {
        console.error(`Error fetching ${category}:`, error);
        res.status(500).json({ error: `Failed to fetch ${category} data` });
    }
};

// GET /api/assets
router.get('/api/assets', async (req, res) => {
    await handleApiResponse(req, res, 'assets');
});

// GET /api/liabilities
router.get('/api/liabilities', async (req, res) => {
    await handleApiResponse(req, res, 'liabilities');
});

// GET /api/transactions
router.get('/api/transactions', async (req, res) => {
    await handleApiResponse(req, res, 'transactions');
});

// GET /api/epf
router.get('/api/epf', async (req, res) => {
    await handleApiResponse(req, res, 'epf');
});

// GET /api/credit-score
router.get('/api/credit-score', async (req, res) => {
    await handleApiResponse(req, res, 'credit-score');
});

// GET /api/investments
router.get('/api/investments', async (req, res) => {
    await handleApiResponse(req, res, 'investments');
});

module.exports = router;