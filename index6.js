require("dotenv/config");

const express = require("express");

const app = express();

const PORT = 8000;

const bookRouter = require("./routes/book.routes");
const authorRouter = require("./routes/author.routes");

// Middleware
app.use(express.json());

// Routes
app.use("/books", bookRouter);
app.use("/authors", authorRouter);

app.listen(PORT, () => {
  console.log(`HTTP server is running on PORT ${PORT}`);
});