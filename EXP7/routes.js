const express = require('express');
const router = express.Router();

// In-memory array for data storage
let items = [];
let currentId = 1;

// Simple Validation Middleware for POST/PUT
const validateItem = (req, res, next) => {
    const { name, quantity } = req.body;
    if (!name || quantity === undefined) {
        return res.status(400).send({ error: "Name and quantity are required." });
    }
    next();
};

// 1. GET /items - Return all inventory items
router.get('/', (req, res) => {
    res.send(items);
});

// 2. GET /items/:id - Return single item
router.get('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const item = items.find(i => i.id === id);
    if (!item) {
        return res.status(404).send({ error: "Item not found." });
    }
    res.send(item);
});

// 3. POST /items - Add new item (name, quantity)
router.post('/', validateItem, (req, res) => {
    const newItem = {
        id: currentId++,
        name: req.body.name,
        quantity: req.body.quantity
    };
    items.push(newItem);
    res.status(201).send(newItem);
});

// 4. PUT /items/:id - Update item quantity
router.put('/:id', validateItem, (req, res) => {
    const id = parseInt(req.params.id);
    const item = items.find(i => i.id === id);
    
    if (!item) {
        return res.status(404).send({ error: "Item not found." });
    }
    
    item.name = req.body.name;
    item.quantity = req.body.quantity;
    
    res.send(item);
});

// 5. DELETE /items/:id - Remove item
router.delete('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = items.findIndex(i => i.id === id);
    
    if (index === -1) {
        return res.status(404).send({ error: "Item not found." });
    }
    
    const deletedItem = items.splice(index, 1);
    res.send(deletedItem[0]);
});

module.exports = router;
