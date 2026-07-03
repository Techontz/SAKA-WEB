import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { publicCategories, slugify } from "@/lib/properties";

export const Route = createFileRoute("/public-places/")({
  head: () => ({
    meta: [
      { title: "Public Places — SAKA" },
      { name: "description", content: "Browse hospitals, banks, schools, hotels and more across Dar es Salaam." },
    ],
  }),
  component: PublicPlacesIndex,
});

function PublicPlacesIndex() {
  return (
    <>
      <section className="relative bg-[url('https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center">
        <div className="absolute inset-0 bg-white/85" />
        <div className="relative mx-auto max-w-7xl px-4 py-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-navy">Public Places</h1>
          <p className="mt-3 text-sm text-muted-foreground">
            <span>Home</span>
            <span className="mx-2">›</span>
            <span>Public Places</span>
          </p>
        </div>
      </section>

      <section className="bg-page py-10">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {publicCategories.map((c) => (
              <Link
                key={c.name}
                to="/public-places/$slug"
                params={{ slug: slugify(c.name) }}
                className="group bg-white border border-border rounded-[5px] overflow-hidden lift-card tap-scale hover:border-teal"
              >
                <div className="h-40 overflow-hidden">
                  <img src={c.image} alt={c.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" />
                </div>
                <div className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-[5px] bg-page flex items-center justify-center text-xl">{c.icon}</div>
                    <div>
                      <div className="font-bold text-navy text-sm">{c.name}</div>
                      <div className="text-xs text-muted-foreground">{c.count} nearby</div>
                    </div>
                  </div>
                  <span className="h-8 w-8 rounded-full bg-teal text-white flex items-center justify-center">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
