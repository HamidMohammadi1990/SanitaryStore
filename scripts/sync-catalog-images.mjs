import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "public", "images", "stock");

const catalog = [
  {
    file: "faucet.jpg",
    url: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1800&q=85",
  },
  {
    file: "basin.jpg",
    url: "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1800&q=85",
  },
  {
    file: "bath-luxury.jpg",
    url: "https://images.unsplash.com/photo-1600566752355-35792de48073?auto=format&fit=crop&w=1800&q=85",
  },
  {
    file: "bath-modern.jpg",
    url: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1800&q=85",
  },
  {
    file: "shower.jpg",
    url: "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1800&q=85",
  },
  {
    file: "toilet.jpg",
    url: "https://images.unsplash.com/photo-1584622781564-1d987aadf56c?auto=format&fit=crop&w=1800&q=85",
  },
  {
    file: "kitchen.jpg",
    url: "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1800&q=85",
  },
  {
    file: "cooktop.jpg",
    url: "https://images.unsplash.com/photo-1556912173-46c336c7fd55?auto=format&fit=crop&w=1800&q=85",
  },
  {
    file: "oven.jpg",
    url: "https://images.unsplash.com/photo-1574269909862-7c1c5a5e0c0e?auto=format&fit=crop&w=1800&q=85",
  },
  {
    file: "sink.jpg",
    url: "https://images.unsplash.com/photo-1484154218852-bd5d506dca31?auto=format&fit=crop&w=1800&q=85",
  },
  {
    file: "interior.jpg",
    url: "https://images.unsplash.com/photo-1600585154340-0efd35072a51?auto=format&fit=crop&w=1800&q=85",
  },
  {
    file: "mirror.jpg",
    url: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1800&q=85",
  },
  {
    file: "hero.jpg",
    url: "https://images.unsplash.com/photo-1600585154340-0efd35072a51?auto=format&fit=crop&w=2200&q=88",
  },
  {
    file: "basin-ceramic.jpg",
    url: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1800&q=85",
  },
  {
    file: "basin-stone.jpg",
    url: "https://images.unsplash.com/photo-1600566752229-250ed9c8dfc7?auto=format&fit=crop&w=1800&q=85",
  },
  {
    file: "basin-vanity.jpg",
    url: "https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=1800&q=85",
  },
];

fs.mkdirSync(outDir, { recursive: true });

for (const item of catalog) {
  const target = path.join(outDir, item.file);
  if (fs.existsSync(target) && fs.statSync(target).size > 10_000) {
    console.log(`skip ${item.file}`);
    continue;
  }
  process.stdout.write(`fetch ${item.file}... `);
  const res = await fetch(item.url, { redirect: "follow" });
  if (!res.ok) {
    console.log(`FAIL ${res.status}`);
    continue;
  }
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(target, buf);
  console.log(`${Math.round(buf.length / 1024)}KB`);
}

console.log("done.");