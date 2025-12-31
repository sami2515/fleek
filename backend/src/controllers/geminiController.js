const ChatSession = require('../models/ChatSession');
const whatsappService = require('../services/whatsappService');
const geminiService = require('../services/geminiService');

// Verify Webhook (GET)
exports.verifyWebhook = (req, res) => {
    const VERIFY_TOKEN = process.env.VERIFY_TOKEN || 'fleek_verify_token';

    const mode = req.query['hub.mode'];
    const token = req.query['hub.verify_token'];
    const challenge = req.query['hub.challenge'];

    if (mode && token) {
        if (mode === 'subscribe' && token === VERIFY_TOKEN) {
            console.log('WEBHOOK_VERIFIED');
            res.status(200).send(challenge);
        } else {
            res.sendStatus(403);
        }
    } else {
        res.sendStatus(400); // Bad Request
    }
};

// Handle Incoming Events (POST)
exports.handleIncomingMessage = async (req, res) => {
    // Respond immediately to avoid timeout
    res.sendStatus(200);

    try {
        const body = req.body;
        if (!body.entry || !body.entry[0].changes) return;

        const value = body.entry[0].changes[0].value;

        // Check if it's a message
        if (value.messages && value.messages[0]) {
            const message = value.messages[0];
            const from = message.from; // Phone number
            const msgType = message.type;

            let incomingText = '';
            let mediaBuffer = null;
            let mimeType = null;

            // 1. Parse content
            if (msgType === 'text') {
                incomingText = message.text.body;
            } else if (msgType === 'image') {
                incomingText = message.caption || "Image sent";
                const media = await whatsappService.downloadMedia(message.image.id);
                if (media) {
                    mediaBuffer = media.data;
                    mimeType = media.mimeType;
                }
            } else if (msgType === 'audio') {
                // Voice note: In a real extended version, we might transcribe this first using Gemini or Whisper.
                // Gemini 1.5/2.0 can accept audio directly.
                const media = await whatsappService.downloadMedia(message.audio.id);
                if (media) {
                    mediaBuffer = media.data;
                    mimeType = media.mimeType;
                    incomingText = "Please listen to this audio note and respond.";
                }
            }

            const googleSheetsService = require('../services/googleSheetsService');

            // 2. Retrieve History & Context
            let session = await ChatSession.findOne({ phoneNumber: from });
            if (!session) {
                session = new ChatSession({ phoneNumber: from, history: [] });
            }

            // Check if AI is active for this session
            if (session.isAiActive === false) {
                console.log(`AI disabled for ${from}. Skipping response.`);
                return;
            }

            // Fetch Real-time Context
            const [inventoryData, rulesData] = await Promise.all([
                googleSheetsService.getInventory(),
                googleSheetsService.getRules()
            ]);

            const context = `CURRENT INVENTORY:\n${inventoryData}\n\nBUSINESS RULES:\n${rulesData}`;

            // 3. Get AI Response
            const aiResponse = await geminiService.generateResponse(
                session.history,
                incomingText,
                mediaBuffer,
                mimeType,
                context
            );

            // 4. Update Session & Check for Human Handoff
            session.history.push({ role: 'user', parts: [incomingText] });
            session.history.push({ role: 'model', parts: [aiResponse] });

            if (aiResponse.includes('[NEEDS_HUMAN]')) {
                session.needsHuman = true;
            }

            session.lastInteraction = Date.now();
            await session.save();

            // 5. Send Response via WhatsApp
            // Clean up the [NEEDS_HUMAN] tag before sending if we don't want user to see it
            const finalResponse = aiResponse.replace('[NEEDS_HUMAN]', '').trim();
            await whatsappService.sendMessage(from, finalResponse);
        }
    } catch (error) {
        console.error('Error handling webhook:', error);
    }
};
