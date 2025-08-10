const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  title: { type: String, required: true },
  SKU: { type: String, unique: true, required: true },
  price: { type: Number, required: true },
  stock: { type: Number, default: 0 },
  reorderLevel: { type: Number, default: 5 }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);