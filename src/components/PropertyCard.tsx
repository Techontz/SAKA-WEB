import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Heart, MapPin, Bed, Bath, Ruler, Check } from "lucide-react";
import type { Property } from "@/lib/properties";

const badgeColors: Record<Property["purpose"], string> = {
  Rent: "bg-sky-500",
  Sale: "bg-teal",
  Lease: "bg-orange",
};

export function PropertyCard({ p }: { p: Property }) {
  return (
    <div className="bg-white rounded-[5px] border border-border overflow-hidden group flex flex-col animate-fade-up">
      <Link
        to="/properties/$slug"
        params={{ slug: p.slug }}
        className="relative overflow-hidden block m-3 rounded-[5px]"
      >
        <img
          src={p.image}
          alt={p.title}
          className="w-full h-56 object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          loading="lazy"
        />
        <span className={`absolute top-3 left-3 ${badgeColors[p.purpose]} text-white text-xs font-semibold px-3 py-1 rounded-[5px]`}>{p.purpose}</span>
        <button
          type="button"
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
          className="absolute top-3 right-3 h-9 w-9 rounded-full bg-white/90 flex items-center justify-center text-orange hover:scale-110 active:scale-90 transition"
        >
          <Heart className="h-4 w-4" />
        </button>
        <span className="absolute bottom-3 left-3 bg-teal text-white text-xs font-semibold px-3 py-1 rounded-[5px]">{p.category}</span>
        {p.verified && (
          <span className="absolute bottom-3 right-3 bg-teal text-white text-[10px] font-bold px-2 py-1 rounded-[5px] flex items-center gap-1 uppercase tracking-wide">
            <Check className="h-3 w-3" /> Verified
          </span>
        )}
      </Link>

      <div className="p-6 flex flex-col flex-1">
        <Link to="/properties/$slug" params={{ slug: p.slug }}>
          <h3 className="text-lg font-bold text-navy line-clamp-2 mb-2 transition-colors duration-200 group-hover:text-teal">
            {p.title}
          </h3>
        </Link>
        <p className="text-sm text-muted-foreground flex items-center gap-1 mb-4">
          <MapPin className="h-4 w-4 text-teal" /> {p.location}
        </p>
        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4 flex-wrap">
          <span className="flex items-center gap-1"><Bed className="h-4 w-4 text-teal" /> {p.beds} Bed{p.beds !== 1 && "s"}</span>
          <span className="flex items-center gap-1"><Bath className="h-4 w-4 text-teal" /> {p.bathrooms} Bathroom{p.bathrooms !== 1 && "s"}</span>
          <span className="flex items-center gap-1"><Ruler className="h-4 w-4 text-teal" /> {p.sqft.toLocaleString()}sqft</span>
        </div>
        <div className="mt-auto border-t border-dashed border-border pt-4 flex items-center justify-between">
          <span className="text-teal font-extrabold text-xl">TZS {p.price.toLocaleString()}</span>
          <Link
            to="/properties/$slug"
            params={{ slug: p.slug }}
            className="inline-flex items-center gap-1 text-teal font-semibold hover:gap-2 transition-all"
          >
            Explore Now <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
