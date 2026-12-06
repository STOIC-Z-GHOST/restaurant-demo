import "dotenv/config";
import { db } from "../db";
import { menuItems, galleryImages } from "../db/schema";

async function seed() {
  console.log("Seeding menu items...");

  await db.insert(menuItems).values([
    // ---------- breakfast ----------
    {
      name: "Avocado Toast",
      description: "Smashed avocado on toasted seeded sourdough with a fried egg on top. The chili flakes bring a little heat and the chives keep it fresh.",
      price: 1200,
      category: "breakfast",
      ingredients: ["Sourdough bread", "Avocado", "Fried egg", "Chili flakes", "Chives"],
      dietaryTags: ["vegetarian"],
      imageUrl: "/images/menu/avocado-toast.webp",
      available: true,
    },
    {
      name: "Greek Yogurt Bowl",
      description: "Thick Greek yogurt piled with raspberries, blackberries and blueberries, with granola for crunch. A light way to start the morning.",
      price: 900,
      category: "breakfast",
      ingredients: ["Greek yogurt", "Mixed berries", "Granola"],
      dietaryTags: ["vegetarian"],
      imageUrl: "/images/menu/yogurt-bowl.webp",
      available: true,
    },

    // ---------- lunch ----------
    {
      name: "Grilled Chicken Salad",
      description: "Grilled chicken on crisp greens with roasted butternut squash and apple for sweetness, cranberries and pecans for chew, and bacon and crumbled cheese for salt. Finished with a boiled egg and our house vinaigrette.",
      price: 1450,
      category: "lunch",
      ingredients: ["Grilled chicken", "Mixed greens", "Butternut squash", "Apple", "Dried cranberries", "Pecans", "Bacon", "Crumbled cheese", "Boiled egg", "Cherry tomatoes"],
      dietaryTags: [],
      imageUrl: "/images/menu/chicken-salad.webp",
      available: true,
    },
    {
      name: "Pesto Penne",
      description: "Penne tossed in basil pesto we make in-house, with pine nuts and shaved parmesan. Simple, bright, and an easy lunch.",
      price: 1350,
      category: "lunch",
      ingredients: ["Penne pasta", "Basil pesto", "Pine nuts", "Parmesan"],
      dietaryTags: ["vegetarian"],
      imageUrl: "/images/menu/pesto-penne.webp",
      available: true,
    },

    // ---------- dinner ----------
    {
      name: "Pan-Seared Salmon",
      description: "Spice-crusted salmon over asparagus, peas, baby potatoes and cherry tomatoes, with fresh lemon and herbs to cut through the spice. The lighter dinner on the menu.",
      price: 2200,
      category: "dinner",
      ingredients: ["Salmon", "Asparagus", "Green peas", "Baby potatoes", "Cherry tomatoes", "Lemon"],
      dietaryTags: ["gluten-free"],
      imageUrl: "/images/menu/salmon.webp",
      available: true,
    },
    {
      name: "Ribeye Steak",
      description: "A 21-day dry-aged ribeye, grilled and finished with rosemary butter and roasted garlic. Deep, beefy flavor; we would order it medium-rare.",
      price: 3200,
      category: "dinner",
      ingredients: ["Ribeye steak", "Rosemary butter", "Roasted garlic"],
      dietaryTags: ["gluten-free"],
      imageUrl: "/images/menu/ribeye.webp",
      available: true,
    },
    {
      name: "Wild Mushroom Risotto",
      description: "Arborio rice cooked slowly with chanterelles and wild mushrooms, finished with butter, parmesan and a little truffle oil. Rich, earthy and filling enough to be the whole meal.",
      price: 1900,
      category: "dinner",
      ingredients: ["Arborio rice", "Wild mushrooms", "Truffle oil", "Parmesan"],
      dietaryTags: ["vegetarian", "gluten-free"],
      imageUrl: "/images/menu/risotto.webp",
      available: true,
    },

    // ---------- drinks ----------
    {
      name: "Espresso",
      description: "A classic double shot of locally roasted espresso, pulled to order.",
      price: 350,
      category: "drinks",
      ingredients: ["Espresso"],
      dietaryTags: ["vegan", "vegetarian", "gluten-free"],
      imageUrl: "/images/menu/espresso.webp",
      available: true,
    },
    {
      name: "Oat Milk Latte",
      description: "Espresso steamed with oat milk. Smooth, mellow, and an easy first order of the morning.",
      price: 500,
      category: "drinks",
      ingredients: ["Espresso", "Oat milk"],
      dietaryTags: ["vegan", "vegetarian"],
      imageUrl: "/images/menu/oat-latte.webp",
      available: true,
    },
    {
      name: "Sparkling Lime",
      description: "House-carbonated water with fresh lime, orange slices and mint. Crisp and refreshing, and good alongside anything rich.",
      price: 400,
      category: "drinks",
      ingredients: ["Sparkling water", "Fresh lime", "Orange slices", "Mint leaves"],
      dietaryTags: ["vegan", "vegetarian", "gluten-free"],
      imageUrl: "/images/menu/sparkling-lime.jpg",
      available: true,
    },

    // ---------- desserts ----------
    {
      name: "Dark Chocolate Lava Cake",
      description: "Warm dark chocolate cake with a molten center, served with vanilla ice cream and fresh raspberries. Good to share, or not.",
      price: 1100,
      category: "desserts",
      ingredients: ["Dark chocolate", "Vanilla ice cream", "Raspberries", "Mint leaves"],
      dietaryTags: ["vegetarian"],
      imageUrl: "/images/menu/lava-cake.jpg",
      available: true,
    },
    // ---------- traditional additions ----------
    {
      name: "Doro Wet",
      description: "Chicken slow-cooked in a deep berbere sauce, with hard-boiled eggs and fresh ayib cheese, served on injera. Rich, spicy, and meant to be eaten with your hands.",
      price: 1400,
      category: "lunch",
      ingredients: ["Chicken", "Berbere spice", "Niter kibbeh (spiced butter)", "Onions", "Garlic", "Ginger", "Hard-boiled eggs", "Ayib (fresh cheese)", "Injera"],
      dietaryTags: ["spicy"],
      imageUrl: "/images/menu/doro-wet.webp",
      available: true,
    },
    {
      name: "Doro Wet",
      description: "The same slow-cooked berbere chicken in a smaller morning plate, with a hard-boiled egg and ayib cheese, served with injera.",
      price: 1100,
      category: "breakfast",
      ingredients: ["Chicken", "Berbere spice", "Niter kibbeh (spiced butter)", "Onions", "Garlic", "Ginger", "Hard-boiled egg", "Ayib (fresh cheese)", "Injera"],
      dietaryTags: ["spicy"],
      imageUrl: "/images/menu/doro-wet.webp",
      available: true,
    },
    {
      name: "Mulmul Bread",
      description: "A soft, spongy Ethiopian wheat bread, baked in small rounds and traditionally made for holidays. Served sliced and warm, for dipping or to sit beside a cup of buna.",
      price: 400,
      category: "breakfast",
      ingredients: ["Wheat flour", "Yeast", "Water", "Salt"],
      dietaryTags: ["vegetarian"],
      imageUrl: "/images/menu/mulmul-bread.webp",
      available: true,
    },
  ]);

  console.log("Seeding gallery images...");

  await db.insert(galleryImages).values([
    { imageUrl: "/images/hero-bg.webp", caption: "The marble island, evenings", sortOrder: 1 },
    { imageUrl: "/images/gallery/open-shelving.webp", caption: "Open shelving, kitchenside", sortOrder: 2 },
    { imageUrl: "/images/gallery/bar-shelving.webp", caption: "The bar", sortOrder: 3 },
    { imageUrl: "/images/gallery/coffee-ceremony-cups.webp", caption: "Buna: the cups poured, the incense lit", sortOrder: 4 },
    { imageUrl: "/images/gallery/coffee-ceremony-jebena.webp", caption: "The jebena, ready for the second round", sortOrder: 5 },
  ]);

  console.log("Seed complete.");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
