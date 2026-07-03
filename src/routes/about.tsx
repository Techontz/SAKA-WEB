import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Play } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — SAKA" },
      { name: "description", content: "Learn about SAKA, our mission, and our team of real estate professionals." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <>
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-navy leading-tight">About <span className="text-teal">S</span><span className="text-orange">A</span>KA Property</h1>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              Property management involves daily oversight, control, and maintenance of real estate (residential, commercial, industrial) on behalf of owners, focusing on tenant relations, rent collection, repairs, legal compliance, and maximizing property value and profitability.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              SAKA is a comprehensive service that handles everything from marketing vacancies and screening tenants to routine upkeep and financial reporting — a liaison between owners and renters to ensure smooth operations and asset protection.
            </p>
            <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-teal pl-6 pr-2 py-2 text-white font-semibold">
              Contact Us
              <span className="ml-1 flex h-9 w-9 items-center justify-center rounded-full bg-white text-teal"><ArrowUpRight className="h-4 w-4" /></span>
            </Link>
          </div>
          <div className="relative rounded-3xl overflow-hidden border border-border bg-white p-4">
            <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=80" className="rounded-2xl w-full h-[460px] object-cover" alt="Building" />
            <button className="absolute inset-0 flex items-center justify-center">
              <span className="h-20 w-20 rounded-full bg-white/95 flex items-center justify-center text-teal shadow-xl"><Play className="h-8 w-8 fill-current ml-1" /></span>
            </button>
          </div>
        </div>
      </section>

      <section className="bg-page py-20">
        <div className="mx-auto max-w-7xl px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { n: "500+", l: "Properties Listed" },
            { n: "120+", l: "Cities Covered" },
            { n: "10k+", l: "Happy Clients" },
          ].map(s => (
            <div key={s.l} className="bg-white rounded-2xl border border-border p-8 text-center">
              <div className="text-5xl font-extrabold text-teal">{s.n}</div>
              <div className="mt-2 text-muted-foreground font-medium">{s.l}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
