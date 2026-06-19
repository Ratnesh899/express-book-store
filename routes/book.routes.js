const express = require("express");
const controller = require("../controllers/book.controller");

const router = express.Router();

// GET all books
router.get("/", controller.getAllBooks);

// GET book by ID
router.get("/:id", controller.getBookById);

// CREATE book
router.post("/", controller.createBook);

// UPDATE book
router.put("/:id", controller.updateBook);

// DELETE book
router.delete("/:id", controller.deleteBook);

module.exports = router;