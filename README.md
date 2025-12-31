# Fleek AI Automation System

## Project Overview
This project is an AI Automation system for 'Fleek', a vintage/reworked clothing brand. It features a React-based Admin Dashboard and a Node.js backend integrating with WhatsApp Cloud API, Gemini 2.0, Google Sheets, and MongoDB.

## Folder Structure

```
fleek/
├── frontend/                # React + Vite Admin Dashboard
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/           # Application pages
│   │   ├── services/        # API calls to backend
│   │   └── hooks/           # Custom React hooks
│   ├── public/
│   └── package.json
│
├── backend/                 # Node.js + Express Server
│   ├── src/
│   │   ├── controllers/     # Request handlers
│   │   ├── routes/          # API route definitions
│   │   ├── services/        # External services (WhatsApp, Gemini, Google Sheets)
│   │   ├── models/          # MongoDB Mongoose models
│   │   ├── middleware/      # Auth & Error handling
│   │   └── utils/           # Helper functions
│   ├── package.json
│   └── .env                 # Environment variables
│
└── README.md
```

## Required NPM Packages

### Backend (`/backend`)
Core dependencies for the Node.js server:
- **express**: Web framework for handling API requests.
- **mongoose**: MongoDB object modeling.
- **dotenv**: Environment variable management.
- **cors**: Cross-Origin Resource Sharing middleware.
- **helmet**: Security headers.
- **morgan**: HTTP request logger.
- **axios**: Promise usage for HTTP requests (WhatsApp/Gemini Cloud interaction).
- **googleapis**: Interaction with Google Sheets API.

**Dev Dependencies:**
- **nodemon**: Hot-reloading during development.

### Frontend (`/frontend`)
Dependencies for the Admin Dashboard:
- **react**: UI library.
- **react-dom**: React DOM rendering.
- **react-router-dom**: Client-side routing.
- **axios**: for making API requests to the backend.
- **lucide-react**: Icon library.
- **vite**: Build tool and dev server.

## Getting Started

1.  **Backend Setup**:
    ```bash
    cd backend
    npm install
    # Create .env file with necessary keys
    npm run dev
    ```

2.  **Frontend Setup**:
    ```bash
    cd frontend
    npm install
    npm run dev
    ```
