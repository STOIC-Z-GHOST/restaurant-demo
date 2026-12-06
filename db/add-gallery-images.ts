import "dotenv/config";
import { eq } from "drizzle-orm";
import { db } from "../db";
import { galleryImages } from "../db/schema";

// Adds the coffee-ceremony photos to the EXISTING gallery. Inserts only what
// isn't there yet (matched by image path) and never deletes or reorders
// anything, so it is safe to run more than once: `pnpm db:add-gallery`.
const additions = [
  { imageUrl: "/images/gallery/coffee-ceremony-cups.webp", caption: "Buna: the cups poured, the incense lit", sortOrder: 4 },
  { imageUrl: "/images/gallery/coffee-ceremony-jebena.webp", caption: "The jebena, ready for the second round", sortOrder: 5 },
];

async function main() {
  let added = 0;
  for (const row of additions) {
    const existing = await db
      .select({ id: galleryImages.id })
      .from(galleryImages)
      .where(eq(galleryImages.imageUrl, row.imageUrl));
    if (existing.length === 0) {
      await db.insert(galleryImages).values(row);
      added++;
    }
  }
  console.log(`Added ${added} gallery image(s).`);
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
