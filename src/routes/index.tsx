import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Search, Plus, Minus, Play } from "lucide-react";
import { useState } from "react";
import { properties, faqs, propertyCategories, publicCategories, slugify } from "@/lib/properties";
import { PropertyCard } from "@/components/PropertyCard";
import { PropertyCardHorizontal } from "@/components/PropertyCardHorizontal";
import { Dropdown } from "@/components/Dropdown";

export const Route = createFileRoute("/")({ component: Home });


function Hero() {
  const [mode, setMode] = useState("Normal");
  const [category, setCategory] = useState<string | undefined>();
  const [purpose, setPurpose] = useState<string | undefined>();

  return (
      <section className="relative min-h-[560px] md:min-h-[720px] flex items-center overflow-hidden -mt-16 md:-mt-20 pt-16 md:pt-20">
        <img
        src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=80"
        alt="Modern property"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/20" />
      <div className="relative mx-auto max-w-7xl w-full px-5 md:px-4 py-10 md:py-24">
      <h1
        className="
          text-white
          font-extrabold
          leading-[1.05]
          text-[42px]
          sm:text-[50px]
          md:text-[76px]
          lg:text-[82px]
          max-w-[1000px]
          animate-fade-up
        "
        style={{ animationDelay: "0.1s" }}
      >
        Search properties for{" "}
        <span className="text-orange">
          Sale &amp; Rent
        </span>
      </h1>

      <p
        className="
          mt-7
          text-[17px]
          md:text-[18px]
          leading-[1.45]
          text-white/90
          max-w-[930px]
          animate-fade-up
        "
        style={{ animationDelay: "0.25s" }}
      >
        We are a team of dedicated professionals whose goal is to provide high-end real estate services to our clients. Our company's goal is to offer personalized solutions that meet the unique requirements of each customer.
      </p>

      <div
        className="
          relative
          z-30
          mt-5
          md:mt-10
          bg-white/1
          backdrop-blur-xl
          border
          border-white/40
          shadow-[0_8px_32px_rgba(0,0,0,0.15)]

          rounded-[10px]
          md:rounded-full

          p-1
          md:p-1.5

          flex
          flex-col
          md:flex-row
          items-stretch
          gap-0
          md:gap-2

          max-w-[980px]
          animate-fade-up
        "
      >
          <div className="border-b md:border-b-0 md:border-r border-white/30">
            <Dropdown label="Normal" options={["Normal", "Ask AI"]} value={mode} onChange={setMode} />
          </div>
          <div className="flex items-center gap-2 flex-1 px-3 md:px-5 py-0.5 md:py-0 border-b md:border-b-0 border-white/30">
            <Search className="h-4 w-4 text-white" />
            <input placeholder="Property Location & Name..." className="w-full bg-transparent outline-none py-2 text-white placeholder:text-white/70" />
          </div>
          <div className="border-b md:border-b-0 md:border-l border-white/30">
            <Dropdown label="Category" options={["Apartment", "Flat", "Room", "House"]} value={category} onChange={setCategory} placeholderMuted />
          </div>
          <div className="border-b md:border-b-0 md:border-l border-white/30">
            <Dropdown label="Purpose" options={["Rent", "Lease", "Sale"]} value={purpose} onChange={setPurpose} placeholderMuted />
          </div>
          <button 
          className="
            mt-1
            md:mt-0
            self-start
            md:self-auto
            inline-flex
            items-center
            gap-2
            rounded-full
            bg-teal
            pl-5
            pr-2
            py-1.5
            md:py-2
            text-white
            font-semibold
            ">
            Search
            <span className="ml-1 flex h-8 w-8 md:h-9 md:w-9 items-center justify-center rounded-full bg-white text-teal">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </button>
        </div>


        <div className="
          relative
          z-10
          mt-5
          md:mt-8
          flex
          flex-wrap
          gap-3
          animate-fade-up"
        style={{ animationDelay: "0.5s" }}>
          <Link to="/properties" className="inline-flex items-center gap-2 rounded-full bg-teal pl-5 pr-2 py-2 text-[15px] text-white font-semibold tap-scale hover:shadow-xl">
            Find property
            <span className="ml-1 flex h-8 w-8 md:h-9 md:w-9 items-center justify-center rounded-full bg-white text-teal"><ArrowUpRight className="h-4 w-4" /></span>
          </Link>
          <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-orange pl-5 pr-2 py-2 text-[15px] text-white font-semibold tap-scale hover:shadow-xl">
            Upload Property
            <span className="ml-1 flex h-8 w-8 md:h-9 md:w-9 items-center justify-center rounded-full bg-white text-orange"><ArrowUpRight className="h-4 w-4" /></span>
          </Link>
        </div>



      </div>
    </section>
  );
}

