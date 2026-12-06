// Small editorial touches on top of the menu data: which dishes get a
// handwritten "Chef's pick" tag, and what each dish goes well with.
// Static on purpose (keyed by dish name, like the ingredient write-ups), so
// there is no schema change and nothing to migrate. Edit freely.
export type MenuNote = {
  chefsPick?: boolean;
  pairing?: { item: string; why: string };
};

export const MENU_NOTES: Record<string, MenuNote> = {
  "Avocado Toast": {
    chefsPick: true,
    pairing: { item: "Oat Milk Latte", why: "the mellow oat milk softens the chili heat" },
  },
  "Greek Yogurt Bowl": {
    pairing: { item: "Espresso", why: "a sharp shot against the sweet berries" },
  },
  "Grilled Chicken Salad": {
    pairing: { item: "Sparkling Lime", why: "crisp and citrusy next to the bacon and pecans" },
  },
  "Pesto Penne": {
    pairing: { item: "Sparkling Lime", why: "the lime and mint lift the basil" },
  },
  "Pan-Seared Salmon": {
    pairing: { item: "Sparkling Lime", why: "more citrus to echo the lemon" },
  },
  "Ribeye Steak": {
    chefsPick: true,
    pairing: { item: "Wild Mushroom Risotto", why: "order one to share; earthy against the rosemary butter" },
  },
  "Wild Mushroom Risotto": {
    pairing: { item: "Sparkling Lime", why: "it cuts through the butter and parmesan" },
  },
  "Doro Wet": {
    pairing: { item: "Sparkling Lime", why: "it cools the berbere heat" },
  },
  "Mulmul Bread": {
    pairing: { item: "Espresso", why: "a soft bread beside a strong cup" },
  },
  Espresso: {
    pairing: { item: "Dark Chocolate Lava Cake", why: "bitter against sweet" },
  },
  "Oat Milk Latte": {
    pairing: { item: "Avocado Toast", why: "a proper breakfast pairing" },
  },
  "Sparkling Lime": {
    pairing: { item: "Ribeye Steak", why: "it cuts through rich meat" },
  },
  "Dark Chocolate Lava Cake": {
    chefsPick: true,
    pairing: { item: "Espresso", why: "bitter against sweet" },
  },
};
