import express from "express";
import { DataService } from "../services/dataService.js";

const router = express.Router();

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
router.get("/assets", async (req, res) => {
  await handleApiResponse(req, res, "assets");
});

// GET /api/liabilities
router.get("/liabilities", async (req, res) => {
  await handleApiResponse(req, res, "liabilities");
});

// GET /api/transactions
router.get("/transactions", async (req, res) => {
  await handleApiResponse(req, res, "transactions");
});

// GET /api/epf
router.get("/epf", async (req, res) => {
  await handleApiResponse(req, res, "epf");
});

// GET /api/credit-score
router.get("/credit-score", async (req, res) => {
  await handleApiResponse(req, res, "credit-score");
});

// GET /api/investments
router.get("/investments", async (req, res) => {
  await handleApiResponse(req, res, "investments");
});

export default router;
