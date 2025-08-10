const Customer = require('../models/Customer');

exports.getCustomers = async (req, res, next) => {
  try {
    const customers = await Customer.find();
    res.json(customers);
  } catch (err) { next(err); }
};

exports.createCustomer = async (req, res, next) => {
  try {
    const cust = await Customer.create(req.body);
    res.status(201).json(cust);
  } catch (err) { next(err); }
};

exports.updateCustomer = async (req, res, next) => {
  try {
    const cust = await Customer.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(cust);
  } catch (err) { next(err); }
};

exports.deleteCustomer = async (req, res, next) => {
  try {
    await Customer.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) { next(err); }
};