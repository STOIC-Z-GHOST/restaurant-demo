import "dotenv/config";
import { and, eq } from "drizzle-orm";
import { db } from "../db";
import { menuItems } from "../db/schema";

// Adds Doro Wet (breakfast + lunch) and Mulmul Bread to the EXISTING menu.
// Inserts only what isn't there yet (matched by name + category), and never
// touches existing rows, reservations or the gallery. Safe to run twice:
//   pnpm db:add-menu
// Prices are in cents. They are placeholders: change them to yours.
const additions = [
  {
    name: "Doro Wet",
    description:
      "Chicken slow-cooked in a deep berbere sauce, with hard-boiled eggs and fresh ayib cheese, served on injera. Rich, spicy, and meant to be eaten with your hands.",
    price: 1400,
    category: "lunch" as const,
    ingredients: ["Chicken", "Berbere spice", "Niter kibbeh (spiced butter)", "Onions", "Garlic", "Ginger", "Hard-boiled eggs", "Ayib (fresh cheese)", "Injera"],
    dietaryTags: ["spicy"],
    imageUrl: "/images/menu/doro-wet.webp",
    available: true,
  },
  {
    name: "Doro Wet",
    description:
      "The same slow-cooked berbere chicken in a smaller morning plate, with a hard-boiled egg and ayib cheese, served with injera.",
    price: 1100,
    category: "breakfast" as const,
    ingredients: ["Chicken", "Berbere spice", "Niter kibbeh (spiced butter)", "Onions", "Garlic", "Ginger", "Hard-boiled egg", "Ayib (fresh cheese)", "Injera"],
    dietaryTags: ["spicy"],
    imageUrl: "/images/menu/doro-wet.webp",
    available: true,
  },
  {
    name: "Mulmul Bread",
    description:
      "A soft, spongy Ethiopian wheat bread, baked in small rounds and traditionally made for holidays. Served sliced and warm, for dipping or to sit beside a cup of buna.",
    price: 400,
    category: "breakfast" as const,
    ingredients: ["Wheat flour", "Yeast", "Water", "Salt"],
    dietaryTags: ["vegetarian"],
    imageUrl: "/images/menu/mulmul-bread.webp",
    available: true,
  },
];

async function main() {
  let added = 0;
  for (const row of additions) {
    const existing = await db
      .select({ id: menuItems.id })
      .from(menuItems)
      .where(and(eq(menuItems.name, row.name), eq(menuItems.category, row.category)));
    if (existing.length === 0) {
      await db.insert(menuItems).values(row);
      added++;
    }
  }
  console.log(`Added ${added} menu item(s).`);
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
