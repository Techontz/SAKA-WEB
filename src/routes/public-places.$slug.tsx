import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Heart, MapPin, Star, ArrowUpRight } from "lucide-react";
import { publicCategories, slugify } from "@/lib/properties";

const PAGE_SIZE = 9;
const RATING_OPTIONS = [5, 4, 3, 2, 1];
const DISTANCE_OPTIONS: Array<[number, string]> = [
  [1, "Within 1 km"],
  [3, "Within 3 km"],
  [5, "Within 5 km"],
  [10, "Within 10 km"],
  [25, "Within 25 km"],
];

export const Route = createFileRoute("/public-places/$slug")({
  head: ({ params }) => {
    const cat = publicCategories.find((c) => slugify(c.name) === params.slug);
    return {
      meta: [
        { title: cat ? `${cat.name} — SAKA` : "Public Places — SAKA" },
        { name: "description", content: cat ? `Browse ${cat.name.toLowerCase()} across Dar es Salaam.` : "Public places." },
      ],
    };
  },
  loader: ({ params }) => {
    const category = publicCategories.find((c) => slugify(c.name) === params.slug);
    if (!category) throw notFound();
    return { category };
  },
  component: PublicCategoryPage,
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-6 py-24 text-center">
      <h2 className="text-2xl font-bold text-navy">Category not found</h2>
      <Link to="/public-places" className="mt-6 inline-flex items-center gap-2 rounded-full bg-teal px-5 py-2 text-white font-semibold">
        Back to Public Places
      </Link>
    </div>
  ),
});

