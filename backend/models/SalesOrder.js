const mongoose = require('mongoose');

const salesOrderSchema = new mongoose.Schema({
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true },
  products: [
    { product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' }, qty: Number }
  ],
  status: { type: String, enum: ['pending', 'shipped', 'completed'], default: 'pending' },
  totalPrice: Number
}, { timestamps: true });

module.exports = mongoose.model('SalesOrder', salesOrderSchema);