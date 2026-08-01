const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Get leads based on query parameters (for scoping)
router.get('/', async (req, res) => {
  const { dealerId, distributorId, channelPartnerId } = req.query;
  
  let filter = {};
  if (dealerId) filter.dealerId = dealerId;
  // Further scoping logic can be added here
  
  try {
    const leads = await prisma.lead.findMany({ where: filter });
    res.json(leads);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create a new lead
router.post('/', async (req, res) => {
  try {
    const newLead = await prisma.lead.create({ data: req.body });
    res.json(newLead);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
