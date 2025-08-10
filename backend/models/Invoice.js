const mongoose = require('mongoose');

const invoiceSchema = new mongoose.Schema({
  salesOrder: { type: mongoose.Schema.Types.ObjectId, ref: 'SalesOrder', required: true },
  issueDate: { type: Date, default: Date.now },
  totalAmount: Number
}, { timestamps: true });

module.exports = mongoose.model('Invoice', invoiceSchema);