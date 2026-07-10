import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { listings, listingCategories } from "@/lib/listings";
import { ListingCard } from "@/components/ListingCard";
import { useGeolocation, distanceMeters, formatDistance } from "@/hooks/useGeolocation";

const DAR_CENTER = { lat: -6.8, lng: 39.28 };
const PAGE_SIZE = 9;

const PRICING_TYPES = ["Daily", "Weekly", "Monthly", "Yearly", "Lifetime"] as const;
const BED_OPTIONS = [1, 2, 3, 4, 5];
const BATH_OPTIONS = [1, 2, 3, 4, 5];
const AREA_OPTIONS: Array<[number, number, string]> = [
  [100, 200, "100-200 sqft"],
  [200, 500, "200-500 sqft"],
  [500, 1000, "500-1000 sqft"],
  [1000, 2000, "1000-2000 sqft"],
  [2000, 3000, "2000-3000 sqft"],
  [3000, 4100, "3000-4100 sqft"],
  [4100, 5000, "4100-5000 sqft"],
];

type ListingsSearch = {
  category?: string;
  subcategory?: string;
  purpose?: string;
};

export const Route = createFileRoute("/listings/")({
  head: () => ({
    meta: [
      { title: "Property Listings — SAKA" },
      { name: "description", content: "Browse SAKA property listings for rent, sale, and lease." },
    ],
  }),
  validateSearch: (search: Record<string, unknown>): ListingsSearch => ({
    category: typeof search.category === "string" ? search.category : undefined,
    subcategory: typeof search.subcategory === "string" ? search.subcategory : undefined,
    purpose: typeof search.purpose === "string" ? search.purpose : undefined,
  }),
  component: Listings,
});

