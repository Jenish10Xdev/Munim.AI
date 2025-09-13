const { Asset, Liability, Transaction, EPF, CreditScore, Investment } = require('../models/Financial');

class DataService {
    // Helper method to get model by category
    static getModelByCategory(category) {
        const modelMap = {
            'assets': Asset,
            'liabilities': Liability,
            'transactions': Transaction,
            'epf': EPF,
            'credit-score': CreditScore,
            'investments': Investment
        };
        return modelMap[category];
    }

    // Load data for a specific user and category from MongoDB
    static async loadData(category, userId) {
        try {
            const Model = this.getModelByCategory(category);
            if (!Model) {
                throw new Error(`Invalid category: ${category}`);
            }

            const data = await Model.findOne({ user_id: userId });
            return data || null;
        } catch (error) {
            console.error(`Error loading ${category} data:`, error);
            throw error;
        }
    }

    // Load data for allowed categories
    static async loadAllowedData(userId, allowedCategories) {
        try {
            const result = {};
            
            for (const category of allowedCategories) {
                const data = await this.loadData(category, userId);
                if (data) {
                    result[category] = data;
                }
            }

            return result;
        } catch (error) {
            console.error('Error loading allowed data:', error);
            throw error;
        }
    }

    // Get all data for a specific category
    static async getAllData(category) {
        try {
            const Model = this.getModelByCategory(category);
            if (!Model) {
                throw new Error(`Invalid category: ${category}`);
            }

            const data = await Model.find({});
            return data;
        } catch (error) {
            console.error(`Error getting all ${category} data:`, error);
            throw error;
        }
    }
}

module.exports = DataService;