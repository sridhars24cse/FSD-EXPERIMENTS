const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = 8080;
const SECRET_KEY = 'supersecret_ecommerce_key';

app.use(express.json());

// Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/ecommerce_db')
.then(() => console.log('✅ Connected to MongoDB (ecommerce_db)'))
.catch(err => console.error('❌ MongoDB Connection Error:', err));

// Mongoose Models
const userSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    cart: [{ 
        productName: String, 
        price: Number, 
        quantity: Number 
    }]
});
const User = mongoose.model('User', userSchema);

const productSchema = new mongoose.Schema({
    name: String,
    price: Number,
    image: String
});
const Product = mongoose.model('Product', productSchema);

// Seed Products (if empty)
async function seedProducts() {
    const count = await Product.countDocuments();
    if (count === 0) {
        await Product.insertMany([
            { name: 'Smartphone', price: 500, image: '📱' },
            { name: 'Laptop', price: 1200, image: '💻' },
            { name: 'Headphones', price: 100, image: '🎧' },
        ]);
        console.log('Seeded initial products!');
    }
}
seedProducts();

// Middleware to verify JWT
const authenticate = (req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ error: 'Unauthorized' });

    try {
        const decoded = jwt.verify(token, SECRET_KEY);
        req.userId = decoded.userId;
        next();
    } catch (err) {
        res.status(401).json({ error: 'Invalid Token' });
    }
};

// --- ROUTES ---

// 1. User Registration
app.post('/api/auth/register', async (req, res) => {
    try {
        const { username, password } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = new User({ username, password: hashedPassword, cart: [] });
        await user.save();
        res.status(201).json({ message: 'User registered successfully!' });
    } catch (err) {
        res.status(400).json({ error: 'Username already exists' });
    }
});

// 2. User Login
app.post('/api/auth/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = await User.findOne({ username });
        if (!user) return res.status(400).json({ error: 'User not found' });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ error: 'Incorrect password' });

        const token = jwt.sign({ userId: user._id }, SECRET_KEY, { expiresIn: '1h' });
        res.json({ token, username });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 3. Get Products
app.get('/api/products', async (req, res) => {
    const products = await Product.find();
    res.json(products);
});

// 4. Get Cart
app.get('/api/cart', authenticate, async (req, res) => {
    const user = await User.findById(req.userId);
    res.json(user.cart);
});

// 5. Add to Cart
app.post('/api/cart', authenticate, async (req, res) => {
    const { productName, price } = req.body;
    const user = await User.findById(req.userId);
    
    const existingItem = user.cart.find(i => i.productName === productName);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        user.cart.push({ productName, price, quantity: 1 });
    }
    
    await user.save();
    res.json(user.cart);
});

// 6. Clear Cart (Checkout)
app.post('/api/checkout', authenticate, async (req, res) => {
    const user = await User.findById(req.userId);
    user.cart = [];
    await user.save();
    res.json({ message: 'Checkout successful!' });
});

app.listen(PORT, () => {
    console.log(`E-Commerce API running on http://localhost:${PORT}`);
});
