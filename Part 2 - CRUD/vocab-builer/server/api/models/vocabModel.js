const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const VocabSchema = new Schema({
  english: {
    type: String,
    required: 'Please enter the English word'
  },
  german: {
    type: String,
    required: 'Please enter the German word'
  },
  vietnamese: {
    type: String,
    required: 'Please enter the Vietnamese word'
  }
}, { collection: 'words' });

module.exports = mongoose.model('Vocab', VocabSchema);