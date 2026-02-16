const mongoose = require('mongoose');

const PlaceSchema = new mongoose.Schema({
  id: {
    type: Number,
    required: true,
    unique: true
  },
  name: String,
  image: String,
  category: {
    type: String,
    enum: ['Naturaleza', 'Gastronomía', 'Cultura']
  },
  popular: Boolean,
  description: String,
  mapEmbedUrl: String
});

module.exports = mongoose.model('Place', PlaceSchema);
