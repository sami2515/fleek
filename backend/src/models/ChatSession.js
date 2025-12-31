const mongoose = require('mongoose');

const chatSessionSchema = new mongoose.Schema({
    phoneNumber: {
        type: String,
        required: true,
        unique: true
    },
    history: [
        {
            role: { type: String, enum: ['user', 'model'], required: true },
            parts: [{ type: String }] // Store text parts; media handled separately or summarized
        }
    ],
    needsHuman: {
        type: Boolean,
        default: false
    },
    isAiActive: {
        type: Boolean,
        default: true
    },
    lastInteraction: {
        type: Date,
        default: Date.now
    }
}, { timestamps: true });


module.exports = mongoose.model('ChatSession', chatSessionSchema);
