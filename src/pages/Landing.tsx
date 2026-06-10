import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Separator } from "../components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuLink,
} from "../components/ui/navigation-menu";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";
import {
  BarChart3,
  ShoppingCart,
  Users,
  Package,
  TrendingUp,
  Shield,
  Zap,
  Globe,
  CheckCircle2,
  ArrowRight,
  Star,
  ChevronRight,
  ReceiptText,
  Layers,
  ClipboardList,
} from "lucide-react";

// Data

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Features", to: "/features" },
  { label: "Pricing", to: "/prices" },
  { label: "Contact", to: "/contact" },
];

const LOGOS = [
  { name: "LAMI MARKETING LIMITED", abbr: "LML" },
  { name: "Autoparts Express", abbr: "AE" },
  { name: "RMB", abbr: "RMB" },
  { name: "JoyCare Foundation", abbr: "JCF" },
  { name: "ROYAL WINES", abbr: "RW" },
  { name: "BALAJI MOTORS", abbr: "BM" },
];

const PAIN_POINTS = [
  {
    icon: <ClipboardList className="w-7 h-7 text-red-400" />,
    title: "Scattered data, no single source of truth",
    desc: "Your inventory, sales, and finance teams work in silos reconciling them wastes hours every week.",
  },
  {
    icon: <ReceiptText className="w-7 h-7 text-orange-400" />,
    title: "Slow checkout loses customers",
    desc: "A clunky POS creates queues. Frustrated customers walk. You lose revenue you never even count.",
  },
  {
    icon: <Layers className="w-7 h-7 text-yellow-500" />,
    title: "Too many disconnected tools",
    desc: "Separate accounting, HR, and inventory apps mean triple data entry, more errors, and higher costs.",
  },
];

const FEATURES = [
  {
    icon: <ShoppingCart className="w-6 h-6" />,
    title: "Point of Sale",
    desc: "Lightning fast checkout across all your branches. Supports Mpesa, card, cash also allow customization of 7 othermethod in one tap.",
    checks: ["Multi branch support", "Analytics and reports", "Invoices, reports, receipts printing"],
    img: "pos",
    side: "right",
  },
  {
    icon: <Package className="w-6 h-6" />,
    title: "Inventory Management",
    desc: "Track stock levels in real time. Get to adjust and correct your inventory with eas",
    checks: ["Batch & expiry tracking", "Supplier purchase orders", "Barcode scanning"],
    img: "inventory",
    side: "left",
  },
  {
    icon: <BarChart3 className="w-6 h-6" />,
    title: "Finance & Reporting",
    desc: "Automated Processes, VAT returns, and cashflow dashboards. Close your books in minutes, not days.",
    checks: ["KRA compliant invoicing", "Real time dashboards", "Export to Excel / PDF"],
    img: "finance",
    side: "right",
  },
];

const BENEFITS = [
  { icon: <Zap className="w-5 h-5 text-blue-500" />, title: "Setup in a day", desc: "Onboard your whole team and go live within 24 hours." },
  { icon: <Globe className="w-5 h-5 text-emerald-500" />, title: "Works anywhere", desc: "Browser-based. No installs. Works on any device." },
  { icon: <Users className="w-5 h-5 text-violet-500" />, title: "Unlimited users", desc: "Add cashiers, managers, and accountants — no per-seat fees." },
  { icon: <Shield className="w-5 h-5 text-blue-500" />, title: "Bank-grade security", desc: "Your data is encrypted at rest and in transit, always." },
  { icon: <TrendingUp className="w-5 h-5 text-emerald-500" />, title: "Scales with you", desc: "From 1 branch to 100 — the system grows as you do." },
  { icon: <CheckCircle2 className="w-5 h-5 text-violet-500" />, title: "Local support", desc: "Nairobi-based support team available Mon–Fri, 8 am–5 pm. Sat, 8am-1pm" },
];

