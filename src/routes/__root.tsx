import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { ArrowUpRight, Heart, Menu, X, Facebook, Linkedin, Instagram } from "lucide-react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { LoginDialog } from "../components/LoginDialog";


function Logo() {
  return (
    <Link to="/" className="flex items-center gap-1 text-2xl font-extrabold tracking-tight">
      <span className="text-teal">S</span>
      <span className="text-navy">A</span>
      <span className="text-orange">K</span>
      <span className="text-navy">A</span>
    </Link>
  );
}

function Header({
  onLogin,
}: {
  onLogin: () => void;
}) {
  const [open, setOpen] = useState(false);
  const navClass =
    "text-[15px] font-semibold text-navy/80 hover:text-teal transition-colors";
  const activeProps = { className: `${navClass} !text-teal` };
  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full bg-white/5 backdrop-blur-2xl border-b border-white/20 shadow-[0_4px_30px_rgba(0,0,0,0.08)]">
      <div className="mx-auto max-w-7xl px-4 h-20 flex items-center justify-between">
        <Logo />
        <nav className="hidden md:flex items-center gap-8">
          <Link to="/" className={navClass} activeOptions={{ exact: true }} activeProps={activeProps}>Home</Link>
          <Link to="/properties" className={navClass} activeProps={activeProps}>Properties</Link>
          
          <Link to="/about" className={navClass} activeProps={activeProps}>About Us</Link>
          <Link to="/contact" className={navClass} activeProps={activeProps}>Contact Us</Link>
        </nav>
        <div className="flex items-center gap-3">
          <button className="hidden md:flex h-11 w-11 items-center justify-center rounded-full border border-border text-teal hover:bg-teal/5 transition">
            <Heart className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => onLogin()}
            className="inline-flex items-center gap-2 rounded-full bg-teal pl-5 pr-2 py-2 text-white font-semibold hover:opacity-90 transition"
          >
            Login Now
            <span className="ml-1 flex h-8 w-8 items-center justify-center rounded-full bg-white text-teal">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </button>
          <button className="md:hidden text-navy" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden border-t border-border bg-white px-4 py-4 flex flex-col gap-4">
          <Link to="/" className={navClass} onClick={() => setOpen(false)}>Home</Link>
          <Link to="/properties" className={navClass} onClick={() => setOpen(false)}>Properties</Link>
          
          <Link to="/about" className={navClass} onClick={() => setOpen(false)}>About Us</Link>
          <Link to="/contact" className={navClass} onClick={() => setOpen(false)}>Contact Us</Link>
          <button
            type="button"
            onClick={() => { setOpen(false); onLogin(); }}
            className="inline-flex items-center justify-center rounded-full bg-teal px-5 py-2 text-white font-semibold"
          >
            Login
          </button>
        </div>
      )}
    </header>
  );
}


function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto max-w-7xl px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <div className="text-2xl font-extrabold tracking-tight mb-6">
            <span className="text-teal">S</span>
            <span className="text-white">A</span>
            <span className="text-orange">K</span>
            <span className="text-white">A</span>
          </div>
          <p className="text-white/70 max-w-sm mb-8">
            Partner up with SAKA and have your ideas crafted with care and compassion.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-teal pl-5 pr-2 py-2 text-white font-semibold hover:opacity-90 transition"
          >
            Free Consultation
            <span className="ml-1 flex h-8 w-8 items-center justify-center rounded-full bg-white text-teal">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </Link>
        </div>
        <div>
          <h4 className="text-white text-lg font-bold mb-6">Quick Links</h4>
          <ul className="space-y-4 text-white/70">
            <li><Link to="/about" className="hover:text-white">Terms & Conditions</Link></li>
            <li><Link to="/about" className="hover:text-white">Privacy Policy</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact Us</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white text-lg font-bold mb-6">Contact Us</h4>
          <ul className="space-y-4 text-white/70">
            <li>✉ info@saka.com</li>
            <li>📞 +255 123 456 789</li>
            <li>📍 SAMORA AVE, ILALA, DAR ES SALAAM, TANZANIA</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/60 text-sm">© 2026 SAKA. All rights reserved.</p>
          <div className="flex items-center gap-4 text-white/60">
            <a href="#" aria-label="Facebook" className="hover:text-white"><Facebook className="h-5 w-5" /></a>
            <a href="#" aria-label="LinkedIn" className="hover:text-white"><Linkedin className="h-5 w-5" /></a>
            <a href="#" aria-label="Instagram" className="hover:text-white"><Instagram className="h-5 w-5" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist.
        </p>
        <div className="mt-6">
          <Link to="/" className="inline-flex items-center justify-center rounded-full bg-teal px-5 py-2 text-white font-semibold">
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight">This page didn't load</h1>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="inline-flex items-center justify-center rounded-full bg-teal px-5 py-2 text-white font-semibold"
          >Try again</button>
          <a href="/" className="inline-flex items-center justify-center rounded-full border border-input bg-background px-5 py-2 text-sm font-medium">Go home</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "SAKA — Search properties with Sale and Rent in the World" },
      { name: "description", content: "SAKA is a real estate platform to search, list, buy, sell, rent and lease properties worldwide." },
      { property: "og:title", content: "SAKA — Real Estate Marketplace" },
      { property: "og:description", content: "Search properties with Sale and Rent in the World." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Urbanist:wght@400;500;600;700;800;900&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head><HeadContent /></head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  const [loginOpen, setLoginOpen] = useState(false);

  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen flex flex-col bg-page">
        <Header onLogin={() => setLoginOpen(true)} />

        <main className="flex-1 pt-20">
          <Outlet />
        </main>

        <Footer />

        <LoginDialog
          open={loginOpen}
          onClose={() => setLoginOpen(false)}
        />
      </div>
    </QueryClientProvider>
  );
}
