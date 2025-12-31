const axios = require('axios');
const fs = require('fs');
const path = require('path');

const WHATSAPP_TOKEN = process.env.WHATSAPP_TOKEN;
const PHONE_NUMBER_ID = process.env.PHONE_NUMBER_ID; // Add to .env

class WhatsappService {
    async sendMessage(to, text) {
        try {
            await axios.post(
                `https://graph.facebook.com/v21.0/${PHONE_NUMBER_ID}/messages`,
                {
                    messaging_product: 'whatsapp',
                    to: to,
                    text: { body: text }
                },
                {
                    headers: {
                        Authorization: `Bearer ${WHATSAPP_TOKEN}`,
                        'Content-Type': 'application/json'
                    }
                }
            );
        } catch (error) {
            console.error('Error sending WhatsApp message:', error.response?.data || error.message);
        }
    }

    async downloadMedia(mediaId) {
        try {
            // 1. Get Media URL
            const urlResponse = await axios.get(
                `https://graph.facebook.com/v21.0/${mediaId}`,
                {
                    headers: { Authorization: `Bearer ${WHATSAPP_TOKEN}` }
                }
            );
            const mediaUrl = urlResponse.data.url;
            const mimeType = urlResponse.data.mime_type;

            // 2. Download Media Binary
            const mediaResponse = await axios.get(mediaUrl, {
                headers: { Authorization: `Bearer ${WHATSAPP_TOKEN}` },
                responseType: 'arraybuffer'
            });

            // Return buffer and mimeType for Gemini
            return {
                data: Buffer.from(mediaResponse.data),
                mimeType: mimeType
            };
        } catch (error) {
            console.error('Error downloading media:', error.message);
            return null;
        }
    }
}

module.exports = new WhatsappService();
