const PurchaseOrder = require('../models/PurchaseOrder');

exports.getPurchaseOrders = async (req, res, next) => {
  try {
    const orders = await PurchaseOrder.find().populate('supplier').populate('products.product');
    res.json(orders);
  } catch (err) { next(err); }
};

exports.createPurchaseOrder = async (req, res, next) => {
  try {
    const order = await PurchaseOrder.create(req.body);
    res.status(201).json(order);
  } catch (err) { next(err); }
};

exports.updatePurchaseOrder = async (req, res, next) => {
  try {
    const order = await PurchaseOrder.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(order);
  } catch (err) { next(err); }
};