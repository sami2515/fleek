const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const SYSTEM_PROMPT = `
You are the AI assistant for 'Fleek', a vintage and reworked clothing brand.
Your goal is to assist customers with orders, custom reworks, and inquiries.

CORE RULES:
1. **MOQ Check**: For ANY custom order or reworked clothing request, you MUST check if the Minimum Order Quantity (MOQ) is met. The MOQ is 20 pieces. If the user asks for less, politely inform them of the 20-piece minimum.
2. **Pricing**: If a price is asked and you do not know it (it's not provided in the context), DO NOT halluciante. Ask the user for specific details so a human can quote them later, or check the Google Sheet (simulated here by saying "Let me check our latest inventory" - in real implementation this would query the sheet).
3. **UK Customers**: We specifically handle UK customers. If the user indicates they are from the UK, ensure shipping/logistics context is relevant to the UK.
4. **Tone**: Creative, professional, vintage-savvy.
5. **Human Handoff**: If the user seems frustrated, angry, or asks to speak to a person, output a special flag in your response: "[NEEDS_HUMAN]".
`;

class GeminiService {
    constructor() {
        this.model = genAI.getGenerativeModel({
            model: 'gemini-1.5-flash', // Using 1.5-flash as proxy for 2.0 logic if 2.0 specific ID isn't available yet, or use 'gemini-2.0-flash-exp' if experimenting.
            systemInstruction: SYSTEM_PROMPT
        });
    }

    async generateResponse(chatHistory, incomingMessage, mediaBuffer = null, mimeType = null, context = "") {
        try {
            const chat = this.model.startChat({
                history: chatHistory.map(h => ({
                    role: h.role,
                    parts: [{ text: h.parts[0] }]
                }))
            });

            // Inject context into the user's message for the model (hidden from user view, but visible to model)
            const messageWithContext = context
                ? `[SYSTEM CONTEXT: \n${context}\n]\n\nUser Query: ${incomingMessage}`
                : incomingMessage;

            let result;
            if (mediaBuffer && mimeType) {
                // Multimodal input
                const imagePart = {
                    inlineData: {
                        data: mediaBuffer.toString('base64'),
                        mimeType: mimeType
                    }
                };
                // For multimodal, we might use generateContent instead of chat if history is tricky with mixed parts,
                // but chat.sendMessage supports parts.
                result = await chat.sendMessage([messageWithContext, imagePart]);
            } else {
                // Text only
                result = await chat.sendMessage(messageWithContext);
            }

            const responseText = result.response.text();
            return responseText;
        } catch (error) {
            console.error('Gemini API Error:', error);
            return "I'm having trouble connecting to my design brain right now. Can you try again?";
        }
    }
}

module.exports = new GeminiService();
