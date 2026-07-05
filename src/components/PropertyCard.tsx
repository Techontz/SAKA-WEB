import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Heart,
  MapPin,
  Bed,
  Bath,
  Ruler,
  Check,
} from "lucide-react";
import type { Property } from "@/lib/properties";
import { BadgeCheck } from "lucide-react";

const badgeColors: Record<Property["purpose"], string> = {
  Rent: "bg-sky-500",
  Sale: "bg-teal",
  Lease: "bg-orange",
};

export function PropertyCard({ p }: { p: Property }) {
  return (
    <div
      className="
        group
        bg-white
        border
        border-[#DCE6EF]
        rounded-[8px]
        overflow-hidden
        flex
        flex-col
        h-[435px]
        w-full
        transition-all
        duration-300
      "
    >
      {/* ================= IMAGE ================= */}

      <Link
        to="/properties/$slug"
        params={{ slug: p.slug }}
        className="relative block h-[205px] overflow-hidden"
      >
        <img
          src={p.image}
          alt={p.title}
          loading="lazy"
          className="
            w-full
            h-full
            object-cover
            transition-transform
            duration-700
            ease-out
            transform-gpu
            group-hover:scale-[1.10]
            "
        />

        {/* Purpose */}

        <span
          className={`
            absolute
            top-3
            left-3
            ${badgeColors[p.purpose]}
            text-white
            text-[12px]
            font-semibold
            rounded-full
            px-4
            py-1
          `}
        >
          {p.purpose}
        </span>

        {/* Favourite */}

        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
          }}
          className="
            absolute
            top-3
            right-3
            h-9
            w-9
            rounded-full
            bg-white
            flex
            items-center
            justify-center
            text-[#F07F7F]
            transition-all
            duration-300
            hover:bg-[#0B8E95]
            hover:text-white
          "
        >
          <Heart className="h-4 w-4" />
        </button>

        {/* Category */}

        <span
          className="
            absolute
            bottom-3
            left-3
            bg-[#0B8E95]
            text-white
            text-[12px]
            font-semibold
            rounded-full
            px-4
            py-1
          "
        >
          {p.category}
        </span>

       {/* Verified */}

        {p.verified && (
          <div
            className="
              absolute
              bottom-3
              right-3
              flex
              items-center
              gap-2
              rounded-full
              bg-white
              border
              border-[#0B8E95]
              shadow-md
              px-3
              py-1.5
              z-20
            "
          >
            <BadgeCheck
              className="h-5 w-5 text-[#0B8E95]"
              strokeWidth={2.5}
            />

            <span className="text-[11px] font-bold uppercase tracking-wide text-[#0B8E95]">
              VERIFIED
            </span>
          </div>
        )}

        </Link>

        {/* ================= CONTENT ================= */}

        <div className="flex flex-col flex-1 px-4 pt-4 pb-4">

        {/* TITLE */}

        <Link
          to="/properties/$slug"
          params={{ slug: p.slug }}
        >
          <h3
            className="
              h-[58px]
              overflow-hidden
              text-[18px]
              font-bold
              leading-7
              text-[#17233C]
              transition-colors
              duration-300
              group-hover:text-[#0B8E95]
            "
            style={{
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
            }}
          >
            {p.title}
          </h3>
        </Link>

        {/* LOCATION */}

        <p className="
          mt-2
          flex
          items-center
          gap-1
          truncate
          text-[14px]
          text-[#6B7280]
        ">
          <MapPin className="h-4 w-4 shrink-0 text-[#0B8E95]" />

          <span className="truncate">
            {p.location}
          </span>
        </p>

        {/* PROPERTY INFO */}

        <div
          className="
            mt-3
            flex
            items-center
            gap-3
            text-[13px]
            text-[#6B7280]
          "
        >
          <span className="flex items-center gap-1 whitespace-nowrap">
            <Bed className="h-4 w-4 text-[#0B8E95]" />
            {p.beds} Bed{p.beds !== 1 && "s"}
          </span>

          <span className="flex items-center gap-1 whitespace-nowrap">
            <Bath className="h-4 w-4 text-[#0B8E95]" />
            {p.bathrooms} Bathroom{p.bathrooms !== 1 && "s"}
          </span>

          <span className="flex items-center gap-1 whitespace-nowrap">
            <Ruler className="h-4 w-4 text-[#0B8E95]" />
            {p.sqft.toLocaleString()} sqft
          </span>
        </div>

                {/* Divider + Bottom */}

                <div className="mt-auto flex flex-col">
          {/* Dotted Divider (no blank space above) */}
          <div className="mt-2 border-t border-dashed border-[#D8E2EB]" />

          {/* Price + Explore */}
          <div className="flex items-center justify-between pt-3">
            <span className="text-[18px] font-bold text-[#0B8E95]">
              TZS {p.price.toLocaleString()}
            </span>

            <Link
              to="/properties/$slug"
              params={{ slug: p.slug }}
              className="
                group/explore
                inline-flex
                items-center
                gap-1
                text-[15px]
                font-semibold
                text-[#17233C]
                transition-colors
                duration-300
                hover:text-[#0B8E95]
              "
            >
              <span className="transition-colors duration-300 group-hover/explore:text-[#0B8E95]">
                Explore Now
              </span>

              <ArrowUpRight
                className="
                  h-4
                  w-4
                  transition-all
                  duration-300
                  group-hover/explore:text-[#0B8E95]
                  group-hover/explore:translate-x-1
                  group-hover/explore:-translate-y-1
                "
              />
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}