function Listings() {
  const search = Route.useSearch();
  const { coords } = useGeolocation();
  const [tab, setTab] = useState<"default" | "ai">("default");

  // Draft state — what the user is currently editing in the form
  const [q, setQ] = useState("");
  const [category, setCategory] = useState(search.category ?? "");
  const [subcategory] = useState(search.subcategory ?? "");
  const [purpose, setPurpose] = useState(search.purpose ?? "");
  const [city, setCity] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [beds, setBeds] = useState<number | null>(null);
  const [baths, setBaths] = useState<number | null>(null);
  const [areaIdx, setAreaIdx] = useState<number | null>(null);
  const [pricingType, setPricingType] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  // Applied state — only these values actually filter the list
  const [applied, setApplied] = useState({
    q: "",
    category: search.category ?? "",
    subcategory: search.subcategory ?? "",
    purpose: search.purpose ?? "",
    city: "",
    minPrice: "",
    maxPrice: "",
    beds: null as number | null,
    baths: null as number | null,
    areaIdx: null as number | null,
  });

  const applyFilters = () => {
    setApplied({
      q,
      category,
      subcategory,
      purpose,
      city,
      minPrice: minPrice.trim(),
      maxPrice: maxPrice.trim(),
      beds,
      baths,
      areaIdx,
    });
    setPage(1);
  };

  // Suppress unused warning — pricingType is UI-only for now
  void pricingType;

  const filtered = useMemo(() => {
    const origin = coords ?? DAR_CENTER;
    const a = applied;
    return listings
      .map((p) => ({ ...p, _dist: distanceMeters(origin, { lat: p.lat ?? DAR_CENTER.lat, lng: p.lng ?? DAR_CENTER.lng }) }))
      .filter((p) => {
        if (a.city && !p.location.toLowerCase().includes(a.city.toLowerCase())) return false;
        if (a.category && p.category !== a.category) return false;
        if (a.subcategory && p.subcategory !== a.subcategory)
          return false;
        if (a.purpose && p.purpose !== a.purpose) return false;
        if (a.q && !(`${p.title} ${p.location}`.toLowerCase().includes(a.q.toLowerCase()))) return false;
        if (a.minPrice !== "" && p.price < Number(a.minPrice)) return false;
        if (a.maxPrice !== "" && p.price > Number(a.maxPrice)) return false;
        if (a.beds !== null && p.beds < a.beds) return false;
        if (a.baths !== null && p.bathrooms < a.baths) return false;
        if (a.areaIdx !== null) {
          const [lo, hi] = AREA_OPTIONS[a.areaIdx];
          if (p.sqft < lo || p.sqft > hi) return false;
        }
        return true;
      });
  }, [coords, applied]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <>
      {/* Hero banner */}
      <section className="relative bg-[url('https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center">
        <div className="absolute inset-0 bg-white/85" />
        <div className="relative mx-auto max-w-7xl px-4 py-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-navy">
            {search.subcategory
                ? search.subcategory
                : search.category
                ? search.category
                : "Marketplace Listings"}
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
            Home
            <span className="mx-2">›</span>

            {search.category && (
                <>
                    {search.category}
                    <span className="mx-2">›</span>
                </>
            )}

            {search.subcategory ?? "Listings"}
        </p>
        </div>
      </section>

      <section className="bg-page py-10">
        <div className="mx-auto max-w-7xl px-4">
          {/* Search tabs */}
          <div className="bg-white rounded-[5px] border border-border p-6 mb-8">
            <div className="flex gap-2 mb-6">
              <button
                onClick={() => setTab("default")}
                className={`px-5 py-2 rounded-[5px] text-sm font-semibold ${tab === "default" ? "bg-teal text-white" : "bg-transparent text-navy"}`}
              >
                Default Search
              </button>
              <button
                onClick={() => setTab("ai")}
                className={`px-5 py-2 rounded-[5px] text-sm font-semibold ${tab === "ai" ? "bg-teal text-white" : "bg-transparent text-navy"}`}
              >
                AI Search
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
              <div className="md:col-span-6">
                <label className="block text-sm font-semibold text-navy mb-2">Search Listings</label>
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder={tab === "ai" ? "Describe your ideal listings..." : "Search listings, products, services..."}
                  className="w-full border border-border rounded-[5px] px-4 py-3 outline-none focus:border-teal"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-navy mb-2">Category</label>
                <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full border border-border rounded-[5px] px-3 py-3 outline-none focus:border-teal">
                  <option value="">Category</option>
                  {listingCategories.map((c) => (
                    <option key={c.name} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-navy mb-2">Purpose</label>
                <select value={purpose} onChange={(e) => setPurpose(e.target.value)} className="w-full border border-border rounded-[5px] px-3 py-3 outline-none focus:border-teal">
                  <option value="">Purpose</option>
                  {["Rent", "Sale", "Lease"].map((o) => <option key={o}>{o}</option>)}
                </select>
              </div>
              <div className="md:col-span-2">
                <button
                  onClick={applyFilters}
                  className="w-full bg-teal text-white font-semibold rounded-[5px] px-6 py-3 tap-scale"
                >
                  Search
                </button>
              </div>
            </div>
          </div>

          {/* Content grid: sidebar + cards */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Sidebar */}
            <aside className="lg:col-span-3 space-y-6">
              <FilterBox title="Location">
                <label className="block text-sm text-muted-foreground mb-2">City</label>
                <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="Type city name" className="w-full border border-border rounded-[5px] px-3 py-2 outline-none focus:border-teal" />
              </FilterBox>

              <FilterBox title="Pricing Type">
                <div className="space-y-3">
                  {PRICING_TYPES.map((pt) => (
                    <label key={pt} className="flex items-center gap-3 text-sm text-navy cursor-pointer">
                      <input
                        type="checkbox"
                        checked={pricingType === pt}
                        onChange={() => setPricingType(pricingType === pt ? null : pt)}
                        className="h-4 w-4 accent-teal"
                      />
                      {pt}
                    </label>
                  ))}
                </div>
              </FilterBox>

              <FilterBox title="Price">
                <label className="block text-sm text-muted-foreground mb-2">Minimum Price</label>
                <input type="number" inputMode="numeric" min="0" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} placeholder="Minimum Price" className="w-full border border-border rounded-[5px] px-3 py-2 outline-none focus:border-teal mb-4" />
                <label className="block text-sm text-muted-foreground mb-2">Maximum Price</label>
                <input type="number" inputMode="numeric" min="0" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} placeholder="Maximum Price" className="w-full border border-border rounded-[5px] px-3 py-2 outline-none focus:border-teal" />
                <p className="mt-2 text-xs text-muted-foreground">Leave empty for no limit.</p>
              </FilterBox>

              <FilterBox title="Filter By Beds">
                <div className="space-y-3">
                  {BED_OPTIONS.map((n) => (
                    <label key={n} className="flex items-center gap-3 text-sm text-navy cursor-pointer">
                      <input
                        type="radio"
                        name="beds"
                        checked={beds === n}
                        onChange={() => setBeds(beds === n ? null : n)}
                        className="h-4 w-4 accent-teal"
                      />
                      {n} Bed{n !== 1 && "s"}
                    </label>
                  ))}
                </div>
              </FilterBox>

              <FilterBox title="Filter By Baths">
                <div className="space-y-3">
                  {BATH_OPTIONS.map((n) => (
                    <label key={n} className="flex items-center gap-3 text-sm text-navy cursor-pointer">
                      <input
                        type="checkbox"
                        checked={baths === n}
                        onChange={() => setBaths(baths === n ? null : n)}
                        className="h-4 w-4 accent-teal"
                      />
                      {n} Bath{n !== 1 && "s"}
                    </label>
                  ))}
                </div>
              </FilterBox>

              <FilterBox title="Area (Sqft)">
                <div className="space-y-3">
                  {AREA_OPTIONS.map(([, , label], i) => (
                    <label key={label} className="flex items-center gap-3 text-sm text-navy cursor-pointer">
                      <input
                        type="checkbox"
                        checked={areaIdx === i}
                        onChange={() => setAreaIdx(areaIdx === i ? null : i)}
                        className="h-4 w-4 accent-teal"
                      />
                      {label}
                    </label>
                  ))}
                </div>
              </FilterBox>

              <button
                onClick={applyFilters}
                className="w-full bg-teal text-white font-semibold rounded-[5px] px-6 py-3 tap-scale"
              >
                Apply Filters
              </button>
            </aside>

            {/* Cards */}
            <div className="lg:col-span-9">
              {current.length === 0 ? (
                <div className="bg-white rounded-[5px] border border-border p-12 text-center text-muted-foreground">
                  No listings match your filters.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {current.map((p) => (
                    <div key={p.slug} className="relative">
                      <ListingCard p={p} />
                      {coords && (
                        <span className="absolute top-6 right-16 z-10 bg-navy/80 text-white text-[10px] font-semibold px-2 py-1 rounded-full">
                          {formatDistance(p._dist)}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-10">
                  <button
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={page === 1}
                    className="px-4 py-2 text-sm text-navy disabled:opacity-40"
                  >
                    Previous
                  </button>
                  {buildPageList(page, totalPages).map((it, i) =>
                    it === "…" ? (
                      <span key={`e-${i}`} className="px-2 text-muted-foreground">…</span>
                    ) : (
                      <button
                        key={it}
                        onClick={() => setPage(it as number)}
                        className={`h-10 w-10 rounded-[5px] text-sm font-semibold ${page === it ? "bg-teal text-white" : "bg-white border border-border text-navy"}`}
                      >
                        {it}
                      </button>
                    ),
                  )}
                  <button
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    disabled={page === totalPages}
                    className="px-4 py-2 text-sm text-navy disabled:opacity-40"
                  >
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

function buildPageList(page: number, total: number): Array<number | "…"> {
  if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1);
  const pages: Array<number | "…"> = [1, 2];
  if (page > 3) pages.push("…");
  if (page !== 1 && page !== 2 && page !== total) pages.push(page);
  if (page < total - 1) pages.push("…");
  pages.push(total);
  return pages;
}
