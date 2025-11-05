const mongoose = require('mongoose');

const recipientSchema = new mongoose.Schema({
  name: { type: String, required: true ,unique:true},
  email: { type: String, required: true },
  password: { type: String, required: true },
  bloodGroup: { type: String, required: true },
  unitsRequired: { type: Number, required: true },
  hospital: { type: String, required: true },
  message: { type: String }
});

module.exports = mongoose.model('Recipient', recipientSchema);