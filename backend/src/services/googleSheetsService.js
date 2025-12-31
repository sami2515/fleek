const { google } = require('googleapis');
const path = require('path');

// Assuming credentials.json is in the root or backend folder
// For production, better to use env vars for credentials
const KEY_FILE_PATH = path.join(__dirname, '../../credentials.json');
const SCOPES = ['https://www.googleapis.com/auth/spreadsheets.readonly'];

const sheets = google.sheets('v4');

class GoogleSheetsService {
    constructor() {
        this.auth = new google.auth.GoogleAuth({
            keyFile: KEY_FILE_PATH,
            scopes: SCOPES,
        });
        this.spreadsheetId = process.env.GOOGLE_SHEETS_ID;
    }

    async getAuthClient() {
        return await this.auth.getClient();
    }

    async getInventory() {
        try {
            const authClient = await this.getAuthClient();
            const request = {
                spreadsheetId: this.spreadsheetId,
                range: 'Inventory!A:C', // Assuming col A=Item, B=Price, C=Stock
                auth: authClient,
            };

            const response = await sheets.spreadsheets.values.get(request);
            const rows = response.data.values;

            if (!rows || rows.length === 0) return "No inventory data found.";

            // Format as a string for the AI
            const headers = rows[0];
            const data = rows.slice(1).map(row => {
                return `${headers[0]}: ${row[0]}, Price: ${row[1]}, Stock: ${row[2]}`;
            }).join('\n');

            return data;
        } catch (error) {
            console.error('Error fetching inventory:', error.message);
            // Fallback for demo/no-configured-sheet scenarios
            return "Error fetching real-time inventory. Assume basic stock is available.";
        }
    }

    async getRules() {
        try {
            const authClient = await this.getAuthClient();
            const request = {
                spreadsheetId: this.spreadsheetId,
                range: 'Rules!A:B',
                auth: authClient,
            };

            const response = await sheets.spreadsheets.values.get(request);
            const rows = response.data.values;

            if (!rows || rows.length === 0) return "No specific rules found.";

            // Format as string
            return rows.map(row => `${row[0]}: ${row[1]}`).join('\n');
        } catch (error) {
            console.error('Error fetching rules:', error.message);
            return "Standard MOQ: 20 pieces.";
        }
    }
}

module.exports = new GoogleSheetsService();
