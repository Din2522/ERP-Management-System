const GRN = require('../models/GRN');

exports.createGRN = async (req, res, next) => {
  try {
    const grn = await GRN.create(req.body);
    res.status(201).json(grn);
  } catch (err) { next(err); }
};

exports.getGRNs = async (req, res, next) => {
  try {
    const grns = await GRN.find().populate('purchaseOrder');
    res.json(grns);
  } catch (err) { next(err); }
};

exports.updateGRN = async (req, res, next) => {
  try {
    const grn = await GRN.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!grn) return res.status(404).json({ message: 'GRN not found' });
    res.json(grn);
  } catch (err) { next(err); }
};

exports.deleteGRN = async (req, res, next) => {
  try {
    const grn = await GRN.findByIdAndDelete(req.params.id);
    if (!grn) return res.status(404).json({ message: 'GRN not found' });
    res.json({ message: 'GRN deleted successfully' });
  } catch (err) { next(err); }
};