function PublicCategoryPage() {
  const { category } = Route.useLoaderData();
  const [q, setQ] = useState("");
  const [openOnly, setOpenOnly] = useState(false);
  const [minRating, setMinRating] = useState<number | null>(null);
  const [distanceIdx, setDistanceIdx] = useState<number | null>(null);
  const [page, setPage] = useState(1);

  type Item = { name: string; image: string; id: string; rating: number; reviews: number; openNow: boolean; distanceKm: number };
  const items = useMemo<Item[]>(() => {
    const samples = category.samples as Array<{ name: string; image: string }>;
    return samples
      .map((s, i): Item => ({
        ...s,
        id: `${slugify(s.name)}-${i}`,
        rating: 3.5 + ((i * 37) % 15) / 10,
        reviews: 20 + ((i * 53) % 400),
        openNow: i % 3 !== 0,
        distanceKm: 0.5 + ((i * 17) % 200) / 10,
      }))
      .filter((s) => {
        if (q && !s.name.toLowerCase().includes(q.toLowerCase())) return false;
        if (openOnly && !s.openNow) return false;
        if (minRating !== null && s.rating < minRating) return false;
        if (distanceIdx !== null && s.distanceKm > DISTANCE_OPTIONS[distanceIdx][0]) return false;
        return true;
      });
  }, [category, q, openOnly, minRating, distanceIdx]);

  const totalPages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
  const current = items.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <>
      <section className="relative bg-cover bg-center" style={{ backgroundImage: `url(${category.image})` }}>
        <div className="absolute inset-0 bg-white/85" />
        <div className="relative mx-auto max-w-7xl px-4 py-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-navy">{category.name}</h1>
          <p className="mt-3 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-teal">Home</Link>
            <span className="mx-2">›</span>
            <Link to="/public-places" className="hover:text-teal">Public Places</Link>
            <span className="mx-2">›</span>
            <span>{category.name}</span>
          </p>
        </div>
      </section>

      <section className="bg-page py-10">
        <div className="mx-auto max-w-7xl px-4">
          <div className="bg-white rounded-[5px] border border-border p-6 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
              <div className="md:col-span-8">
                <label className="block text-sm font-semibold text-navy mb-2">Search {category.name}</label>
                <input
                  value={q}
                  onChange={(e) => { setQ(e.target.value); setPage(1); }}
                  placeholder={`Enter ${category.name.toLowerCase()} name`}
                  className="w-full border border-border rounded-[5px] px-4 py-3 outline-none focus:border-teal"
                />
              </div>
              <div className="md:col-span-4">
                <button
                  onClick={() => setPage(1)}
                  className="w-full bg-teal text-white font-semibold rounded-[5px] px-6 py-3 tap-scale"
                >
                  Search
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <aside className="lg:col-span-3 space-y-6">
              <FilterBox title="Availability">
                <label className="flex items-center gap-3 text-sm text-navy cursor-pointer">
                  <input type="checkbox" checked={openOnly} onChange={(e) => setOpenOnly(e.target.checked)} className="h-4 w-4 accent-teal" />
                  Open Now
                </label>
              </FilterBox>

              <FilterBox title="Minimum Rating">
                <div className="space-y-3">
                  {RATING_OPTIONS.map((r) => (
                    <label key={r} className="flex items-center gap-3 text-sm text-navy cursor-pointer">
                      <input
                        type="radio"
                        name="rating"
                        checked={minRating === r}
                        onChange={() => setMinRating(minRating === r ? null : r)}
                        className="h-4 w-4 accent-teal"
                      />
                      {r}+ Stars
                    </label>
                  ))}
                </div>
              </FilterBox>

              <FilterBox title="Distance">
                <div className="space-y-3">
                  {DISTANCE_OPTIONS.map(([, label], i) => (
                    <label key={label} className="flex items-center gap-3 text-sm text-navy cursor-pointer">
                      <input
                        type="checkbox"
                        checked={distanceIdx === i}
                        onChange={() => setDistanceIdx(distanceIdx === i ? null : i)}
                        className="h-4 w-4 accent-teal"
                      />
                      {label}
                    </label>
                  ))}
                </div>
              </FilterBox>

              <FilterBox title="Other Categories">
                <div className="space-y-3">
                  {publicCategories.filter((c) => c.name !== category.name).slice(0, 6).map((c) => (
                    <Link
                      key={c.name}
                      to="/public-places/$slug"
                      params={{ slug: slugify(c.name) }}
                      className="flex items-center gap-3 text-sm text-navy hover:text-teal"
                    >
                      <span className="text-lg">{c.icon}</span> {c.name}
                    </Link>
                  ))}
                </div>
              </FilterBox>
            </aside>

            <div className="lg:col-span-9">
              {current.length === 0 ? (
                <div className="bg-white rounded-[5px] border border-border p-12 text-center text-muted-foreground">
                  No {category.name.toLowerCase()} match your filters.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {current.map((s) => (
                    <div key={s.id} className="bg-white rounded-[5px] border border-border overflow-hidden group flex flex-col lift-card">
                      <div className="relative overflow-hidden">
                        <img src={s.image} alt={s.name} className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" />
                        <span className="absolute top-4 left-4 bg-teal text-white text-xs font-semibold px-3 py-1 rounded-full">
                          {category.name.replace(/s$/, "")}
                        </span>
                        <button className="absolute top-4 right-4 h-9 w-9 rounded-full bg-white/90 flex items-center justify-center text-orange hover:scale-110 transition">
                          <Heart className="h-4 w-4" />
                        </button>
                        <span className="absolute bottom-4 left-4 bg-orange text-white text-xs font-semibold px-3 py-1 rounded-full">
                          {s.distanceKm.toFixed(1)} km
                        </span>
                      </div>
                      <div className="p-5 flex flex-col flex-1">
                        <h3 className="text-lg font-bold text-navy line-clamp-1 mb-2 group-hover:text-teal transition">{s.name}</h3>
                        <p className="text-sm text-muted-foreground flex items-center gap-1 mb-3">
                          <MapPin className="h-4 w-4 text-teal shrink-0" /> Dar es Salaam, Tanzania
                        </p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                          <span className="flex items-center gap-1">
                            <Star className="h-4 w-4 text-orange fill-orange" /> {s.rating.toFixed(1)}
                            <span className="text-xs">({s.reviews})</span>
                          </span>
                          <span className={s.openNow ? "text-teal" : "text-muted-foreground"}>
                            {s.openNow ? "Open now" : "Closed"}
                          </span>
                        </div>
                        <div className="mt-auto border-t border-dashed border-border pt-4 flex items-center justify-between">
                          <span className="text-teal font-extrabold text-base">Nearby</span>
                          <a
                            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.name + " Dar es Salaam")}`}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-teal font-semibold hover:gap-2 transition-all"
                          >
                            View on Map <ArrowUpRight className="h-4 w-4" />
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-10">
                  <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1} className="px-4 py-2 text-sm text-navy disabled:opacity-40">
                    Previous
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                    <button
                      key={n}
                      onClick={() => setPage(n)}
                      className={`h-10 w-10 rounded-[5px] text-sm font-semibold ${page === n ? "bg-teal text-white" : "bg-white border border-border text-navy"}`}
                    >
                      {n}
                    </button>
                  ))}
                  <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="px-4 py-2 text-sm text-navy disabled:opacity-40">
                    Next
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function FilterBox({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-[5px] border border-border p-5">
      <h3 className="text-base font-bold text-navy mb-4">{title}</h3>
      {children}
    </div>
  );
}
