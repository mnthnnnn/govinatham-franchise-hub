import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  BadgeCheck,
  Building2,
  Check,
  ChevronDown,
  CircleHelp,
  CookingPot,
  Leaf,
  LoaderCircle,
  MapPin,
  Menu,
  MoveRight,
  ScanEye,
  ShieldCheck,
  Sprout,
  X,
} from "lucide-react";

import cafeImage from "@/assets/govintham-cafe.png.asset.json";
import diningImage from "@/assets/govintham-dining.png.asset.json";
import storefrontImage from "@/assets/govintham-storefront.png.asset.json";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { faqItems, franchiseOffer, investmentTiers, spaceTiers } from "@/lib/govintham";

const navigation = [
  { label: "Overview", href: "#overview" },
  { label: "FICO model", href: "#fico" },
  { label: "Financials & space", href: "#financials" },
  { label: "Expansion", href: "#expansion" },
  { label: "FAQ", href: "#faq" },
];

const gallery = [
  { image: storefrontImage.url, label: "The Govintham storefront", alt: "Govintham café entrance with its South Indian-inspired façade" },
  { image: diningImage.url, label: "A contemporary dining room", alt: "Govintham dining room with long shared tables and a visible menu" },
  { image: cafeImage.url, label: "Warm café interiors", alt: "Warmly lit Govintham café interior with comfortable seating" },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Govintham Franchise | South Indian Café Opportunity" },
      {
        name: "description",
        content:
          "Explore the Govintham pure-vegetarian South Indian café franchise: investment range, FICO operations, space requirements and expansion focus.",
      },
      { property: "og:title", content: "Govintham Franchise | South Indian Café Opportunity" },
      {
        property: "og:description",
        content:
          "Explore a modern South Indian café franchise backed by 25+ years of restaurant heritage from Madhava’s Pollachi.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activePhoto, setActivePhoto] = useState(0);
  const [budgetTier, setBudgetTier] = useState<string>(investmentTiers[0].value);
  const [spaceTier, setSpaceTier] = useState<string>(spaceTiers[0].value);
  const [focusRegion, setFocusRegion] = useState<string>(franchiseOffer.expansionRegions[0]);
  const [fitCity, setFitCity] = useState("");
  const [leadBudget, setLeadBudget] = useState<string>(investmentTiers[0].value);
  const [leadSpace, setLeadSpace] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const selectedBudget = investmentTiers.find((tier) => tier.value === budgetTier) ?? investmentTiers[0];
  const selectedSpace = spaceTiers.find((tier) => tier.value === spaceTier) ?? spaceTiers[0];
  const locationSummary = fitCity.trim() ? `${fitCity.trim()}, ${focusRegion}` : focusRegion;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    await new Promise<void>((resolve) => window.setTimeout(resolve, 700));
    setIsSubmitting(false);
    setSubmitted(true);
  }

  function startAnotherEnquiry() {
    setSubmitted(false);
    setLeadSpace("");
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <a
        href="#overview"
        className="sr-only z-[60] bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-5 px-5 lg:px-8">
          <a href="#overview" className="flex shrink-0 items-center gap-3" aria-label="Govintham home">
            <span className="flex size-10 items-center justify-center rounded-full border border-primary/25 bg-secondary text-primary">
              <span className="font-display text-2xl leading-none">G</span>
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-2xl">Govintham</span>
              <span className="mt-1 text-[10px] uppercase text-muted-foreground">South Indian café</span>
            </span>
          </a>

          <nav className="hidden items-center gap-6 xl:flex" aria-label="Main navigation">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button asChild variant="warm" className="hidden h-10 px-4 sm:inline-flex">
              <a href="#inquiry">
                Request franchise deck <ArrowRight aria-hidden="true" />
              </a>
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="xl:hidden"
              aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((open) => !open)}
            >
              {mobileMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </Button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav className="border-t border-border bg-background px-5 py-4 xl:hidden" aria-label="Mobile navigation">
            <div className="mx-auto flex max-w-7xl flex-col gap-1">
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="border-b border-border py-3 text-sm text-foreground"
                >
                  {item.label}
                </a>
              ))}
              <Button asChild variant="warm" className="mt-3 w-full">
                <a href="#inquiry" onClick={() => setMobileMenuOpen(false)}>
                  Request franchise deck <ArrowRight aria-hidden="true" />
                </a>
              </Button>
            </div>
          </nav>
        )}
      </header>

      <main>
        <section id="overview" className="border-b border-border bg-background">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 md:py-16 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14 lg:px-8 lg:py-20">
            <div className="order-2 lg:order-1">
              <div className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-semibold uppercase text-terracotta">
                <span>Quick service restaurants</span>
                <span aria-hidden="true">·</span>
                <span>Pure vegetarian</span>
                <span aria-hidden="true">·</span>
                <span>FICO model</span>
              </div>
              <p className="mb-3 text-sm font-semibold text-primary">A franchise opportunity from Madhava’s Pollachi</p>
              <h1 className="max-w-[12ch] text-5xl leading-[1.04] text-foreground sm:text-6xl">
                South Indian heritage, made for today.
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
                A modern, pure-vegetarian café experience shaped by more than 25 years of restaurant heritage — and a fresh approach to everyday dining.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button asChild variant="warm" size="lg">
                  <a href="#inquiry">
                    Get franchise details <ArrowRight aria-hidden="true" />
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href="#fico">
                    Explore the model <ArrowDown aria-hidden="true" />
                  </a>
                </Button>
              </div>
              <div className="mt-9 flex items-center gap-3 border-t border-border pt-5 text-sm text-muted-foreground">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                  <Leaf size={17} aria-hidden="true" />
                </span>
                <span>Company-operated FICO model · Tamil Nadu and Kerala</span>
              </div>
            </div>

            <div className="order-1 min-w-0 lg:order-2">
              <div className="group relative overflow-hidden border border-border bg-secondary">
                <div className="aspect-[1.18/1] overflow-hidden sm:aspect-[1.32/1]">
                  <img
                    src={gallery[activePhoto]?.image ?? gallery[0].image}
                    alt={gallery[activePhoto]?.alt ?? gallery[0].alt}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]"
                    fetchPriority="high"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-foreground/80 to-transparent px-5 pb-5 pt-14 text-background sm:px-7 sm:pb-7">
                  <div>
                    <p className="text-xs uppercase text-background/80">The Govintham experience</p>
                    <p className="mt-1 font-display text-2xl">Tradition, served differently.</p>
                  </div>
                  <span className="hidden border border-background/50 px-3 py-2 text-xs sm:inline-flex">Pure veg · All day</span>
                </div>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-3" aria-label="Café photo gallery">
                {gallery.map((item, index) => (
                  <Button
                    key={item.label}
                    type="button"
                    variant="ghost"
                    className={`group h-auto min-w-0 flex-col items-stretch gap-0 overflow-hidden rounded-sm border p-0 text-left ${
                      activePhoto === index ? "border-primary bg-secondary" : "border-border bg-card"
                    }`}
                    aria-label={`Show photo: ${item.label}`}
                    aria-pressed={activePhoto === index}
                    onClick={() => setActivePhoto(index)}
                  >
                    <span className="block aspect-[2/1] overflow-hidden">
                      <img src={item.image} alt="" className="h-full w-full object-cover transition-transform group-hover:scale-105" />
                    </span>
                    <span className="truncate px-2 py-2 text-[11px] font-medium text-foreground sm:px-3 sm:text-xs">
                      {item.label}
                    </span>
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="financials" className="border-b border-border bg-card">
          <div className="mx-auto grid max-w-7xl grid-cols-2 px-5 md:grid-cols-4 lg:px-8">
            <Metric label="Investment range" value="₹90L – ₹2Cr" detail="Indicative franchise investment" />
            <Metric label="Space requirement" value="1,200–4,000" detail="Square feet" />
            <Metric label="Operating model" value="FICO" detail="Franchise invested, company operated" />
            <Metric label="Expansion focus" value="Tamil Nadu · Kerala" detail="With room to scale" />
          </div>
        </section>

        <section className="bg-background">
          <div className="mx-auto max-w-7xl px-5 py-20 md:py-24 lg:px-8">
            <div className="grid gap-10 md:grid-cols-[0.75fr_1.25fr] md:gap-16">
              <div>
                <p className="mb-4 text-sm font-semibold uppercase text-terracotta">Why Govintham</p>
                <h2 className="max-w-[13ch] text-4xl leading-tight sm:text-5xl">A familiar flavour. A considered format.</h2>
                <p className="mt-5 max-w-md leading-7 text-muted-foreground">
                  Rooted in South Indian food culture, Govintham brings traditional favourites into a contemporary café setting built around everyday dining.
                </p>
              </div>
              <div className="grid gap-x-8 sm:grid-cols-2">
                <Feature
                  icon={<BadgeCheck aria-hidden="true" />}
                  title="25+ years of heritage"
                  description="Restaurant experience from the house of Madhava’s Pollachi informs the concept and its standards."
                />
                <Feature
                  icon={<CookingPot aria-hidden="true" />}
                  title="An all-day café menu"
                  description="A familiar South Indian menu designed for breakfast, tiffin, meals, snacks and more."
                />
                <Feature
                  icon={<ScanEye aria-hidden="true" />}
                  title="Open, visible kitchens"
                  description="A glass-view kitchen and visible hygiene practices make care part of the guest experience."
                />
                <Feature
                  icon={<ShieldCheck aria-hidden="true" />}
                  title="Structured operations"
                  description="A company-operated model brings execution, service standards and outlet operations under one team."
                />
              </div>
            </div>
          </div>
        </section>

        <section id="fico" className="bg-primary text-primary-foreground">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:grid-cols-[0.82fr_1.18fr] md:items-center md:py-24 lg:px-8">
            <div>
              <p className="mb-4 text-sm font-semibold uppercase text-saffron">The FICO model</p>
              <h2 className="max-w-[12ch] text-4xl leading-tight sm:text-5xl">Invest in the opportunity. Let the team run the café.</h2>
              <p className="mt-5 max-w-xl leading-7 text-primary-foreground/75">
                FICO means Franchise Invested, Company Operated. It gives investors a place in a structured food-service platform while Govintham manages outlet operations and execution.
              </p>
            </div>
            <div className="grid border-y border-primary-foreground/25 sm:grid-cols-3 sm:border-y-0">
              <ModelPoint icon={<Building2 aria-hidden="true" />} title="Franchise invested" text="A clear investment conversation and defined site requirements." />
              <ModelPoint icon={<Sprout aria-hidden="true" />} title="Company operated" text="A dedicated team manages the daily outlet experience." />
              <ModelPoint icon={<CircleHelp aria-hidden="true" />} title="Structured together" text="Site fit, onboarding and agreement details are reviewed with you." />
            </div>
          </div>
        </section>

        <section className="border-b border-border bg-secondary/60">
          <div className="mx-auto max-w-7xl px-5 py-20 md:py-24 lg:px-8">
            <div className="mb-10 grid gap-5 md:grid-cols-[1fr_0.8fr] md:items-end">
              <div>
                <p className="mb-4 text-sm font-semibold uppercase text-terracotta">Find your fit</p>
                <h2 className="max-w-[14ch] text-4xl leading-tight sm:text-5xl">Start with the right space and investment.</h2>
              </div>
              <p className="max-w-lg leading-7 text-muted-foreground md:justify-self-end">
                Shape a first-pass profile, then bring it to the Govintham team for a conversation about the opportunity.
              </p>
            </div>

            <div className="grid overflow-hidden border border-border bg-card lg:grid-cols-[1.1fr_0.9fr]">
              <div className="p-5 sm:p-8">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Investment range" htmlFor="fit-budget">
                    <Select value={budgetTier} onValueChange={setBudgetTier}>
                      <SelectTrigger id="fit-budget" aria-label="Choose an investment range">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {investmentTiers.map((tier) => (
                          <SelectItem key={tier.value} value={tier.value}>{tier.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </Field>
                  <Field label="Space available" htmlFor="fit-space">
                    <Select value={spaceTier} onValueChange={setSpaceTier}>
                      <SelectTrigger id="fit-space" aria-label="Choose an available space range">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {spaceTiers.map((tier) => (
                          <SelectItem key={tier.value} value={tier.value}>{tier.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </Field>
                  <Field label="State of interest" htmlFor="fit-region">
                    <Select value={focusRegion} onValueChange={setFocusRegion}>
                      <SelectTrigger id="fit-region" aria-label="Choose a state of interest">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Tamil Nadu">Tamil Nadu</SelectItem>
                        <SelectItem value="Kerala">Kerala</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </Field>
                  <Field label="Preferred city" htmlFor="fit-city">
                    <Input
                      id="fit-city"
                      value={fitCity}
                      onChange={(event) => setFitCity(event.currentTarget.value)}
                      placeholder="e.g. Coimbatore"
                    />
                  </Field>
                </div>
              </div>
              <div className="flex flex-col justify-between border-t border-border bg-background p-5 sm:p-8 lg:border-l lg:border-t-0">
                <div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                    <MapPin size={16} aria-hidden="true" /> Your starting profile
                  </div>
                  <p className="mt-5 font-display text-3xl leading-tight">A promising place to begin.</p>
                  <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">
                    {selectedBudget.label} · {selectedSpace.label} · {locationSummary}
                  </p>
                  <p className="mt-4 max-w-md text-sm leading-6 text-muted-foreground">
                    These ranges are a first fit check, not an approval. The team can review your location and share the detailed opportunity information.
                  </p>
                </div>
                <Button
                  asChild
                  variant="default"
                  className="mt-7 w-full sm:w-fit"
                  onClick={() => setLeadBudget(budgetTier)}
                >
                  <a href="#inquiry">Discuss this profile <MoveRight aria-hidden="true" /></a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section id="expansion" className="bg-background">
          <div className="mx-auto max-w-7xl px-5 py-20 md:py-24 lg:px-8">
            <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="mb-4 text-sm font-semibold uppercase text-terracotta">Expansion focus</p>
                <h2 className="max-w-[12ch] text-4xl leading-tight sm:text-5xl">Grounded in the South. Ready to grow.</h2>
                <p className="mt-5 max-w-md leading-7 text-muted-foreground">
                  The current focus is on Tamil Nadu and Kerala, with high-footfall urban and café locations that suit an all-day dining format.
                </p>
              </div>
              <div className="grid border-y border-border sm:grid-cols-2 sm:border-y-0">
                <RegionCard number="01" region="Tamil Nadu" caption="A home-ground market with deep South Indian food roots." />
                <RegionCard number="02" region="Kerala" caption="A neighbouring growth market for a familiar café experience." />
                <div className="border-t border-border pt-6 sm:col-span-2 sm:mt-6 sm:pt-7">
                  <div className="flex items-start gap-4">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-terracotta">
                      <MapPin size={18} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-semibold">The right site matters</h3>
                      <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
                        High-footfall streets, mixed-use districts and established café neighbourhoods are natural places to explore. Every location is reviewed for its fit with the format.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className="border-y border-border bg-card">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:grid-cols-[0.7fr_1.3fr] md:gap-16 md:py-24 lg:px-8">
            <div>
              <p className="mb-4 text-sm font-semibold uppercase text-terracotta">Frequently asked</p>
              <h2 className="max-w-[10ch] text-4xl leading-tight sm:text-5xl">The details, made clear.</h2>
              <p className="mt-5 max-w-sm leading-7 text-muted-foreground">
                Have another question? Share it with the franchise team and start a direct conversation.
              </p>
              <Button asChild variant="outline" className="mt-6">
                <a href="#inquiry">Ask the team <ArrowRight aria-hidden="true" /></a>
              </Button>
            </div>
            <Accordion type="single" collapsible className="w-full border-t border-border">
              {faqItems.map((item) => (
                <AccordionItem key={item.value} value={item.value} className="border-border">
                  <AccordionTrigger className="py-5 text-left text-base font-semibold hover:no-underline sm:text-lg">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="max-w-2xl pb-5 text-sm leading-7 text-muted-foreground">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        <section id="inquiry" className="bg-primary text-primary-foreground">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-[0.82fr_1.18fr] md:items-start md:gap-16 md:py-20 lg:px-8">
            <div className="md:sticky md:top-28">
              <p className="mb-4 text-sm font-semibold uppercase text-saffron">Investor enquiry</p>
              <h2 className="max-w-[11ch] text-4xl leading-tight sm:text-5xl">Let’s talk about what comes next.</h2>
              <p className="mt-5 max-w-md leading-7 text-primary-foreground/75">
                Tell us a little about your plans. The Govintham team can help you understand the model, location fit and next steps.
              </p>
              <div className="mt-8 flex items-center gap-3 border-t border-primary-foreground/25 pt-5 text-sm text-primary-foreground/80">
                <span className="flex size-10 items-center justify-center rounded-full bg-primary-foreground/10 text-saffron">
                  <Leaf size={18} aria-hidden="true" />
                </span>
                <span>25+ years of South Indian restaurant heritage</span>
              </div>
            </div>

            <div className="border border-border bg-card p-5 text-card-foreground sm:p-8">
              {submitted ? (
                <div className="flex min-h-[420px] flex-col items-start justify-center" role="status" aria-live="polite">
                  <span className="flex size-14 items-center justify-center rounded-full bg-secondary text-primary">
                    <Check size={26} aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 max-w-lg font-display text-3xl leading-tight sm:text-4xl">
                    Thank you for showing interest.
                  </h3>
                  <p className="mt-3 max-w-lg leading-7 text-muted-foreground">
                    Our franchise team will reach out shortly to discuss the Govintham opportunity with you.
                  </p>
                  <Button type="button" variant="outline" className="mt-7" onClick={startAnotherEnquiry}>
                    Send another enquiry <ArrowRight aria-hidden="true" />
                  </Button>
                </div>
              ) : (
                <form className="space-y-5" onSubmit={handleSubmit}>
                  <div className="mb-7 border-b border-border pb-5">
                    <p className="text-sm font-semibold text-primary">Request the franchise deck</p>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      Share your details and preferred opportunity profile.
                    </p>
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Full name" htmlFor="lead-name">
                      <Input id="lead-name" name="name" autoComplete="name" placeholder="Your name" required />
                    </Field>
                    <Field label="Phone / WhatsApp" htmlFor="lead-phone">
                      <Input
                        id="lead-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        inputMode="tel"
                        pattern="[0-9+ ()-]{10,18}"
                        placeholder="+91 98765 43210"
                        title="Enter a phone number with 10 to 18 digits, spaces, or phone symbols."
                        required
                      />
                    </Field>
                    <Field label="Email address" htmlFor="lead-email">
                      <Input id="lead-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
                    </Field>
                    <Field label="Preferred city / state" htmlFor="lead-location">
                      <Input
                        id="lead-location"
                        name="location"
                        autoComplete="address-level2"
                        placeholder="e.g. Coimbatore, Tamil Nadu"
                        required
                      />
                    </Field>
                    <Field label="Investment budget" htmlFor="lead-budget">
                      <Select value={leadBudget} onValueChange={setLeadBudget} name="budget" required>
                        <SelectTrigger id="lead-budget" aria-label="Choose an investment budget">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {investmentTiers.map((tier) => (
                            <SelectItem key={tier.value} value={tier.value}>{tier.label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </Field>
                    <Field label="Available space (sq. ft.)" htmlFor="lead-space">
                      <Input
                        id="lead-space"
                        name="space"
                        type="number"
                        min={franchiseOffer.spaceSqFt.minimum}
                        max={franchiseOffer.spaceSqFt.maximum}
                        step="1"
                        value={leadSpace}
                        onChange={(event) => setLeadSpace(event.currentTarget.value)}
                        placeholder="e.g. 1,600"
                        required
                      />
                    </Field>
                  </div>
                  <Field label="Anything else we should know?" htmlFor="lead-notes">
                    <Textarea id="lead-notes" name="notes" rows={3} placeholder="Tell us about your timeline, location or questions." />
                  </Field>
                  <div className="flex flex-col gap-4 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
                    <p className="max-w-sm text-xs leading-5 text-muted-foreground">
                      By submitting, you agree to be contacted about the Govintham franchise opportunity.
                    </p>
                    <Button type="submit" variant="warm" size="lg" disabled={isSubmitting} className="shrink-0">
                      {isSubmitting ? (
                        <>
                          <LoaderCircle className="animate-spin" aria-hidden="true" /> Submitting…
                        </>
                      ) : (
                        <>Request a callback <ArrowRight aria-hidden="true" /></>
                      )}
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-background">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-8 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <a href="#overview" className="flex items-center gap-3">
            <span className="flex size-9 items-center justify-center rounded-full border border-primary/25 bg-secondary text-primary">
              <span className="font-display text-xl leading-none">G</span>
            </span>
            <span className="font-display text-xl">Govintham</span>
          </a>
          <p className="max-w-xl text-xs leading-5 text-muted-foreground">
            Investment and space ranges are indicative. Final opportunity details, agreement terms and site fit are discussed with the franchise team.
          </p>
          <a href="#overview" className="inline-flex items-center gap-2 text-sm text-foreground hover:text-primary">
            Back to top <ChevronDown className="rotate-180" size={15} aria-hidden="true" />
          </a>
        </div>
      </footer>
    </div>
  );
}

function Metric({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <div className="min-h-32 border-border px-4 py-6 first:pl-0 even:border-l md:border-l md:px-6 md:first:border-l-0 md:first:pl-0 md:last:pr-0">
      <p className="text-xs font-semibold uppercase text-muted-foreground">{label}</p>
      <p className="mt-3 font-display text-2xl leading-tight text-foreground sm:text-3xl">{value}</p>
      <p className="mt-2 text-xs leading-5 text-muted-foreground">{detail}</p>
    </div>
  );
}

function Feature({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <article className="border-t border-border py-6 first:border-t-0 sm:even:border-l sm:even:pl-7 sm:[&:nth-child(2)]:border-t-0 sm:[&:nth-child(n+3)]:border-t">
      <span className="flex size-10 items-center justify-center rounded-full bg-secondary text-terracotta">{icon}</span>
      <h3 className="mt-4 text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
    </article>
  );
}

function ModelPoint({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <article className="border-b border-primary-foreground/25 py-6 sm:border-b-0 sm:border-l sm:px-5 sm:first:border-l-0 sm:first:pl-0 sm:last:pr-0">
      <span className="flex size-10 items-center justify-center rounded-full bg-primary-foreground/10 text-saffron">{icon}</span>
      <h3 className="mt-4 text-base font-semibold">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-primary-foreground/70">{text}</p>
    </article>
  );
}

function RegionCard({ number, region, caption }: { number: string; region: string; caption: string }) {
  return (
    <article className="border-b border-border py-6 first:pt-6 sm:border-b-0 sm:border-l sm:px-7 sm:first:border-l-0 sm:first:pl-0 sm:last:pr-0">
      <p className="text-xs font-semibold text-terracotta">{number}</p>
      <h3 className="mt-3 font-display text-3xl">{region}</h3>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{caption}</p>
    </article>
  );
}

function Field({ label, htmlFor, children }: { label: string; htmlFor: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={htmlFor} className="text-sm text-card-foreground">{label}</Label>
      {children}
    </div>
  );
}
