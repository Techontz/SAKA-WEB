import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Plus, Minus, Play } from "lucide-react";
import { useRef, useState } from "react";
import { listings, faqs, listingCategories, } from "@/lib/listings";
import { ListingCard } from "@/components/ListingCard";
import { ListingCardHorizontal } from "@/components/ListingCardHorizontal";

export const Route = createFileRoute("/")({ component: Home });

function PopularCategories() {
  const [selected, setSelected] = useState(listingCategories[0]);
  const categoryScrollRef = useRef<HTMLDivElement>(null);

  const scrollCategories = (direction: "left" | "right") => {
    if (!categoryScrollRef.current) return;

    categoryScrollRef.current.scrollBy({
      left: direction === "left" ? -320 : 320,
      behavior: "smooth",
    });
  };

  return (
    <section className="bg-white pt-8 pb-8 md:pt-10 md:pb-10">
      <div className="mx-auto max-w-7xl px-5 md:px-6">

        <div className="mb-7 flex items-start justify-between">

        <div>

        <h2
          className="
            text-[22px]
            sm:text-[28px]
            md:text-[36px]
            lg:text-[40px]
            leading-tight
            font-extrabold
            tracking-[-0.03em]
            text-[#061C3F]
          "
        >
              Browse by Category
          </h2>
          <p className="mt-2 text-[13px] sm:text-[14px] md:text-[15px] text-[#8B95A7]">
            Select a category to explore subcategories
          </p>
        </div>
        <div className="hidden md:flex items-center gap-3">
            <button
                onClick={() => scrollCategories("left")}
                className="
                    h-11
                    w-11
                    rounded-full
                    border
                    border-[#E8EDF4]
                    bg-white
                    flex
                    items-center
                    justify-center
                    hover:border-[#061C3F]
                    hover:shadow-md
                    transition
                "
            >
                ←
            </button>
            <button
                onClick={() => scrollCategories("right")}
                className="
                    h-11
                    w-11
                    rounded-full
                    border
                    border-[#E8EDF4]
                    bg-white
                    flex
                    items-center
                    justify-center
                    hover:border-[#061C3F]
                    hover:shadow-md
                    transition
                "
            >
                →
            </button>
        </div>
      </div>
      <div
          className="
            relative
            mt-6
            rounded-[15px]
            bg-[#EEF4FF]
            overflow-hidden
          "
        >
      
        <div
            ref={categoryScrollRef}
            className="
                flex
                items-end
                gap-1.5
                md:gap-2

                px-3
                md:px-5

                pt-3
                md:pt-5

                overflow-x-auto
                scrollbar-hide
                whitespace-nowrap
            "
        >
      {listingCategories.map((item)=>(
          <button
          key={item.name}
          onClick={() => setSelected(item)}
          className={`
            relative
            flex
            items-center
        
            gap-2
            sm:gap-2.5
            md:gap-3
        
            h-[46px]
            sm:h-[52px]
            md:h-[58px]
        
            px-4
            sm:px-5
            md:px-6
        
            shrink-0
        
            rounded-t-[18px]
        
            rounded-b-none
        
            ${
                selected.name === item.name
                    ? `
                        bg-white
                        text-[#2563EB]
                        z-30
                        translate-y-[1px]
                        shadow-[0_-8px_24px_rgba(0,0,0,0.06)]
                    `
                    : `
                        bg-transparent
                        text-[#0F2B46]
                        hover:bg-white/35
                    `
            }
        `}
      >
          <span className="text-[18px] sm:text-[20px] md:text-[22px]">
              {item.icon}
          </span>
      
          <span className="shrink-0 text-[12px] sm:text-[14px] md:text-[15px] font-semibold">
              {item.name}
          </span>
          {selected.name === item.name && (
        <div
          className="
          absolute
          bottom-0
          left-[-18px]

          w-[18px]
          h-[18px]

          rounded-br-[18px]

          shadow-[9px_9px_0_9px_white]

          pointer-events-none
     "
    />
)}
{selected.name === item.name && (
    <div
      className="
          absolute
          bottom-0
          right-[-18px]

          w-[18px]
          h-[18px]

          rounded-bl-[18px]

          shadow-[-9px_9px_0_9px_white]

          pointer-events-none
      "
    />
)}
      </button>
      ))}
      </div>
      </div>
       <div
          className="
            mt-7
            rounded-xl
            border
            border-[#E8EDF4]
            bg-white
            shadow-[0_8px_24px_rgba(6,28,63,0.05)]
            p-4 sm:p-5
          "
        >
    <div className="grid lg:grid-cols-12 gap-8">

        {/* LEFT IMAGE */}

        <div className="lg:col-span-3">

            <img

                src={selected.image}

                alt={selected.name}

                className="
                  w-full
                  h-[170px] sm:h-[200px] lg:h-[220px]
                  rounded-lg
                  object-cover
                  "
            />

        </div>

        {/* RIGHT */}

        <div className="lg:col-span-9">

            <div className="flex items-center justify-between">

                <div className="flex items-center gap-4">

                <h3 className="text-[22px] sm:text-[26px] lg:text-[30px] font-bold text-[#061C3F] tracking-[-0.02em]">

                        {selected.name}

                    </h3>

                    <span
                      className="
                        rounded-full
                        bg-[#FFF4DB]
                        text-[#C79A2B]
                        text-[10px] sm:text-[11px] md:text-[12px]
                        font-semibold
                        px-3
                        py-1
                      "
                    >

                    {selected.subcategories.length} Subcategories

                    </span>
                </div>
            </div>
              <div
                className="
                grid
                grid-cols-2
                xl:grid-cols-4
                gap-4
                mt-6
                "
              >
                {selected.subcategories.map((sub) => (
                  <Link
                    key={sub}
                    to="/listings"
                    search={{
                        category: selected.name,
                        subcategory: sub,
                    }}
                    className="
                        h-[64px] sm:h-[70px] md:h-[78px]
                        rounded-lg
                        border
                        border-[#E8EDF4]
                        bg-white
                
                        px-3 sm:px-4
                
                        flex
                
                        items-center
                
                        justify-between
                
                        transition-all
                
                        duration-200
                
                        hover:border-[#061C3F]
                
                        hover:shadow-[0_8px_20px_rgba(6,28,63,0.08)]
                
                        cursor-pointer
                    "
                >
                
                    <div>
                
                        <h4 className="text-[13px] sm:text-[14px] md:text-[15px] font-semibold text-[#061C3F]">
                
                            {sub}
                
                        </h4>
                
                        <p className="text-[13px] text-[#8B95A7] mt-0.5">
                
                        {
                          listings.filter(
                            (l) =>
                              l.category === selected.name &&
                              l.subcategory === sub
                          ).length
                        } Listings
                
                        </p>
                
                    </div>
                
                    <ArrowUpRight className="h-4 w-4 text-[#8B95A7]" />
                
                    </Link>
                      ))}
                  </div>
              </div>
          </div>
      </div>
      </div>
    </section>
  );
}


function Recommended() {
  return (
    <section className="bg-white pt-8 pb-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-navy">Recommended Listings</h2>
            <p className="mt-4 text-muted-foreground">Handpicked Listings just for you based on your preferences</p>
          </div>
          <Link to="/listings" className="inline-flex items-center gap-2 rounded-full bg-[#061C3F] pl-6 pr-2 py-2 text-white font-semibold tap-scale hover:shadow-xl self-start md:self-auto">
            View All Property
            <span className="ml-1 flex h-9 w-9 items-center justify-center rounded-full bg-white text-teal"><ArrowUpRight className="h-4 w-4" /></span>
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {listings.slice(0, 4).map((p) => <ListingCardHorizontal key={p.slug} p={p} />)}
        </div>
      </div>
    </section>
  );
}

function Trending() {
  return (
    <section className="bg-page py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-extrabold text-navy">Trending Listings</h2>
          <p className="mt-4 text-muted-foreground">Discover our most popular and trending Listings</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {listings.slice(0, 8).map((p) => <ListingCard key={p.slug} p={p} />)}
        </div>
        <div className="mt-12 flex justify-center">
          <Link to="/listings" className="inline-flex items-center gap-2 rounded-full bg-[#061C3F] pl-6 pr-2 py-2 text-white font-semibold tap-scale hover:shadow-xl">
            View All Property
            <span className="ml-1 flex h-9 w-9 items-center justify-center rounded-full bg-white text-teal"><ArrowUpRight className="h-4 w-4" /></span>
          </Link>
        </div>
      </div>
    </section>
  );
}

function RentSection() {
  return (
    <section className="bg-white pt-8 pb-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-extrabold text-navy">Listings for Rent</h2>
          <p className="mt-4 text-muted-foreground">Available rental Listings ready for immediate occupancy</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {listings.filter(p => p.purpose === "Rent").slice(0, 4).map(p => <ListingCard key={p.slug} p={p} />)}
        </div>
        <div className="mt-12 flex justify-center">
          <Link to="/listings" className="inline-flex items-center gap-2 rounded-full bg-[#061C3F] pl-6 pr-2 py-2 text-white font-semibold tap-scale hover:shadow-xl">
            View All Property
            <span className="ml-1 flex h-9 w-9 items-center justify-center rounded-full bg-white text-teal"><ArrowUpRight className="h-4 w-4" /></span>
          </Link>
        </div>
      </div>
    </section>
  );
}


function SaleSection() {
  return (
    <section className="bg-white pt-8 pb-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-extrabold text-navy">Sale Property</h2>
          <p className="mt-4 text-muted-foreground">Available in a shared house for single occupancy only and will be available</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {listings.filter(p => p.purpose === "Sale").slice(0, 4).map(p => <ListingCard key={p.slug} p={p} />)}
        </div>
        <div className="mt-12 flex justify-center">
          <Link to="/listings" className="inline-flex items-center gap-2 rounded-full bg-[#061C3F] pl-6 pr-2 py-2 text-white font-semibold tap-scale hover:shadow-xl">
            View All Property
            <span className="ml-1 flex h-9 w-9 items-center justify-center rounded-full bg-white text-teal"><ArrowUpRight className="h-4 w-4" /></span>
          </Link>
        </div>
      </div>
    </section>
  );
}


function AboutBlock() {
  return (
    <section className="bg-page py-20">
      <div className="mx-auto max-w-7xl px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-navy leading-tight">About Our SAKA Property</h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            Property management involves daily oversight, control, and maintenance of real estate (residential, commercial, industrial) on behalf of owners, focusing on tenant relations, rent collection, repairs, legal compliance, and maximizing property value and profitability. It is a comprehensive service that handles everything from marketing vacancies and screening tenants to routine upkeep and financial reporting, essentially acting as a liaison between owners and renters to ensure smooth operations and asset protection.
          </p>
          <Link to="/about" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#061C3F] pl-6 pr-2 py-2 text-white font-semibold tap-scale hover:shadow-xl">
            Learn More
            <span className="ml-1 flex h-9 w-9 items-center justify-center rounded-full bg-white text-teal"><ArrowUpRight className="h-4 w-4" /></span>
          </Link>
        </div>
        <div className="relative rounded-3xl overflow-hidden border border-border bg-white p-4 lift-card">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=80"
            alt="Building"
            className="rounded-2xl w-full h-[420px] object-cover zoom-img"
          />
          <button className="absolute inset-0 flex items-center justify-center group">
            <span className="h-20 w-20 rounded-full bg-white/95 flex items-center justify-center text-teal shadow-xl tap-scale animate-float group-hover:scale-110 transition">
              <Play className="h-8 w-8 fill-current ml-1" />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section className="bg-page py-20">
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-extrabold text-navy">Frequently Asked Questions</h2>
          <p className="mt-4 text-muted-foreground">Find answers to common questions about our property listings, rental process, and services.</p>
        </div>
        <div className="space-y-4">
          {faqs.map((f, i) => (
            <div key={i} className="bg-white border border-border rounded-2xl">
              <button
                className="w-full flex items-center justify-between px-6 py-5 text-left"
                onClick={() => setOpen(open === i ? -1 : i)}
              >
                <span className="font-bold text-navy text-lg">{f.q}</span>
                {open === i ? <Minus className="h-5 w-5 text-teal" /> : <Plus className="h-5 w-5 text-teal" />}
              </button>
              {open === i && (
                <div className="px-6 pb-6 text-muted-foreground leading-relaxed">{f.a}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Home() {
  return (
    <>
      <PopularCategories />
      <Recommended />
      <Trending />
      <RentSection />
      <SaleSection />
      <AboutBlock />
      <FAQ />
    </>
  );
}
