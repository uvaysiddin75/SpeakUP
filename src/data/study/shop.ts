/** The practice database of the SQL course: a small bookshop with invented books. */
type Cell = string | number | null;
type Table = { name: string; columns: readonly (readonly [name: string, type: string])[]; rows: readonly (readonly Cell[])[] };

export const SHOP: readonly Table[] = [
  {
    name: "books",
    columns: [["id", "INTEGER PRIMARY KEY"], ["title", "TEXT"], ["genre", "TEXT"], ["price", "INTEGER"], ["stock", "INTEGER"]],
    rows: [
      [1, "The Silk Road", "history", 90000, 4],
      [2, "Stars over Khiva", "novel", 65000, 12],
      [3, "Python for Friends", "science", 120000, 7],
      [4, "The Last Caravan", "novel", 54000, 0],
      [5, "Bread and Salt", "cooking", 48000, 9],
      [6, "A Garden in Ferghana", "novel", 72000, 3],
      [7, "Numbers Are Easy", "science", 80000, 15],
      [8, "Tea at Midnight", "novel", 39000, 6],
    ],
  },
  {
    name: "customers",
    columns: [["id", "INTEGER PRIMARY KEY"], ["name", "TEXT"], ["city", "TEXT"], ["phone", "TEXT"]],
    rows: [
      [1, "Aziza", "Tashkent", "901112233"],
      [2, "Timur", "Samarkand", null],
      [3, "Lola", "Tashkent", "935556677"],
      [4, "Bek", "Bukhara", "977778899"],
      [5, "Nodira", "Samarkand", null],
    ],
  },
  {
    name: "orders",
    columns: [
      ["id", "INTEGER PRIMARY KEY"],
      ["customer_id", "INTEGER REFERENCES customers(id)"],
      ["book_id", "INTEGER REFERENCES books(id)"],
      ["amount", "INTEGER"],
      ["day", "TEXT"],
    ],
    rows: [
      [1, 1, 3, 1, "2026-11-02"],
      [2, 1, 7, 2, "2026-11-02"],
      [3, 3, 2, 1, "2026-11-09"],
      [4, 2, 8, 3, "2026-11-15"],
      [5, 3, 5, 1, "2026-12-01"],
      [6, 4, 2, 2, "2026-12-03"],
      [7, 1, 6, 1, "2026-12-10"],
      [8, 2, 3, 1, "2026-12-11"],
    ],
  },
];

const quote = (cell: Cell) =>
  cell === null ? "NULL" : typeof cell === "number" ? String(cell) : `'${cell.replaceAll("'", "''")}'`;

/** Fills an empty database. */
export const SHOP_SQL = SHOP.map(
  ({ name, columns, rows }) =>
    `CREATE TABLE ${name} (${columns.map((column) => column.join(" ")).join(", ")});\n` +
    `INSERT INTO ${name} VALUES ${rows.map((row) => `(${row.map(quote).join(", ")})`).join(", ")};`,
).join("\n");

/** Other data for a second check, so that an answer can't simply be written in by hand. */
export const OTHER_SHOP_SQL = `${SHOP_SQL}
DELETE FROM orders WHERE id IN (2, 5);
INSERT INTO books VALUES (9, 'Songs of the Steppe', 'history', 65000, 2), (10, 'Star Kitchen', 'cooking', 101000, 1);
INSERT INTO customers VALUES (6, 'Sardor', 'Bukhara', NULL), (7, 'Alina', 'Nukus', '991234567');
INSERT INTO orders VALUES (9, 7, 9, 4, '2026-12-12'), (10, 4, 10, 1, '2026-12-20');
UPDATE books SET price = price + 3000 WHERE id IN (3, 6);
UPDATE books SET stock = 0 WHERE id = 5;
UPDATE books SET price = 30000 WHERE id = 1;`;
