const path = require("path");
const Database = require("better-sqlite3");

// Single shared connection to a local SQLite file living next to this backend.
const db = new Database(path.join(__dirname, "data.db"));
db.pragma("journal_mode = WAL");

module.exports = db;
