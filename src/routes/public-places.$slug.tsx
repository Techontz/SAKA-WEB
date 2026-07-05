import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { properties } from "@/lib/properties";
import { PropertyCard } from "@/components/PropertyCard";
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  MapPin,
  Bed,
  Bath,
  Ruler,
  Building2,
  Home as HomeIcon,
} from "lucide-react";

export const Route = createFileRoute("/public-places/$slug")({
  component: PropertyDetail,
  notFoundComponent: () => (
    <div className="py-24 text-center">
      <h1 className="text-3xl font-bold">Property not found</h1>
      <Link to="/properties" className="mt-4 inline-block text-teal font-semibold">Back to properties</Link>
    </div>
  ),
  loader: ({ params }) => {
    const p = properties.find((x) => x.slug === params.slug);
    if (!p) throw notFound();
    return p;
  },
});

const TABS = ["Property Details", "Location", "Amenities", "Facilities", "Nearby Facilities"] as const;
type Tab = (typeof TABS)[number];

function InfoRow({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="grid grid-cols-[140px_16px_1fr] gap-2 py-2 text-[15px]">
      <span className="font-semibold text-navy">{label}</span>
      <span className="text-muted-foreground">:</span>
      <span className="text-muted-foreground">{value}</span>
    </div>
  );
}

function EmptyState({ text }: { text: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
      <div className="text-6xl mb-3">🏘️</div>
      <p>{text}</p>
    </div>
  );
}

