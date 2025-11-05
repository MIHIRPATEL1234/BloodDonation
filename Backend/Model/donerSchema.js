const mongoose = require('mongoose');

const donerSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, unique: true, required: true },
    password: { type: String, required: true },
    bloodGroup: { type: String, required: true },
    role: { type: String},
    anyDisease: { type: String, default: 'No' },
    anyMedicine: { type: String, default: 'No' }
});
module.exports = mongoose.model('Doner',donerSchema);