function PopularCategories() {
  const [tab, setTab] = useState<"properties" | "public">("properties");

  return (
    <section className="bg-white py-12 md:py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-6">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-5xl font-extrabold text-navy">Popular Categories</h2>
          <p className="mt-4 text-muted-foreground">Browse properties and public places available across Dar es Salaam</p>
        </div>

        <div className="flex justify-center mb-10">
          <div className="inline-flex bg-page border border-border rounded-full p-1">
            <button
              onClick={() => setTab("properties")}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition ${tab === "properties" ? "bg-teal text-white" : "text-navy"}`}
            >
              Properties
            </button>
            <button
              onClick={() => setTab("public")}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition ${tab === "public" ? "bg-teal text-white" : "text-navy"}`}
            >
              Public Places
            </button>
          </div>
        </div>

        {tab === "properties" ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {propertyCategories.map((c) => (
              <Link
                key={c.name}
                to="/properties"
                search={{ category: c.name.split(" ")[0] }}
                className="group bg-white border border-border rounded-[5px] overflow-hidden lift-card tap-scale hover:border-teal"
              >
                <div className="h-32 overflow-hidden">
                  <img src={c.image} alt={c.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" />
                </div>
                <div className="p-4 flex items-center gap-3">
                  <div className="h-10 w-10 rounded-[5px] bg-page flex items-center justify-center text-xl">{c.icon}</div>
                  <div>
                    <div className="font-bold text-navy text-sm">{c.name}</div>
                    <div className="text-xs text-muted-foreground">{c.count} items</div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {publicCategories.map((c) => (
              <Link
                key={c.name}
                to="/public-places/$slug"
                params={{ slug: slugify(c.name) }}
                className="group bg-white border border-border rounded-[5px] overflow-hidden lift-card tap-scale hover:border-teal"
              >
                <div className="h-32 overflow-hidden">
                  <img src={c.image} alt={c.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" />
                </div>
                <div className="p-4 flex items-center gap-3">
                  <div className="h-10 w-10 rounded-[5px] bg-page flex items-center justify-center text-xl">{c.icon}</div>
                  <div>
                    <div className="font-bold text-navy text-sm">{c.name}</div>
                    <div className="text-xs text-muted-foreground">{c.count} nearby</div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}


function Recommended() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-navy">Recommended Properties</h2>
            <p className="mt-4 text-muted-foreground">Handpicked properties just for you based on your preferences</p>
          </div>
          <Link to="/properties" className="inline-flex items-center gap-2 rounded-full bg-teal pl-6 pr-2 py-2 text-white font-semibold tap-scale hover:shadow-xl self-start md:self-auto">
            View All Property
            <span className="ml-1 flex h-9 w-9 items-center justify-center rounded-full bg-white text-teal"><ArrowUpRight className="h-4 w-4" /></span>
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {properties.slice(0, 4).map((p) => <PropertyCardHorizontal key={p.slug} p={p} />)}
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
          <h2 className="text-4xl md:text-5xl font-extrabold text-navy">Trending Properties</h2>
          <p className="mt-4 text-muted-foreground">Discover our most popular and trending properties</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {properties.slice(0, 8).map((p) => <PropertyCard key={p.slug} p={p} />)}
        </div>
        <div className="mt-12 flex justify-center">
          <Link to="/properties" className="inline-flex items-center gap-2 rounded-full bg-teal pl-6 pr-2 py-2 text-white font-semibold tap-scale hover:shadow-xl">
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
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-extrabold text-navy">Properties for Rent</h2>
          <p className="mt-4 text-muted-foreground">Available rental properties ready for immediate occupancy</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {properties.filter(p => p.purpose === "Rent").slice(0, 4).map(p => <PropertyCard key={p.slug} p={p} />)}
        </div>
        <div className="mt-12 flex justify-center">
          <Link to="/properties" className="inline-flex items-center gap-2 rounded-full bg-teal pl-6 pr-2 py-2 text-white font-semibold tap-scale hover:shadow-xl">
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
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-extrabold text-navy">Sale Property</h2>
          <p className="mt-4 text-muted-foreground">Available in a shared house for single occupancy only and will be available</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {properties.filter(p => p.purpose === "Sale").slice(0, 4).map(p => <PropertyCard key={p.slug} p={p} />)}
        </div>
        <div className="mt-12 flex justify-center">
          <Link to="/properties" className="inline-flex items-center gap-2 rounded-full bg-teal pl-6 pr-2 py-2 text-white font-semibold tap-scale hover:shadow-xl">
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
          <Link to="/about" className="mt-8 inline-flex items-center gap-2 rounded-full bg-teal pl-6 pr-2 py-2 text-white font-semibold tap-scale hover:shadow-xl">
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
      <Hero />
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
