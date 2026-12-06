import type { Metadata } from "next";
import { db } from "@/db";
import { menuItems } from "@/db/schema";
import { eq } from "drizzle-orm";
import Link from "next/link";
import ChefsPick from "../components/ChefsPick";
import { MENU_NOTES } from "@/lib/menu-notes";
import Image from "next/image";
import Diamond from "../components/Diamond";
import SectionDivider from "../components/SectionDivider";
import SiteHeader from "../components/SiteHeader";
import CategoryNav from "./CategoryNav";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Breakfast, lunch, dinner, drinks and desserts at AHADU — with ingredients and dietary tags for every dish.",
};

export const dynamic = "force-dynamic";

const CATEGORY_LABELS: Record<string, string> = {
  breakfast: "Breakfast",
  lunch: "Lunch",
  dinner: "Dinner",
  drinks: "Drinks",
  desserts: "Desserts",
};

const CATEGORY_ORDER = ["breakfast", "lunch", "dinner", "drinks", "desserts"];

// Category banners are painted, not photographed. A photo has one "correct"
// height it was composed for -- crop it shorter and it reads as cut off.
// A gradient or generated texture has no such thing, so it looks intentional
// at any height, including the capped max-h below on wide screens.
//
// breakfast/lunch/dinner: a straight time-of-day gradient wash, lightest to
// darkest in that order (matches the old photo treatment's mood progression).
// dessert/drinks: a generated low-poly "facet" texture in the site's own
// gold/espresso/wine palette -- dessert denser and more colorful ("mix of
// different colors, brown with some mix"), drinks sparser with brighter
// glints along a diagonal sweep, like light catching a glass edge. Both are
// biased dark-to-light left-to-right so the title plate (which sits at the
// left) always lands on the calmer, darker side of the pattern.
const CATEGORY_BACKGROUND: Record<string, string> = {
  breakfast: "linear-gradient(160deg, #7a5a34 0%, #40301c 45%, #201408 100%)",
  lunch: "linear-gradient(160deg, #9c7c48 0%, #5c4020 45%, #2e1f10 100%)",
  dinner: "linear-gradient(160deg, #241810 0%, #120c07 50%, #08050a 100%)",
  drinks: "url(/images/categories/facets-drinks.svg)",
  desserts: "url(/images/categories/facets-dessert.svg)",
};

const CATEGORY_BACKGROUND_SIZE: Record<string, string> = {
  drinks: "100% 100%",
  desserts: "100% 100%",
};

function tagLabel(tag: string) {
  return tag.charAt(0).toUpperCase() + tag.slice(1);
}

