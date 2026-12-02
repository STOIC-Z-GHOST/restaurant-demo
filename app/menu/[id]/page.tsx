import { db } from "@/db";
import { menuItems } from "@/db/schema";
import { eq, asc } from "drizzle-orm";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import ChefsPick from "../../components/ChefsPick";
import { MENU_NOTES } from "@/lib/menu-notes";
import Image from "next/image";
import IngredientDetailClient from "./IngredientDetailClient";
import SiteHeader from "../../components/SiteHeader";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: { id: string };
}): Promise<Metadata> {
  const id = Number(params.id);
  if (!Number.isInteger(id)) return { title: "Menu" };
  const [item] = await db.select().from(menuItems).where(eq(menuItems.id, id));
  if (!item) return { title: "Menu" };
  return { title: item.name, description: item.description };
}

export default async function MenuItemPage({
  params,
}: {
  params: { id: string };
}) {
  const [item] = await db
    .select()
    .from(menuItems)
    .where(eq(menuItems.id, Number(params.id)));

  if (!item) notFound();

  // sibling items in the same category, for prev/next + "more like this"
  const siblings = await db
    .select()
    .from(menuItems)
    .where(eq(menuItems.category, item.category))
    .orderBy(asc(menuItems.id));

  const currentIndex = siblings.findIndex((s) => s.id === item.id);
  const prev = currentIndex > 0 ? siblings[currentIndex - 1] : null;
  const next =
    currentIndex >= 0 && currentIndex < siblings.length - 1
      ? siblings[currentIndex + 1]
      : null;
  const others = siblings.filter((s) => s.id !== item.id);

  const note = MENU_NOTES[item.name];
  let pairedItem: { id: number; name: string } | null = null;
  if (note?.pairing) {
    const all = await db
      .select({ id: menuItems.id, name: menuItems.name })
      .from(menuItems);
    pairedItem = all.find((m) => m.name === note.pairing!.item) ?? null;
  }

  return (
    <>
      <SiteHeader />
      <main className="theme-light min-h-screen px-6 py-10 sm:px-12 sm:py-14">
        <div className="max-w-2xl mx-auto">
          <Link
            href="/menu"
            className="font-body text-sm text-accent hover:text-foreground-strong transition-colors"
          >
            ← Back to menu
          </Link>

          {item.imageUrl && (
            // natural proportions: the whole photo, never cropped
            <div className="relative mt-6 rounded-sm overflow-hidden border border-line bg-muted">
              {note?.chefsPick && (
                <ChefsPick className="absolute left-3 top-3 z-10 sm:left-4 sm:top-4" />
              )}
              <Image
                src={item.imageUrl}
                alt={item.name}
                width={1400}
                height={1400}
                priority
                sizes="(min-width: 672px) 672px, 100vw"
                className="photo-warm w-full h-auto max-h-[75vh] object-contain"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[#d9a85f]/10 mix-blend-multiply"
              />
            </div>
          )}

          <div className="mt-10">
            <IngredientDetailClient item={item} />

            {note?.pairing && pairedItem && (
              <p className="mt-8 border-l-2 border-accent pl-4 font-body text-[15px] leading-[1.6] text-secondary">
                <span className="font-serif italic text-lg text-foreground-strong">
                  Pairs well with{" "}
                </span>
                <Link
                  href={`/menu/${pairedItem.id}`}
                  className="text-accent underline-offset-4 hover:underline"
                >
                  {pairedItem.name}
                </Link>
                {" — "}
                {note.pairing.why}.
              </p>
            )}
          </div>

          {/* previous / next within the category */}
          {(prev || next) && (
            <div className="flex justify-between items-center gap-4 mt-14 pt-6 border-t border-line font-body">
              {prev ? (
                <Link
                  href={`/menu/${prev.id}`}
                  className="text-sm text-secondary hover:text-accent transition-colors"
                >
                  ← {prev.name}
                </Link>
              ) : (
                <span />
              )}
              {next ? (
                <Link
                  href={`/menu/${next.id}`}
                  className="text-sm text-secondary hover:text-accent transition-colors text-right"
                >
                  {next.name} →
                </Link>
              ) : (
                <span />
              )}
            </div>
          )}

          {/* more from this category */}
          {others.length > 0 && (
            <div className="mt-12">
              <h2 className="font-serif font-medium text-3xl leading-[1.2] text-foreground-strong mb-5 capitalize">
                More {item.category}
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {others.map((o) => (
                  <Link
                    key={o.id}
                    href={`/menu/${o.id}`}
                    className="bg-surface border border-line rounded-sm p-4 hover:border-accent transition-colors flex justify-between items-baseline gap-3"
                  >
                    <span className="font-serif font-semibold text-xl leading-[1.3] text-foreground-strong">{o.name}</span>
                    <span className="font-body font-bold tabular-nums tracking-[0.04em] text-[15px] text-accent whitespace-nowrap">
                      ${(o.price / 100).toFixed(2)}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
