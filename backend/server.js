const fs = require("fs");
const path = require("path");
const express = require("express");
const cors = require("cors");

const db = require("./db.js");
const apiRoutes = require("./routes/api.js");

const app = express();

app.use(cors());
app.use(express.json());

// Apply the database schema on startup. schema.sql uses
// CREATE TABLE IF NOT EXISTS, so this is safe to run every boot.
const schemaPath = path.join(__dirname, "..", "database", "schema.sql");
if (fs.existsSync(schemaPath)) {
  const schema = fs.readFileSync(schemaPath, "utf-8");
  db.exec(schema);
}

// All generated endpoints live under /api.
app.use("/api", apiRoutes);

// Serve the Vite-built frontend (frontend/dist) as static assets. The build
// step runs `vite build`, so these files exist in deployed environments.
const distPath = path.join(__dirname, "..", "frontend", "dist");
app.use(express.static(distPath));

// Catch-all: serve index.html for any non-API route so client-side routing
// works. /api requests fall through to the 404 from the router above.
app.get("*", (req, res, next) => {
  if (req.path.startsWith("/api")) return next();
  res.sendFile(path.join(distPath, "index.html"));
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Backend listening on http://localhost:${PORT}`);
});
