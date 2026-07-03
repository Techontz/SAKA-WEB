import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Mail, Phone, MapPin } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — SAKA" },
      { name: "description", content: "Get in touch with the SAKA team for property inquiries, listings, and support." },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section className="bg-page py-20">
      <div className="mx-auto max-w-7xl px-6 grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-navy">Get in touch</h1>
          <p className="mt-4 text-muted-foreground">Have a question about a property or want to list your own? We'd love to hear from you.</p>
          <div className="mt-10 space-y-6">
            <div className="flex items-start gap-4">
              <div className="h-11 w-11 rounded-full bg-teal/10 flex items-center justify-center text-teal"><Mail className="h-5 w-5" /></div>
              <div>
                <div className="font-bold text-navy">Email</div>
                <div className="text-muted-foreground">info@saka.com</div>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="h-11 w-11 rounded-full bg-teal/10 flex items-center justify-center text-teal"><Phone className="h-5 w-5" /></div>
              <div>
                <div className="font-bold text-navy">Phone</div>
                <div className="text-muted-foreground">+255 123 456 789</div>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="h-11 w-11 rounded-full bg-teal/10 flex items-center justify-center text-teal"><MapPin className="h-5 w-5" /></div>
              <div>
                <div className="font-bold text-navy">Office</div>
                <div className="text-muted-foreground">SAMORA AVE, ILALA, DAR ES SALAAM, TANZANIA</div>
              </div>
            </div>
          </div>
        </div>
        <form
          onSubmit={(e) => { e.preventDefault(); setSent(true); }}
          className="bg-white rounded-3xl border border-border p-8 space-y-4"
        >
          <div className="grid grid-cols-2 gap-4">
            <input required placeholder="First name" className="px-4 py-3 rounded-xl border border-border bg-page outline-none focus:border-teal" />
            <input required placeholder="Last name" className="px-4 py-3 rounded-xl border border-border bg-page outline-none focus:border-teal" />
          </div>
          <input required type="email" placeholder="Email" className="w-full px-4 py-3 rounded-xl border border-border bg-page outline-none focus:border-teal" />
          <input placeholder="Phone" className="w-full px-4 py-3 rounded-xl border border-border bg-page outline-none focus:border-teal" />
          <textarea required placeholder="Message" rows={5} className="w-full px-4 py-3 rounded-xl border border-border bg-page outline-none focus:border-teal" />
          <button className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-teal px-6 py-3 text-white font-semibold">
            {sent ? "Message sent ✓" : "Send message"} <ArrowUpRight className="h-4 w-4" />
          </button>
        </form>
      </div>
    </section>
  );
}