export default async function MenuPage() {
  const items = await db
    .select()
    .from(menuItems)
    .where(eq(menuItems.available, true));

  const grouped = CATEGORY_ORDER.map((cat) => ({
    category: cat,
    label: CATEGORY_LABELS[cat],
    background: CATEGORY_BACKGROUND[cat],
    backgroundSize: CATEGORY_BACKGROUND_SIZE[cat] ?? "cover",
    // the chef's pick leads each category (stable sort keeps the rest in order)
    items: items
      .filter((i) => i.category === cat)
      .sort(
        (x, y) =>
          Number(Boolean(MENU_NOTES[y.name]?.chefsPick)) -
          Number(Boolean(MENU_NOTES[x.name]?.chefsPick))
      ),
  })).filter((group) => group.items.length > 0);

  return (
    <>
      <SiteHeader />
      <main className="theme-light min-h-screen">
        <div className="px-6 pt-8 pb-6 sm:px-12 sm:pt-12 sm:pb-8 text-center">
          <h1 className="font-serif font-medium text-4xl sm:text-[44px] leading-[1.2] tracking-[0.12em] text-foreground-strong">
            MENU
          </h1>
          <SectionDivider className="mt-6 mx-auto max-w-[220px]" />
          <p className="font-body text-base text-secondary mt-4 sm:mt-6 max-w-md mx-auto leading-relaxed">
            From breakfast to dessert. Select a dish to see what goes into it.
          </p>
        </div>

        <CategoryNav
          categories={grouped.map((g) => ({ id: g.category, label: g.label }))}
        />

        {grouped.map((group) => (
          <section
            key={group.category}
            id={group.category}
            className="scroll-mt-40 pt-6 sm:pt-10"
          >
            {/* category banner — painted, not photographed, so it looks
                intentional at any height; see note above */}
            <div
              className="relative h-16 sm:h-32 overflow-hidden"
              style={{
                background: group.background,
                backgroundSize: group.backgroundSize,
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
              }}
            >
              <div className="relative z-10 mx-auto h-full max-w-6xl flex items-center px-6 sm:px-12">
                {/* frosted plate keeps the title legible over any banner */}
                <div
                  className="flex items-center gap-2 sm:gap-3 px-3 py-2 sm:px-5 sm:py-3 rounded-sm border"
                  style={{
                    backgroundColor: "var(--glass-bg)",
                    borderColor: "var(--glass-border)",
                    backdropFilter: "blur(6px)",
                    WebkitBackdropFilter: "blur(6px)",
                    boxShadow: "0 8px 24px rgba(0,0,0,0.3)",
                  }}
                >
                  <Diamond />
                  <h2
                    className="font-display font-semibold text-sm sm:text-xl tracking-[0.14em] text-[#f1e9d8]"
                    style={{ textShadow: "0 1px 6px rgba(0,0,0,0.8)" }}
                  >
                    {group.label.toUpperCase()}
                  </h2>
                  <Diamond />
                </div>
              </div>
            </div>

            {/* dishes */}
            <div className="mx-auto max-w-6xl px-3 py-5 sm:px-12 sm:py-10">
              <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
                {group.items.map((item) => {
                  const feature = Boolean(MENU_NOTES[item.name]?.chefsPick);
                  return (
                    <Link
                      key={item.id}
                      href={`/menu/${item.id}`}
                      // Thin 1px rule, 2px corners, no shadow: a printed menu,
                      // not an app card. The chef's pick runs full width.
                      className={`group flex flex-col bg-surface border border-line rounded-sm overflow-hidden transition-colors duration-300 hover:border-accent ${
                        feature ? "col-span-2 lg:col-span-3 md:flex-row" : ""
                      }`}
                    >
                      {item.imageUrl && (
                        // Whole photo, never cropped: it sits centred in its
                        // frame, and a blurred copy fills any leftover space.
                        <div
                          className={`relative w-full overflow-hidden bg-muted ${
                            feature
                              ? "aspect-[4/3] md:aspect-auto md:w-[58%] md:min-h-[380px]"
                              : "aspect-square"
                          }`}
                        >
                          <Image
                            src={item.imageUrl}
                            alt=""
                            aria-hidden="true"
                            fill
                            sizes="64px"
                            className="object-cover scale-125 blur-2xl opacity-70"
                          />
                          <Image
                            src={item.imageUrl}
                            alt={item.name}
                            fill
                            sizes={
                              feature
                                ? "(min-width: 1024px) 640px, (min-width: 768px) 58vw, 100vw"
                                : "(min-width: 1024px) 33vw, 50vw"
                            }
                            className="photo-warm object-contain transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-[#d9a85f]/10 mix-blend-multiply"
                          />
                          {feature && (
                            <ChefsPick className="absolute left-2 top-2 z-10 sm:left-3 sm:top-3" />
                          )}
                        </div>
                      )}
                      <div
                        className={`flex flex-1 flex-col ${
                          feature ? "p-4 sm:p-6 md:justify-center md:p-10" : "p-3 sm:p-6"
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline sm:gap-4">
                          <h3
                            className={`font-serif font-semibold leading-[1.3] text-foreground-strong ${
                              feature
                                ? "text-[22px] sm:text-[26px] md:text-[32px]"
                                : "text-[17px] sm:text-[22px]"
                            }`}
                          >
                            {item.name}
                          </h3>
                          <span className="font-body font-bold tabular-nums tracking-[0.04em] text-sm sm:text-[15px] text-accent whitespace-nowrap mt-0.5 sm:mt-0">
                            ${(item.price / 100).toFixed(2)}
                          </span>
                        </div>
                        <p
                          className={`font-body text-secondary leading-[1.5] ${
                            feature
                              ? "text-[15px] mt-3 md:text-base md:mt-4"
                              : "text-[13px] sm:text-[15px] mt-1.5 sm:mt-3 line-clamp-3 sm:line-clamp-none"
                          }`}
                        >
                          {item.description}
                        </p>
                        <div className="mt-auto pt-3 sm:pt-5 flex items-center justify-between gap-3">
                          <div className="flex gap-2 flex-wrap">
                            {item.dietaryTags.map((tag) => (
                              <span
                                key={tag}
                                className="font-body text-[11px] sm:text-xs px-2 sm:px-2.5 py-0.5 rounded-full border border-line-strong text-muted-foreground bg-background"
                              >
                                {tagLabel(tag)}
                              </span>
                            ))}
                          </div>
                          <span
                            className={`font-body text-sm text-accent whitespace-nowrap underline-offset-4 group-hover:underline ${
                              feature ? "inline" : "hidden sm:inline"
                            }`}
                          >
                            See ingredients
                          </span>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </section>
        ))}

        <div className="pb-10 sm:pb-16" />
      </main>
    </>
  );
}