function PropertyDetail() {
  const p = Route.useLoaderData();
  const [tab, setTab] = useState<Tab>("Property Details");
  const [imgIdx, setImgIdx] = useState(0);
  const images = [p.image, p.image];

  const spaceCode = p.slug.split("-").slice(-3, -1).join("-").toUpperCase();

  return (
    <div className="bg-page min-h-screen">
      {/* Breadcrumb header */}
      <section className="bg-[url('https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1600&q=60')] bg-cover bg-center">
        <div className="bg-white/80 backdrop-blur-sm">
          <div className="mx-auto max-w-7xl px-6 py-16">
            <h1 className="text-4xl md:text-5xl font-extrabold text-navy">Property Details</h1>
            <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
              <Link to="/" className="hover:text-teal">Home</Link>
              <span>›</span>
              <Link to="/properties" className="hover:text-teal">Listings</Link>
              <span>›</span>
              <span className="text-teal font-semibold">Property Details</span>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 py-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: gallery */}
        <div className="lg:col-span-2">
          <div className="relative overflow-hidden">
            <img src={images[imgIdx]} alt={p.title} className="w-full h-[460px] object-cover" />
            <button
              onClick={() => setImgIdx((i) => (i - 1 + images.length) % images.length)}
              className="absolute left-4 top-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-white/90 flex items-center justify-center shadow hover:scale-110 transition"
            >
              <ArrowLeft className="h-5 w-5 text-navy" />
            </button>
            <button
              onClick={() => setImgIdx((i) => (i + 1) % images.length)}
              className="absolute right-4 top-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-white/90 flex items-center justify-center shadow hover:scale-110 transition"
            >
              <ArrowRight className="h-5 w-5 text-navy" />
            </button>
          </div>
          <div className="mt-4 grid grid-cols-4 gap-3">
            {images.map((src, i) => (
              <button
                key={i}
                onClick={() => setImgIdx(i)}
                className={`overflow-hidden border-2 transition ${imgIdx === i ? "border-teal" : "border-transparent"}`}
              >
                <img src={src} alt="" className="h-20 w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Right: summary + map */}
        <aside className="bg-white border border-border p-6 h-fit">
          <div className="overflow-hidden h-56 bg-muted mb-6 relative">
            <img
              src="https://maps.googleapis.com/maps/api/staticmap?center=Dar+es+Salaam&zoom=13&size=600x400&maptype=roadmap"
              alt="map"
              className="w-full h-full object-cover"
              onError={(e) => ((e.currentTarget.style.display = "none"))}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-white px-3 py-2 shadow flex items-center gap-2">
                <MapPin className="h-4 w-4 text-orange" />
                <span className="text-xs font-semibold text-navy">Map key is not provided</span>
              </div>
            </div>
          </div>
          <div className="flex items-start justify-between gap-4 mb-3">
            <h2 className="text-xl font-extrabold text-navy leading-snug flex-1">{p.title}</h2>
            <span className="text-teal font-extrabold text-xl whitespace-nowrap">TZS {p.price.toLocaleString()}</span>
          </div>
          <p className="text-sm text-muted-foreground flex items-start gap-1 mb-5">
            <MapPin className="h-4 w-4 text-teal mt-0.5 shrink-0" /> {p.location}
          </p>
          <div className="grid grid-cols-2 gap-3 text-sm text-navy mb-5">
            <span className="flex items-center gap-2"><Bed className="h-4 w-4 text-teal" /> {p.beds} Master Bed</span>
            <span className="flex items-center gap-2"><Building2 className="h-4 w-4 text-teal" /> 14 Floor {p.category}</span>
            <span className="flex items-center gap-2"><Bath className="h-4 w-4 text-teal" /> {p.bathrooms} Bathroom</span>
            <span className="flex items-center gap-2"><HomeIcon className="h-4 w-4 text-teal" /> {p.balconies ?? 3} Balcony</span>
            <span className="flex items-center gap-2 col-span-2"><Ruler className="h-4 w-4 text-teal" /> {p.sqft.toLocaleString()} sqft</span>
          </div>
          <div className="text-sm text-navy font-semibold mb-4 flex items-center gap-2">
            📅 Available from May 6, 2026
          </div>
          <button className="w-full bg-teal px-6 py-3 text-white font-semibold border-2 border-teal hover:bg-transparent hover:text-teal transition tap-scale">
            Apply For {p.purpose}
          </button>
        </aside>

        {/* Tabs + content */}
        <div className="lg:col-span-3">
          <div className="flex flex-wrap gap-2">
            {TABS.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`px-5 py-3 text-[15px] font-semibold transition-colors ${
                  tab === t ? "bg-teal text-white" : "text-navy hover:text-teal"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          {tab === "Property Details" && (
            <div className="mt-6 bg-white border border-border p-8 animate-fade-up">
              <h3 className="text-2xl font-extrabold text-navy mb-4">Property Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
                <div>
                  <InfoRow label="Address" value={p.location} />
                  <InfoRow label="Price" value={`TZS ${p.price.toLocaleString()} / monthly`} />
                  <InfoRow label="Kitchen" value={1} />
                  <InfoRow label="Living Room" value={1} />
                </div>
                <div>
                  <InfoRow label="Property Type" value={p.category} />
                  <InfoRow label="Space Code" value={spaceCode || "43-MB"} />
                  <InfoRow label="Space Type" value="Unit" />
                  <InfoRow label="Unit Facing" value="West" />
                  <InfoRow label="Furnishing" value="Semi-Furnished" />
                  <InfoRow label="Size" value={`${p.sqft.toFixed(2)} sqft`} />
                </div>
              </div>
            </div>
          )}

          {tab === "Location" && (
            <>
              <div className="mt-6 bg-white border border-border p-8 animate-fade-up">
                <h3 className="text-2xl font-extrabold text-navy mb-4">Location</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
                  <div>
                    <InfoRow label="Country" value="Tanzania" />
                    <InfoRow label="State" value="Dar es Salaam" />
                    <InfoRow label="City" value={p.location.split(",")[0]} />
                    <InfoRow label="Address" value={p.location} />
                  </div>
                  <div>
                    <InfoRow label="Latitude" value="-6.79235000" />
                    <InfoRow label="Longitude" value="39.20832000" />
                    <InfoRow label="Postal Code" value="11101" />
                  </div>
                </div>
              </div>
              <div className="mt-6 bg-white border border-border p-8 animate-fade-up">
                <h3 className="text-2xl font-extrabold text-navy mb-4">Map</h3>
                <EmptyState text="Map key is not provided" />
              </div>
            </>
          )}

          {tab === "Amenities" && (
            <div className="mt-6 bg-white border border-border p-8 animate-fade-up">
              <h3 className="text-2xl font-extrabold text-navy mb-4">Amenities</h3>
              <EmptyState text="No amenities available" />
            </div>
          )}

          {tab === "Facilities" && (
            <div className="mt-6 bg-white border border-border p-8 animate-fade-up">
              <h3 className="text-2xl font-extrabold text-navy mb-4">Facilities</h3>
              <EmptyState text="No facilities available" />
            </div>
          )}

          {tab === "Nearby Facilities" && (
            <div className="mt-6 bg-white border border-border p-8 animate-fade-up">
              <h3 className="text-2xl font-extrabold text-navy mb-4">Nearby Facilities</h3>
              <EmptyState text="Map key is not provided" />
            </div>
          )}

          <div className="mt-8 flex justify-end">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-orange px-6 py-3 text-white font-semibold hover:opacity-90 transition tap-scale"
            >
              Contact Agent <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* More Properties */}
      {(() => {
        const similar = properties
          .filter((x) => x.slug !== p.slug && (x.category === p.category || x.purpose === p.purpose))
          .slice(0, 4);
        if (similar.length === 0) return null;
        return (
          <section className="mx-auto max-w-7xl px-6 py-16">
            <h2 className="text-2xl font-extrabold text-navy mb-8">More Properties</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {similar.map((sp) => (
                <PropertyCard key={sp.slug} p={sp} />
              ))}
            </div>
          </section>
        );
      })()}
    </div>
  );
}
