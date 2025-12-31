const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');

router.get('/chats', adminController.getChats);
router.post('/chats/:id/toggle-ai', adminController.toggleAi);

module.exports = router;
