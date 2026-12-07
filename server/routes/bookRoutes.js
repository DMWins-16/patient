const express = require("express");
const router = express.Router();
const Book = require("../models/Book");

router.post("/", async (req, res) => { 
    try {
const book = new Book(req.body);
       await book.save();
res.status(201).json({
           message: "Book Inserted"
        });
    } catch (error) {
res.status(500).json(error);
    }
});

// Node (bookRoutes.js)
router.put("/update/:bookno", async (req, res) => {
    try {
        await Book.findOneAndUpdate(
            { bookno: req.params.bookno },
            req.body, // Pass the updated data from React
            { new: true }
        );
        console.log("updated!");
                res.json({ message: "Book Updated" });

    } catch (error) {
        console.log("cant be updated!" + error);
        res.status(500).json(error);
    }
});

// Node (bookRoutes.js)
router.delete("/delete/:bookno", async (req, res) => {
    try {
       await Book.findOneAndDelete({ bookno: req.params.bookno } );
        console.log("deleted!");
                res.json({ message: "Book deleted" });

    } catch (error) {
        console.log("cant be deleted!" + error);
        res.status(500).json(error);
    }
});

module.exports = router;
