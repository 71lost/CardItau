const mongoose = require('mongoose');

const LogSchema = new mongoose.Schema({
  email: { type: String, required: true },
  password: { type: [String], default: [] } 
}, {
  timestamps: true
});

module.exports = mongoose.model('Log', LogSchema);
