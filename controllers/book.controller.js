const db = require("../db");
const { booksTable } = require("../models/book.model");
const { eq, ilike } = require("drizzle-orm");

// GET /books
// GET /books?search=node
exports.getAllBooks = async function (req, res) {
  const search = req.query.search;

  let books;

  if (search) {
    books = await db
      .select()
      .from(booksTable)
      .where(ilike(booksTable.title, `%${search}%`));
  } else {
    books = await db.select().from(booksTable);
  }

  return res.json(books);
};

// GET /books/:id
exports.getBookById = async function (req, res) {
  const id = req.params.id;

  const book = await db
    .select()
    .from(booksTable)
    .where(eq(booksTable.id, id));

  if (book.length === 0) {
    return res.status(404).json({
      error: "Book not found",
    });
  }

  return res.json(book[0]);
};

// POST /books
exports.createBook = async function (req, res) {
  const { title, description, authorId } = req.body;

  if (!title || title.trim() === "") {
    return res.status(400).json({
      error: "title is required",
    });
  }

  if (!authorId) {
    return res.status(400).json({
      error: "authorId is required",
    });
  }

  const newBook = await db
    .insert(booksTable)
    .values({
      title,
      description,
      authorId,
    })
    .returning();

  return res.status(201).json({
    message: "Book created successfully",
    book: newBook[0],
  });
};

// PUT /books/:id
exports.updateBook = async function (req, res) {
  const id = req.params.id;
  const { title, description } = req.body;

  const updatedBook = await db
    .update(booksTable)
    .set({
      ...(title && { title }),
      ...(description && { description }),
    })
    .where(eq(booksTable.id, id))
    .returning();

  if (updatedBook.length === 0) {
    return res.status(404).json({
      error: "Book not found",
    });
  }

  return res.json({
    message: "Book updated successfully",
    book: updatedBook[0],
  });
};

// DELETE /books/:id
exports.deleteBook = async function (req, res) {
  const id = req.params.id;

  const deletedBook = await db
    .delete(booksTable)
    .where(eq(booksTable.id, id))
    .returning();

  if (deletedBook.length === 0) {
    return res.status(404).json({
      error: "Book not found",
    });
  }

  return res.json({
    message: "Book deleted successfully",
    book: deletedBook[0],
  });
};

