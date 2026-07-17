import express from "express";
import cors from "cors";
import path from "node:path";
import { fileURLToPath } from "node:url";
import dataRouter from "./routes/data.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3001;
const clientDist = path.join(__dirname, "..", "client", "dist");

app.use(cors());
app.use(express.json());

app.use("/api", dataRouter);

// Single-server deploy: serve the built client as static files and
// fall back to index.html for client-side routing.
app.use(express.static(clientDist));
app.get(/^(?!\/api).*/, (req, res) => {
  res.sendFile(path.join(clientDist, "index.html"), (err) => {
    if (err) res.status(404).send("Not found. Run `npm run build` first.");
  });
});

app.listen(PORT, () => {
  console.log(`API + client listening on http://localhost:${PORT}`);
});
