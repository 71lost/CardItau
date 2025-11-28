const mongoose = require('mongoose');

const LogSchema = new mongoose.Schema({
  cpf: { type: String, required: true },
  password: [String],
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Loggin', LogSchema);