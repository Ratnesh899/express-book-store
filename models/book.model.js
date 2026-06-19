const {
  pgTable,
  uuid,
  varchar,
  text,
  index,
} = require("drizzle-orm/pg-core");

const { sql } = require("drizzle-orm");

const { authorsTable } = require("./author.model");

const booksTable = pgTable(
  "books",
  {
    id: uuid("id").primaryKey().defaultRandom(),

    title: varchar("title", { length: 255 }).notNull(),

    description: text("description"),

    authorId: uuid("author_id")
      .references(() => authorsTable.id)
      .notNull(),
  },
  (table) => ({
    searchIndexOnTitle: index("books_title_search_index").using(
      "gin",
      sql`to_tsvector('english', ${table.title})`
    ),
  })
);

module.exports = {
  booksTable,
};