const express = require('express');
const router = express.Router();
const dataService = require('../services/dataService');

// POST /api/query
router.post('/', async (req, res) => {
    const { question, allowedCategories } = req.body;

    // Validate request body
    if (!question || typeof question !== 'string') {
        return res.status(400).json({ 
            error: 'Question is required and must be a string' 
        });
    }

    if (!allowedCategories || typeof allowedCategories !== 'object') {
        return res.status(400).json({ 
            error: 'Allowed categories must be an object' 
        });
    }

    try {
        // Load data based on allowed categories
        const filteredData = await dataService.loadAllowedData(allowedCategories);

        // Structure the response with filtered data
        // This will be enhanced later with actual Gemini integration
        res.json({
            status: 'success',
            question,
            allowedCategories,
            data: filteredData,
            message: 'Data filtered successfully. Gemini integration pending.'
        });
    } catch (error) {
        console.error('Error processing query:', error);
        res.status(500).json({ 
            error: 'Error processing query',
            details: error.message 
        });
    }
});

module.exports = router;