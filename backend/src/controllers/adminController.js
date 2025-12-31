const ChatSession = require('../models/ChatSession');

// Get all chats
exports.getChats = async (req, res) => {
    try {
        const chats = await ChatSession.find().sort({ lastInteraction: -1 });
        res.json(chats);
    } catch (error) {
        res.status(500).json({ error: 'Server Error' });
    }
};

// Toggle AI Status
exports.toggleAi = async (req, res) => {
    try {
        const { id } = req.params;
        const { isActive } = req.body;

        const session = await ChatSession.findByIdAndUpdate(
            id,
            { isAiActive: isActive },
            { new: true }
        );

        if (!session) return res.status(404).json({ error: 'Chat not found' });

        res.json(session);
    } catch (error) {
        res.status(500).json({ error: 'Server Error' });
    }
};
