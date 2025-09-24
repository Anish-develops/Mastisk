# Mastisk Backend API

Backend service for the Mastisk application.

## Setup

```bash
# Install dependencies
npm install

# Create .env file
cp .env.example .env
# Edit .env with your configuration

# Run development server
npm run dev
```

## Available Scripts

-   `npm run dev`: Start development server with hot reload
-   `npm start`: Start production server
-   `npm run lint`: Lint the code
-   `npm test`: Run tests

## Project Structure

```
.
├── node_modules/       # Dependencies
├── src/                # Source code
│   ├── controllers/    # Route controllers
│   ├── db/             # Database setup and connection
│   ├── middlewares/    # Custom middlewares
│   ├── models/         # Data models
│   ├── routes/         # API routes
│   ├── utils/          # Utility functions
│   ├── validators/     # Input validation
│   ├── app.js          # Express app setup
│   └── index.js        # Application entry point
├── .env                # Environment variables
├── .gitignore          # Git ignore file
├── package.json        # Project metadata and dependencies
└── README.md           # Project documentation
```

## API Documentation

API endpoints will be documented here.
