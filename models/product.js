const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
    name: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    category: { 
        type: String, 
        required: true,
        enum: ['Men', 'Women', 'Accessories', 'Shoes', 'Unisex'] 
    },
    size: { type: String, required: false }
}, { timestamps: true });

module.exports = mongoose.model('Product', ProductSchema);