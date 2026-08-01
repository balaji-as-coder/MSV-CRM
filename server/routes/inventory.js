const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Get master inventory
router.get('/', async (req, res) => {
  try {
    const inventory = await prisma.inventoryItem.findMany();
    res.json(inventory);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Claim stock endpoint
router.post('/claim', async (req, res) => {
  const { productId, quantity, requesterRole, requesterId } = req.body;
  
  try {
    // In a real scenario, use Prisma transactions to ensure atomicity
    const item = await prisma.inventoryItem.findUnique({ where: { productId } });
    if (!item) return res.status(404).json({ error: 'Product not found' });
    if (item.globalStock < quantity) return res.status(400).json({ error: 'Insufficient stock' });

    // Update logic for claiming stock goes here
    // e.g., deducting from globalStock and incrementing dealerStock

    res.json({ message: 'Stock claimed successfully (mock implementation)' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
