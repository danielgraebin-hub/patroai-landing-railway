import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(express.static(path.join(__dirname, "public"), { etag: true, maxAge: "1h" }));

function detectLang(acceptLanguage = "") {
  const s = String(acceptLanguage).toLowerCase();
  if (s.includes("pt-br") || s.includes("pt")) return "pt";
  return "en";
}

app.get("/", (req, res) => {
  const cookie = req.headers.cookie || "";
  const match = cookie.match(/(?:^|;\s*)lang=(pt|en)(?:;|$)/);
  if (match?.[1]) return res.redirect(`/${match[1]}/`);
  const lang = detectLang(req.headers["accept-language"]);
  return res.redirect(`/${lang}/`);
});

app.get("/health", (_req, res) => res.status(200).send("ok"));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Patroai landing listening on :${PORT}`));