const TESTIMONIALS = [
  {
    name: "Joyce Wambua",
    role: "Operations Manager, FreshMart Supermarket",
    avatar: "JW",
    quote:
      "We cut our end-of-day reconciliation from 2 hours to 15 minutes. The inventory alerts alone paid for the subscription in the first month.",
    stars: 5,
  },
  {
    name: "Brian Otieno",
    role: "Owner, AutoParts Hub Kenya",
    avatar: "BO",
    quote:
      "Finally one system that handles my POS, my stock, and my supplier payments. My accountant stopped complaining that says everything.",
    stars: 5,
  },
  {
    name: "Amina Sharif",
    role: "Finance Director, Coastline Distributors",
    avatar: "AS",
    quote:
      "KRA compliance used to keep me up at night. Now VAT reports are generated automatically. I can't imagine going back.",
    stars: 5,
  },
  {
    name: "David Kariuki",
    role: "CEO, Savanna Retail Group",
    avatar: "DK",
    quote:
      "We run 8 branches on one dashboard. Real-time sales, stock transfers, staff performance — it's like having a CFO in your pocket.",
    stars: 5,
  },
];

const PRICING = [
  {
    name: "BASIC POS",
    price: "FREE 1 MONTH",  
    period: "/mo",
    desc: "Perfect for users branch business who are getting started.",
    features: ["10 branches", "unlimited users", "POS + Inventory", "Email support"],
    cta: "Start free trial",
    highlight: false,
  },
  {
    name: "ERP",
    price: "$ 30, 000",
    period: "/months",
    desc: "Everything you need to run a enterprise multi branch operation.",
    features: ["Up 100 branches", "Unlimited users", "Full ERP suite", "Finance & payroll", "Priority support"],
    cta: "Start 5 days free trial",
    highlight: true,
  },
  
];

const FAQS = [
  {
    q: "Do I need to install anything?",
    a: "No. Car&General ERP runs entirely in your browser. Your team can log in from any computer, tablet, or phone — no IT setup required.",
  },
  {
    q: "Do you offer customer support?",
    a: "Yes. A dedicated team will be assigned to you 24/7 to help out.",
  },
  {
    q: "Is my data safe?",
    a: "All data is encrypted with and scurely stored and transmitted to cloud storage. We perform daily backups and maintain 99.9% uptime.",
  },
  {
    q: "Can I migrate from my current system?",
    a: "Absolutely. Our onboarding team handles data migration from Excel, QuickBooks, or any other system by onboarding team.",
  },
  {
    q: "How does billing work?",
    a: "You're billed monthly or annually. Cancel anytime no lockin contracts.",
  },
];

// Mock Dashboard SVG 

const DashboardMock = () => (
  <div className="relative w-full rounded-2xl overflow-hidden shadow-2xl border border-slate-200 bg-white">
    {/* top bar */}
    <div className="flex items-center gap-2 bg-slate-800 px-4 py-2.5">
      <span className="w-3 h-3 rounded-full bg-red-400" />
      <span className="w-3 h-3 rounded-full bg-yellow-400" />
      <span className="w-3 h-3 rounded-full bg-green-400" />
      <span className="ml-4 text-xs text-slate-400 font-mono">pos.cargeneral.co.ke/dashboard</span>
    </div>
    {/* content */}
    <div className="grid grid-cols-4 gap-0">
      {/* sidebar */}
      <div className="col-span-1 bg-slate-900 p-4 min-h-[320px]">
        <div className="text-white font-bold text-sm mb-6">C&G POS</div>
        {["Home", "Administration", "Treasury", "Sales A/R", "Purchase A/P", "Business Partners"].map((item, i) => (
          <div
            key={item}
            className={`text-xs py-2 px-3 rounded-lg mb-1 ${i === 0 ? "bg-red-600 text-white" : "text-slate-400 hover:text-white hover:bg-red-500"}`}
          >
            {item}
          </div>
        ))}
      </div>
      {/* main */}
      <div className="col-span-3 p-4 bg-slate-50">
        <div className="text-sm font-semibold text-slate-700 mb-3">Today's Overview</div>
        {/* stat cards */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          {[
            { label: "Sales", value: "KES 142K", color: "text-blue-600" },
            { label: "Orders", value: "384", color: "text-emerald-600" },
            { label: "Stock Alerts", value: "7", color: "text-red-500" },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-lg p-3 border border-slate-100 shadow-sm">
              <div className="text-[10px] text-slate-500">{s.label}</div>
              <div className={`text-base font-bold ${s.color}`}>{s.value}</div>
            </div>
          ))}
        </div>
        {/* bar chart placeholder */}
        <div className="bg-white rounded-lg p-3 border border-slate-100 shadow-sm">
          <div className="text-[10px] text-slate-500 mb-2">Weekly Revenue</div>
          <div className="flex items-end gap-1 h-16">
            {[40, 65, 50, 80, 55, 90, 72].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-sm"
                style={{
                  height: `${h}%`,
                  background: i === 5 ? "#2563EB" : "#BFDBFE",
                }}
              />
            ))}
          </div>
          <div className="flex justify-between mt-1">
            {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
              <span key={i} className="text-[9px] text-slate-400 flex-1 text-center">{d}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
);

