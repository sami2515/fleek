const express = require('express');
const router = express.Router();
const geminiController = require('../controllers/geminiController');

// WhatsApp Webhook
router.get('/webhook', geminiController.verifyWebhook);
router.post('/webhook', geminiController.handleIncomingMessage);

module.exports = router;
