const SalesOrder = require('../models/SalesOrder');

exports.getSalesOrders = async (req, res, next) => {
  try {
    const orders = await SalesOrder.find().populate('customer').populate('products.product');
    res.json(orders);
  } catch (err) { next(err); }
};

exports.createSalesOrder = async (req, res, next) => {
  try {
    const order = await SalesOrder.create(req.body);
    res.status(201).json(order);
  } catch (err) { next(err); }
};

exports.updateSalesOrder = async (req, res, next) => {
  try {
    const order = await SalesOrder.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(order);
  } catch (err) { next(err); }
};