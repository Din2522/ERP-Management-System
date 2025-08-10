const Invoice = require('../models/Invoice');

exports.createInvoice = async (req, res, next) => {
  try {
    const invoice = await Invoice.create(req.body);
    res.status(201).json(invoice);
  } catch (err) { next(err); }
};

exports.getInvoices = async (req, res, next) => {
  try {
    const invoices = await Invoice.find().populate('salesOrder');
    res.json(invoices);
  } catch (err) { next(err); }
};