// Feature Image Mock

const FeatureMock = ({ type }: { type: string }) => {
  const configs: Record<string, { bg: string; accent: string; label: string }> = {
    pos: { bg: "bg-blue-50", accent: "bg-blue-600", label: "POS Terminal" },
    inventory: { bg: "bg-emerald-50", accent: "bg-emerald-600", label: "Stock Manager" },
    finance: { bg: "bg-violet-50", accent: "bg-violet-600", label: "Finance Hub" },
  };
  const c = configs[type] || configs.pos;
  return (
    <div className={`w-full rounded-2xl ${c.bg} p-6 shadow-inner border border-slate-100`}>
      <div className="flex items-center gap-2 mb-4">
        <div className={`w-3 h-3 rounded-full ${c.accent}`} />
        <span className="text-xs font-semibold text-slate-500">{c.label}</span>
      </div>
      <div className="space-y-2">
        {[80, 55, 70, 45, 90].map((w, i) => (
          <div key={i} className="flex items-center gap-3">
            <div className={`h-2 rounded-full ${c.accent} opacity-80`} style={{ width: `${w}%` }} />
            <span className="text-[10px] text-slate-400 shrink-0">{w}%</span>
          </div>
        ))}
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {["Today", "Week", "Month"].map((t) => (
          <div key={t} className="bg-white rounded-lg p-2 text-center shadow-sm border border-slate-100">
            <div className="text-[9px] text-slate-400">{t}</div>
            <div className={`text-sm font-bold ${c.accent.replace("bg-", "text-")}`}>
              {Math.floor(Math.random() * 900 + 100)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Component

export const LandingPage = () => {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-800 antialiased">

      {/* Navbar  */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-100 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 font-extrabold text-xl text-red-700 tracking-tight">
            <div className="w-8 h-8 rounded-lg bg-red-600 flex items-center justify-center text-white text-sm font-black">
              C&G
            </div>
            <span>Car&General</span>
          </Link>

          {/* Nav */}
          <NavigationMenu className="hidden md:flex">
            <NavigationMenuList className="flex gap-1">
              {NAV_LINKS.map((l) => (
                <NavigationMenuItem key={l.to}>
                  <NavigationMenuLink asChild>
                    <Link
                      to={l.to}
                      className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-red-600 rounded-md transition-colors"
                    >
                      {l.label}
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>

          {/* Auth */}
          <div className="flex items-center gap-3">
            <Button variant="ghost" asChild className="text-sm hidden sm:flex">
              <Link to="/login">Log in</Link>
            </Button>
            <Button asChild className="bg-red-600 hover:bg-red-700 text-white text-sm">
              <Link to="/signup">Start free trial</Link>
            </Button>
          </div>
        </div>
      </header>

      {/*  Hero*/}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-16 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
         
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-slate-900 tracking-tight">
            Run your entire business from{" "}
            <span className="text-red-600">one platform</span>
          </h1>
          <p className="text-lg text-slate-500 leading-relaxed">
            Car&General ERP connects your POS, inventory, finance, and HR in a
            single cloud system. No more juggling spreadsheets; just clear
            numbers and faster decisions.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg" className="bg-red-600 hover:bg-red-700 text-white gap-2">
              <Link to="/signup">
                Start free 14 day trial <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-slate-300 text-slate-700 gap-2">
              <Link to="/features">
                See all features <ChevronRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
          <p className="text-xs text-slate-400">No credit card required · Cancel anytime</p>
        </div>
        <div>
          <DashboardMock />
        </div>
      </section>

      {/* Social Proof Logos */}
      <section className="border-y border-slate-100 bg-slate-50 py-8">
        <div className="max-w-5xl mx-auto px-6">
          <p className="text-center text-xs font-semibold text-slate-400 uppercase tracking-widest mb-6">
            Trusted by growing businesses across Kenya
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8">
            {LOGOS.map((l) => (
              <div key={l.abbr} className="flex items-center gap-2 text-slate-400 font-bold text-sm">
                <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-[10px] font-black text-slate-500">
                  {l.abbr}
                </div>
                {l.name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pain Points */}
      <section className="max-w-5xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
          Running a business shouldn't feel like firefighting
        </h2>
        <p className="text-slate-500 text-lg mb-12 max-w-2xl mx-auto">
          Most businesses in Kenya still patch together 3-5 separate tools. The
          cracks show up in lost stock, missed revenue, and tax headaches.
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          {PAIN_POINTS.map((p) => (
            <Card key={p.title} className="border border-slate-200 shadow-sm hover:shadow-md transition-shadow text-left">
              <CardContent className="p-6 space-y-3">
                <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center">
                  {p.icon}
                </div>
                <h3 className="font-bold text-slate-800">{p.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{p.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <Separator className="max-w-5xl mx-auto" />

      {/*Features */}
      <section className="max-w-5xl mx-auto px-6 py-20 space-y-24">
        <div className="text-center">
         <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">
            Everything in one place finally
          </h2>
        </div>

        {FEATURES.map((f) => (
          <div
            key={f.title}
            className={`grid md:grid-cols-2 gap-12 items-center ${f.side === "left" ? "md:[direction:rtl]" : ""}`}
          >
            <div className="space-y-5 [direction:ltr]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-red-600 text-white flex items-center justify-center">
                  {f.icon}
                </div>
                <Badge variant="outline" className="text-red-700 border-blue-200 font-semibold h-10" >
                  {f.title}
                </Badge>
              </div>
              <h3 className="text-2xl font-extrabold text-slate-900">{f.title}</h3>
              <p className="text-slate-500 leading-relaxed">{f.desc}</p>
              <ul className="space-y-2">
                {f.checks.map((c) => (
                  <li key={c} className="flex items-center gap-2 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    {c}
                  </li>
                ))}
              </ul>
              <Button variant="link" asChild className="text-red-600 p-0 gap-1">
                <Link to="/features">
                  Learn more <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
            <div className="[direction:ltr]">
              <FeatureMock type={f.img} />
            </div>
          </div>
        ))}
      </section>

      {/*Mid-page Banner */}
      <section className="bg-red-600 py-14 px-6">
        <div className="max-w-3xl mx-auto text-center text-white space-y-5">
          <h2 className="text-3xl font-extrabold">Try Car&General free for 14 days</h2>
          <p className="text-blue-100 text-lg">
            No credit card. No contracts. Just a cleaner way to run your business.
          </p>
          <Button asChild size="lg" className="bg-white text-red-700 hover:bg-red-50 font-bold gap-2">
            <Link to="/signup">
              Start your free trial <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </section>

      {/*Testimonials*/}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">
            Over 100 businesses trust Car&General
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {TESTIMONIALS.map((t) => (
            <Card key={t.name} className="border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6 space-y-4">
                <div className="flex gap-1">
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-slate-700 text-sm leading-relaxed italic">"{t.quote}"</p>
                <div className="flex items-center gap-3 pt-2">
                  <Avatar className="w-9 h-9">
                    <AvatarImage src="" />
                    <AvatarFallback className="bg-blue-100 text-red-700 text-xs font-bold">
                      {t.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="text-sm font-semibold text-slate-800">{t.name}</div>
                    <div className="text-xs text-slate-400">{t.role}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/*Benefits Section*/}
      <section className="bg-slate-50 py-20 px-6 border-y border-slate-100">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-slate-900">Why teams choose Car&General</h2>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {BENEFITS.map((b) => (
              <Card key={b.title} className="bg-white border border-slate-200 shadow-sm">
                <CardContent className="p-5 flex gap-4 items-start">
                  <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center shrink-0">
                    {b.icon}
                  </div>
                  <div>
                    <div className="font-semibold text-slate-800 text-sm">{b.title}</div>
                    <div className="text-xs text-slate-500 mt-1 leading-relaxed">{b.desc}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">Simple, honest pricing</h2>
          <p className="text-slate-500 mt-2">Save mooney when you pay annually.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6 items-start">
          {PRICING.map((p) => (
            <Card
              key={p.name}
              className={`border ${p.highlight ? "border-red-500 shadow-lg shadow-blue-100 scale-105" : "border-slate-200 shadow-sm"} relative`}
            >
              {p.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge className="bg-red-600 text-white border-none px-3 mt-5">Most popular</Badge>
                </div>
              )}
              <CardContent className="p-6 space-y-5">
                <div>
                  <div className="font-bold text-slate-800 text-lg">{p.name}</div>
                  <div className="flex items-end gap-1 mt-1">
                    <span className={`text-3xl font-extrabold ${p.highlight ? "text-red-600" : "text-slate-900"}`}>
                      {p.price}
                    </span>
                    <span className="text-slate-400 text-sm mb-1">{p.period}</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-2">{p.desc}</p>
                </div>
                <Separator />
                <ul className="space-y-2">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button
                  asChild
                  className={`w-full ${p.highlight ? "bg-red-600 hover:bg-red-700 text-white" : "variant-outline border-slate-300"}`}
                  variant={p.highlight ? "default" : "outline"}
                >
                  <Link to="/signup">{p.cta}</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* FAQ  */}
      <section className="bg-slate-50 border-t border-slate-100 py-20 px-6">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-extrabold text-slate-900">Frequently asked questions</h2>
          </div>
          <Accordion type="single" collapsible className="space-y-2">
            {FAQS.map((f, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="bg-white border border-red-200 rounded-lg px-4 shadow-sm">
                <AccordionTrigger className="text-sm font-semibold text-slate-800 hover:text-red-600 hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-slate-500 leading-relaxed">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-6 py-24 text-center space-y-6">
        <h2 className="text-4xl font-extrabold text-slate-900">
          Ready to take back control of your business?
        </h2>
        <p className="text-lg text-slate-500">
          Join 100+ Kenyan businesses running smarter on Car&General. Your
          first 1 month is completely free.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button asChild size="lg" className="bg-red-600 hover:red-blue-700 text-white gap-2 text-base px-8">
            <Link to="/signup">
              Start free trial <ArrowRight className="w-5 h-5" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-slate-300 text-slate-700 text-base px-8">
            <Link to="/contact">Talk to sales</Link>
          </Button>
        </div>
        <p className="text-xs text-slate-400">No credit card · No lockin · Local support</p>
      </section>

      {/* Footer */}
      <footer className="bg-red-600 text-red-900 py-14 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-4 gap-10">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-white font-extrabold text-lg">
              <div className="w-7 h-7 rounded-lg bg-red-900 flex items-center justify-center text-white text-xs font-black">
                C&G
              </div>
              Car&General
            </div>
            <p className="text-sm leading-relaxed">
              All-in-one ERP & POS for growing businesses in Kenya.
            </p>
          </div>
          {[
            { heading: "Product", links: ["Features", "Pricing", "Changelog", "Roadmap"] },
            { heading: "Company", links: ["About", "Careers", "Blog", "Press"] },
            { heading: "Legal", links: ["Privacy Policy", "Terms of Service", "Cookie Policy"] },
          ].map((col) => (
            <div key={col.heading}>
              <div className="text-white font-semibold text-sm mb-4">{col.heading}</div>
              <ul className="space-y-2">
                {col.links.map((l) => (
                  <li key={l}>
                    <Link to="/" className="text-sm hover:text-white transition-colors">
                      {l}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Separator className="my-8 bg-slate-800" />
        <p className="text-center text-xs text-slate-600">
          © {new Date().getFullYear()} Car&General ERP. All rights reserved.
        </p>
      </footer>
    </div>
  );
};