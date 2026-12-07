const mongoose = require("mongoose");
const bookSchema = new mongoose.Schema({
bookno: {
        type: Number,
        required: true,
        unique: true
    },

bookname: {
        type: String,
        required: true
    },

    author: {
        type: String,
        required: true
    },

    subject: {
        type: String,
        required: true
    },

    price: {
        type: Number,
        required: true
    }

});

module.exports = mongoose.model("Book",bookSchema);
