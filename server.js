
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');

// Create Express app
const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// MongoDB connection
mongoose.connect('mongodb://root:12345@mongo:27017/usersdb?authSource=admin', {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log('✅ Connected to MongoDB'))
.catch(err => console.error('❌ MongoDB connection error:', err));


// Define a User schema
const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true }
});

// Create a model from the schema
const User = mongoose.model('User', userSchema);

// Route to handle form submission
app.post('/submit-user', async (req, res) => {
    try {
        const { name, email, phone } = req.body;

        // Create and save a new user
        const newUser = new User({ name, email, phone });
        await newUser.save();

        res.status(201).json({ message: 'User added successfully!', user: newUser });
    } catch (err) {
        res.status(500).json({ error: 'Failed to add user', details: err.message });
    }
});

// Start the server
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});
