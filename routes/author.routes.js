const express = require("express");
const db = require("../db");

const { authorsTable } = require("../models/author.model");
const { booksTable } = require("../models/book.model");
const { eq } = require("drizzle-orm");

const router = express.Router();

// GET all authors
router.get("/", async (req, res) => {
  const authors = await db.select().from(authorsTable);

  return res.json(authors);
});

// GET books of one author
router.get("/:id/books", async (req, res) => {
  const books = await db
    .select()
    .from(booksTable)
    .where(eq(booksTable.authorId, req.params.id));

  return res.json(books);
});

// GET author by ID
router.get("/:id", async (req, res) => {
  const authors = await db
    .select()
    .from(authorsTable)
    .where(eq(authorsTable.id, req.params.id));

  if (authors.length === 0) {
    return res.status(404).json({
      error: `Author with id ${req.params.id} does not exist`,
    });
  }

  return res.json(authors[0]);
});

// CREATE author
router.post("/", async (req, res) => {
  const { firstName, lastName, email } = req.body;

  if (!firstName || firstName.trim() === "") {
    return res.status(400).json({
      error: "firstName is required",
    });
  }

  if (!lastName || lastName.trim() === "") {
    return res.status(400).json({
      error: "lastName is required",
    });
  }

  if (!email || email.trim() === "") {
    return res.status(400).json({
      error: "email is required",
    });
  }

  const newAuthor = await db
    .insert(authorsTable)
    .values({
      firstName,
      lastName,
      email,
    })
    .returning();

  return res.status(201).json({
    message: "Author created successfully",
    author: newAuthor[0],
  });
});

// DELETE author
router.delete("/:id", async (req, res) => {
  const deletedAuthor = await db
    .delete(authorsTable)
    .where(eq(authorsTable.id, req.params.id))
    .returning();

  if (deletedAuthor.length === 0) {
    return res.status(404).json({
      error: `Author with id ${req.params.id} does not exist`,
    });
  }

  return res.json({
    message: "Author deleted successfully",
    author: deletedAuthor[0],
  });
});

module.exports = router;