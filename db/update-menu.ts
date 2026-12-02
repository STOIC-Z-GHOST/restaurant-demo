import "dotenv/config";
import { eq } from "drizzle-orm";
import { db } from "../db";
import { menuItems } from "../db/schema";

// Updates the wording, ingredients and dietary tags of the EXISTING menu rows
// (matched by dish name) so they describe the new photos. Unlike db:seed it
// inserts nothing and deletes nothing, so reservations, prices, images and
// gallery rows are left exactly as they are. Safe to run more than once.
const updates = [
  {
    name: "Avocado Toast",
    description: "Smashed avocado on toasted seeded sourdough with a fried egg on top. The chili flakes bring a little heat and the chives keep it fresh.",
    ingredients: ["Sourdough bread", "Avocado", "Fried egg", "Chili flakes", "Chives"],
    dietaryTags: ["vegetarian"],
  },
  {
    name: "Greek Yogurt Bowl",
    description: "Thick Greek yogurt piled with raspberries, blackberries and blueberries, with granola for crunch. A light way to start the morning.",
    ingredients: ["Greek yogurt", "Mixed berries", "Granola"],
    dietaryTags: ["vegetarian"],
  },
  {
    name: "Grilled Chicken Salad",
    description: "Grilled chicken on crisp greens with roasted butternut squash and apple for sweetness, cranberries and pecans for chew, and bacon and crumbled cheese for salt. Finished with a boiled egg and our house vinaigrette.",
    ingredients: ["Grilled chicken", "Mixed greens", "Butternut squash", "Apple", "Dried cranberries", "Pecans", "Bacon", "Crumbled cheese", "Boiled egg", "Cherry tomatoes"],
    dietaryTags: [],
  },
  {
    name: "Pesto Penne",
    description: "Penne tossed in basil pesto we make in-house, with pine nuts and shaved parmesan. Simple, bright, and an easy lunch.",
    ingredients: ["Penne pasta", "Basil pesto", "Pine nuts", "Parmesan"],
    dietaryTags: ["vegetarian"],
  },
  {
    name: "Pan-Seared Salmon",
    description: "Spice-crusted salmon over asparagus, peas, baby potatoes and cherry tomatoes, with fresh lemon and herbs to cut through the spice. The lighter dinner on the menu.",
    ingredients: ["Salmon", "Asparagus", "Green peas", "Baby potatoes", "Cherry tomatoes", "Lemon"],
    dietaryTags: ["gluten-free"],
  },
  {
    name: "Ribeye Steak",
    description: "A 21-day dry-aged ribeye, grilled and finished with rosemary butter and roasted garlic. Deep, beefy flavor; we would order it medium-rare.",
    ingredients: ["Ribeye steak", "Rosemary butter", "Roasted garlic"],
    dietaryTags: ["gluten-free"],
  },
  {
    name: "Wild Mushroom Risotto",
    description: "Arborio rice cooked slowly with chanterelles and wild mushrooms, finished with butter, parmesan and a little truffle oil. Rich, earthy and filling enough to be the whole meal.",
    ingredients: ["Arborio rice", "Wild mushrooms", "Truffle oil", "Parmesan"],
    dietaryTags: ["vegetarian", "gluten-free"],
  },
  {
    name: "Espresso",
    description: "A classic double shot of locally roasted espresso, pulled to order.",
    ingredients: ["Espresso"],
    dietaryTags: ["vegan", "vegetarian", "gluten-free"],
  },
  {
    name: "Oat Milk Latte",
    description: "Espresso steamed with oat milk. Smooth, mellow, and an easy first order of the morning.",
    ingredients: ["Espresso", "Oat milk"],
    dietaryTags: ["vegan", "vegetarian"],
  },
  {
    name: "Sparkling Lime",
    description: "House-carbonated water with fresh lime, orange slices and mint. Crisp and refreshing, and good alongside anything rich.",
    ingredients: ["Sparkling water", "Fresh lime", "Orange slices", "Mint leaves"],
    dietaryTags: ["vegan", "vegetarian", "gluten-free"],
  },
  {
    name: "Dark Chocolate Lava Cake",
    description: "Warm dark chocolate cake with a molten center, served with vanilla ice cream and fresh raspberries. Good to share, or not.",
    ingredients: ["Dark chocolate", "Vanilla ice cream", "Raspberries", "Mint leaves"],
    dietaryTags: ["vegetarian"],
  },
];

async function run() {
  for (const u of updates) {
    const rows = await db
      .update(menuItems)
      .set({
        description: u.description,
        ingredients: u.ingredients,
        dietaryTags: u.dietaryTags,
        updatedAt: new Date(),
      })
      .where(eq(menuItems.name, u.name))
      .returning({ id: menuItems.id });
    console.log(`${rows.length ? "updated" : "NOT FOUND"}: ${u.name}`);
  }
  process.exit(0);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
