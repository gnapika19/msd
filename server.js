const express = require('express');
const cors = require('cors');
const http = require('http');
const os = require('os');
const productRoutes = require('./routes/products');

const app = express();
const PORT = 4000;

// Middleware
app.use(cors());
app.use(express.json());

// HTTP module to log every request
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// Routes
app.use('/products', productRoutes);

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log('System Info:');
    console.log(`Platform: ${os.platform()}`);
    console.log(`CPU Cores: ${os.cpus().length}`);
});
