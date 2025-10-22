const express = require('express');
const router = express.Router();

// Temporary in-memory products array
let products = [
    { id: 1, name: "Laptop", price: 1200 },
    { id: 2, name: "Phone", price: 800 }
];

// GET /products - send all products
router.get('/', (req, res) => {
    res.json(products);
});

// POST /products - add a new product
router.post('/', (req, res) => {
    const newProduct = req.body;
    newProduct.id = products.length + 1;
    products.push(newProduct);
    res.status(201).json(newProduct);
});

module.exports = router;
