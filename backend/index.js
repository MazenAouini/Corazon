import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import Newsletter from './Models/Newsletter.js';
import connectToDB from './Config/db.js';
import { sendNotification } from './Config/nodemail.js';
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
connectToDB();

// Routes
app.get('/', (req, res) => {
    res.send('Corazon Events API is running');
});

// Newsletter Endpoint
app.post('/api/newsletter', async (req, res) => {
    try {
        const { email, name, address, phone, birthday } = req.body;

        if (!email || !name) {
            return res.status(400).json({ message: 'Email and Name are required' });
        }

        const existingSubscriber = await Newsletter.findOne({ email });
        if (existingSubscriber) {
            return res.status(409).json({ message: 'Email already subscribed' });
        }

        const newSubscriber = new Newsletter({ email, name, address, phone, birthday });
        await newSubscriber.save();

        // Send email notification to admin with all data
        await sendNotification({ email, name, address, phone, birthday });

        res.status(201).json({ message: 'Successfully subscribed to the newsletter!' });
    } catch (error) {
        console.error('Newsletter Subscription Error:', error);
        res.status(500).json({ message: 'Server error, please try again later.' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
