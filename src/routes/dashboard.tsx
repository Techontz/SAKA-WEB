import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { properties } from "@/lib/properties";
import { PropertyCard } from "@/components/PropertyCard";

export const Route = createFileRoute("/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — SAKA" }] }),
  component: Dashboard,
});

function Dashboard() {
  return (
    <section className="bg-page py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <div>
            <h1 className="text-4xl font-extrabold text-navy">Dashboard</h1>
            <p className="text-muted-foreground mt-2">Manage your listings, bookings, and account.</p>
          </div>
          <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-orange pl-6 pr-2 py-2 text-white font-semibold">
            Upload Property
            <span className="ml-1 flex h-9 w-9 items-center justify-center rounded-full bg-white text-orange"><ArrowUpRight className="h-4 w-4" /></span>
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
          {[
            { n: properties.length, l: "Listings" },
            { n: properties.filter(p => p.purpose === "Rent").length, l: "For Rent" },
            { n: properties.filter(p => p.purpose === "Sale").length, l: "For Sale" },
            { n: properties.filter(p => p.purpose === "Lease").length, l: "For Lease" },
          ].map(s => (
            <div key={s.l} className="bg-white rounded-2xl border border-border p-6">
              <div className="text-3xl font-extrabold text-teal">{s.n}</div>
              <div className="text-muted-foreground mt-1">{s.l}</div>
            </div>
          ))}
        </div>
        <h2 className="text-2xl font-bold text-navy mb-6">Your Listings</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {properties.slice(0, 4).map(p => <PropertyCard key={p.slug} p={p} />)}
        </div>
      </div>
    </section>
  );
}
