import { Router } from "express";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(__dirname, "..", "data");

async function readJson(fileName) {
  const raw = await readFile(path.join(dataDir, fileName), "utf-8");
  return JSON.parse(raw);
}

function resource(router, name, fileName) {
  router.get(`/${name}`, async (req, res) => {
    try {
      res.json(await readJson(fileName));
    } catch (err) {
      res.status(500).json({ error: `Failed to read ${fileName}` });
    }
  });

  // TODO(backoffice): implement POST /${name} once an authenticated
  // backoffice replaces these static JSON files with a real data store.
  router.post(`/${name}`, (req, res) => {
    res.status(501).json({ error: "Not implemented" });
  });

  // TODO(backoffice): implement PUT /${name}/:id for authenticated edits.
  router.put(`/${name}/:id`, (req, res) => {
    res.status(501).json({ error: "Not implemented" });
  });

  // TODO(backoffice): implement DELETE /${name}/:id for authenticated edits.
  router.delete(`/${name}/:id`, (req, res) => {
    res.status(501).json({ error: "Not implemented" });
  });
}

const router = Router();

resource(router, "profile", "profile.json");
resource(router, "experience", "experience.json");
resource(router, "education", "education.json");
resource(router, "projects", "projects.json");
resource(router, "wordpress-projects", "wordpressProjects.json");
resource(router, "skills", "skills.json");

export default router;
