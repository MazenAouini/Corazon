import mongoose from 'mongoose';

const NewsletterSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
        match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please fill a valid email address']
    },
    name: { type: String, required: true },
    address: { type: String },
    phone: { type: String },
    birthday: { type: String },
    subscribedAt: {
        type: Date,
        default: Date.now
    }
});

export default mongoose.model('Newsletter', NewsletterSchema);
