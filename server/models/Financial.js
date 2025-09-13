import mongoose from 'mongoose';

// Bank Account Schema
const bankAccountSchema = new mongoose.Schema({
    id: String,
    type: String,
    bank_name: String,
    balance: Number
});

// Real Estate Schema
const realEstateSchema = new mongoose.Schema({
    id: String,
    type: String,
    current_value: Number
});

// Vehicle Schema
const vehicleSchema = new mongoose.Schema({
    id: String,
    type: String,
    current_value: Number
});

// Assets Schema
const assetSchema = new mongoose.Schema({
    user_id: { type: String, required: true },
    total_value: { type: Number, required: true },
    bank_accounts: [bankAccountSchema],
    real_estate: [realEstateSchema],
    vehicles: [vehicleSchema]
});

// Liability Item Schema
const liabilityItemSchema = new mongoose.Schema({
    id: String,
    type: String,
    remaining_balance: Number,
    monthly_payment: Number
});

// Liabilities Schema
const liabilitySchema = new mongoose.Schema({
    user_id: { type: String, required: true },
    liabilities: [liabilityItemSchema]
});

// Transaction Item Schema
const transactionItemSchema = new mongoose.Schema({
    id: String,
    date: String,
    amount: Number,
    type: String,
    category: String
});

// Transaction Schema
const transactionSchema = new mongoose.Schema({
    user_id: { type: String, required: true },
    transactions: [transactionItemSchema]
});

// EPF Schema
const epfSchema = new mongoose.Schema({
    user_id: { type: String, required: true },
    uan: String,
    member_id: String,
    employer_contribution: Number,
    employee_contribution: Number,
    total_balance: Number,
    kyc_status: String
});

// Credit Score Schema
const creditScoreSchema = new mongoose.Schema({
    user_id: { type: String, required: true },
    credit_score: Number,
    payment_history: String,
    credit_utilization: Number
});

// Stock Schema
const stockSchema = new mongoose.Schema({
    symbol: String,
    quantity: Number,
    current_value: Number
});

// Mutual Fund Schema
const mutualFundSchema = new mongoose.Schema({
    scheme_name: String,
    units: Number,
    current_value: Number
});

// Portfolio Schema
const portfolioSchema = new mongoose.Schema({
    total_value: Number,
    stocks: [stockSchema],
    mutual_funds: [mutualFundSchema]
});

// Investments Schema
const investmentSchema = new mongoose.Schema({
    user_id: { type: String, required: true },
    portfolio: portfolioSchema
});

// Create models
const Asset = mongoose.model('Asset', assetSchema);
const Liability = mongoose.model('Liability', liabilitySchema);
const Transaction = mongoose.model('Transaction', transactionSchema);
const EPF = mongoose.model('EPF', epfSchema);
const CreditScore = mongoose.model('CreditScore', creditScoreSchema);
const Investment = mongoose.model('Investment', investmentSchema);

export { Asset, Liability, Transaction, EPF, CreditScore, Investment };