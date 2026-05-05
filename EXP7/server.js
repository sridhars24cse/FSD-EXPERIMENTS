const express = require('express');
const itemRoutes = require('./routes');

const app = express();
const PORT = 3000;

// Middleware 1: Logger Middleware
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});

// Middleware 2: express.json() to parse JSON body
app.use(express.json());

// Serve static frontend files
app.use(express.static('public'));

// Main Route Prefix
app.use('/items', itemRoutes);

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
