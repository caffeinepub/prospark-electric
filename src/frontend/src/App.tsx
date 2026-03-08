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
import {
  AlertTriangle,
  Award,
  Bolt,
  Cable,
  Car,
  CheckCircle,
  ChevronRight,
  Clock,
  DollarSign,
  Lightbulb,
  Loader2,
  Mail,
  MapPin,
  Menu,
  Phone,
  Plug,
  Settings,
  Shield,
  Star,
  Wind,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Toaster, toast } from "sonner";
import { useSubmitQuote } from "./hooks/useQueries";

/* ── Fade-in section wrapper ────────────────────────────── */
function FadeInSection({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ── Services data ──────────────────────────────────────── */
const services = [
  {
    icon: Zap,
    name: "Circuit Breaker Repair",
    desc: "Fast diagnosis and repair of faulty circuit breakers to restore safe power.",
  },
  {
    icon: Plug,
    name: "Outlet & Switch Repair",
    desc: "Replace or repair damaged outlets and switches with code-compliant parts.",
  },
  {
    icon: AlertTriangle,
    name: "Power Outage Fix",
    desc: "Rapid response to diagnose and resolve power outages in your home or business.",
  },
  {
    icon: Settings,
    name: "Electrical Panel Upgrade",
    desc: "Upgrade outdated panels to handle modern electrical demands safely.",
  },
  {
    icon: Cable,
    name: "Wiring & Rewiring",
    desc: "Complete home wiring and rewiring solutions for old or unsafe electrical systems.",
  },
  {
    icon: Wind,
    name: "Ceiling Fan Installation",
    desc: "Professional ceiling fan installation with proper wiring and balanced mounting.",
  },
  {
    icon: Lightbulb,
    name: "Light Fixture Installation",
    desc: "Install any light fixture beautifully and safely, from recessed to chandeliers.",
  },
  {
    icon: Zap,
    name: "Flickering Lights Fix",
    desc: "Identify and eliminate the cause of flickering or dimming lights permanently.",
  },
  {
    icon: Shield,
    name: "GFCI Outlet Installation",
    desc: "Protect your family with code-required GFCI outlets in wet and hazardous areas.",
  },
  {
    icon: Car,
    name: "EV Charger Installation",
    desc: "Level 2 EV charger installation for all major electric vehicle brands.",
  },
];

const serviceNames = services.map((s) => s.name);

/* ── Testimonials ───────────────────────────────────────── */
const testimonials = [
  {
    name: "Marcus Thompson",
    location: "Riverside, CA",
    rating: 5,
    text: "ProSpark Electric upgraded our entire electrical panel in a single day. The technician was professional, cleaned up after himself, and the work was impeccable. Our home is finally up to code and I feel so much safer. Absolutely top-notch service!",
    service: "Electrical Panel Upgrade",
  },
  {
    name: "Sandra Reyes",
    location: "Ontario, CA",
    rating: 5,
    text: "We had a scary power outage on a Sunday evening and ProSpark had someone at our door within 2 hours. They found the issue quickly — a faulty breaker — and had everything fixed before bedtime. I can't recommend them highly enough!",
    service: "Power Outage Fix",
  },
  {
    name: "David Kim",
    location: "Corona, CA",
    rating: 5,
    text: "Had my Level 2 EV charger installed last week. The team was knowledgeable about my specific Tesla setup, ran the wiring beautifully through the garage, and the price was exactly what was quoted — no surprises. Will use ProSpark for all future electrical work.",
    service: "EV Charger Installation",
  },
];

/* ── Why Choose Us ──────────────────────────────────────── */
const whyUs = [
  {
    icon: Award,
    title: "Licensed & Fully Insured",
    desc: "All our electricians are state-licensed and carry full liability insurance for your protection.",
  },
  {
    icon: Clock,
    title: "24/7 Emergency Response",
    desc: "Electrical emergencies don't wait for business hours — neither do we. We're always on call.",
  },
  {
    icon: DollarSign,
    title: "Upfront Transparent Pricing",
    desc: "No hidden fees or surprise charges. You'll always know the cost before we start any work.",
  },
  {
    icon: CheckCircle,
    title: "100% Satisfaction Guarantee",
    desc: "If you're not completely satisfied with our work, we'll make it right — guaranteed.",
  },
];

/* ── Main App ───────────────────────────────────────────── */
export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    serviceType: "",
    message: "",
  });
  const [formSuccess, setFormSuccess] = useState(false);

  const submitQuote = useSubmitQuote();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleServiceQuote = (serviceName: string) => {
    setFormData((prev) => ({ ...prev, serviceType: serviceName }));
    scrollTo("contact");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !formData.name ||
      !formData.phone ||
      !formData.email ||
      !formData.serviceType
    ) {
      toast.error("Please fill in all required fields.");
      return;
    }

    try {
      await submitQuote.mutateAsync(formData);
      setFormSuccess(true);
      toast.success(
        "Quote request submitted! We'll contact you within 1 hour.",
      );
      setFormData({
        name: "",
        phone: "",
        email: "",
        serviceType: "",
        message: "",
      });
    } catch {
      toast.error(
        "Something went wrong. Please try again or call us directly.",
      );
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-navy-deep font-body overflow-x-hidden">
      <Toaster position="top-right" richColors />

      {/* ── HEADER ─────────────────────────────────────────── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "glass shadow-2xl" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <img
                src="/assets/generated/electrician-logo-transparent.dim_300x300.png"
                alt="ProSpark Electric Logo"
                className="w-10 h-10 object-contain"
              />
              <span className="font-display text-xl font-bold tracking-tight">
                <span className="text-white">ProSpark</span>{" "}
                <span className="text-electric">Electric</span>
              </span>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {["services", "why-us", "testimonials", "contact"].map((id) => (
                <button
                  key={id}
                  type="button"
                  data-ocid="nav.link"
                  onClick={() => scrollTo(id)}
                  className="text-sm font-semibold text-white/80 hover:text-electric transition-colors capitalize tracking-wide"
                >
                  {id === "why-us"
                    ? "Why Us"
                    : id.charAt(0).toUpperCase() + id.slice(1)}
                </button>
              ))}
              <Button
                data-ocid="nav.primary_button"
                onClick={() => scrollTo("contact")}
                className="bg-electric hover:bg-electric-bright text-white font-bold px-6 py-2 rounded-full transition-all duration-300 shadow-glow-blue hover:shadow-glow-blue animate-pulse-glow"
              >
                Get Free Quote
              </Button>
            </nav>

            {/* Mobile menu toggle */}
            <button
              type="button"
              className="md:hidden text-white p-2"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden glass border-t border-white/10"
            >
              <div className="px-6 py-6 flex flex-col gap-4">
                {["services", "why-us", "testimonials", "contact"].map((id) => (
                  <button
                    key={id}
                    type="button"
                    data-ocid="nav.link"
                    onClick={() => scrollTo(id)}
                    className="text-base font-semibold text-white/80 hover:text-electric transition-colors capitalize text-left"
                  >
                    {id === "why-us"
                      ? "Why Us"
                      : id.charAt(0).toUpperCase() + id.slice(1)}
                  </button>
                ))}
                <Button
                  data-ocid="nav.primary_button"
                  onClick={() => scrollTo("contact")}
                  className="bg-electric hover:bg-electric-bright text-white font-bold rounded-full w-full"
                >
                  Get Free Quote
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ── HERO ───────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src="/assets/generated/hero-electrician.dim_1400x700.jpg"
            alt="Professional electrician at work"
            className="w-full h-full object-cover object-center"
          />
          {/* Dark overlay with gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-navy-deep/85 via-navy-deep/70 to-navy-deep/95" />
          {/* Electric grid overlay */}
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage:
                "linear-gradient(oklch(0.6 0.22 240) 1px, transparent 1px), linear-gradient(90deg, oklch(0.6 0.22 240) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
        </div>

        {/* Animated particles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {([0, 1, 2, 3, 4, 5] as const).map((i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-electric"
              style={{
                left: `${15 + i * 15}%`,
                top: `${20 + (i % 3) * 25}%`,
              }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0.5, 1.5, 0.5],
                y: [0, -30, 0],
              }}
              transition={{
                duration: 3 + i * 0.5,
                repeat: Number.POSITIVE_INFINITY,
                delay: i * 0.4,
              }}
            />
          ))}
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24 pb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-electric/10 border border-electric/30 rounded-full px-4 py-2 mb-6">
              <Bolt className="w-4 h-4 text-electric animate-spark" />
              <span className="text-electric text-sm font-bold tracking-widest uppercase">
                #1 Rated Electrician in the Area
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-display font-black leading-none mb-8 tracking-tight">
              <span className="block text-white/60 text-2xl sm:text-3xl lg:text-4xl font-bold uppercase tracking-[0.25em] mb-3">
                Your Trusted
              </span>
              <span className="block text-white text-6xl sm:text-7xl lg:text-9xl leading-none">
                Electrical
              </span>
              <span className="block relative mt-1">
                <span className="hero-accent-word text-6xl sm:text-7xl lg:text-9xl leading-none gradient-text">
                  Experts
                </span>
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg text-white/65 font-medium mb-10 max-w-2xl mx-auto tracking-wide">
              Licensed &amp; Insured &nbsp;·&nbsp; 24/7 Emergency Service
              &nbsp;·&nbsp; Fast Response Guaranteed
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-14">
              <Button
                data-ocid="hero.primary_button"
                onClick={() => scrollTo("contact")}
                size="lg"
                className="bg-electric hover:bg-electric-bright text-white font-bold text-lg px-10 py-6 rounded-full shadow-glow-blue hover:shadow-glow-blue transition-all duration-300 hover:scale-105"
              >
                Get a Free Quote
                <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
              <a href="tel:+19095550123">
                <Button
                  data-ocid="hero.secondary_button"
                  variant="outline"
                  size="lg"
                  className="border-2 border-gold/60 text-gold hover:bg-gold/10 hover:border-gold font-bold text-lg px-10 py-6 rounded-full transition-all duration-300 hover:scale-105 w-full sm:w-auto"
                >
                  <Phone className="mr-2 w-5 h-5" />
                  Call Now
                </Button>
              </a>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              {[
                { icon: "⚡", label: "Licensed & Insured" },
                { icon: "🕐", label: "24/7 Emergency" },
                { icon: "✅", label: "Satisfaction Guaranteed" },
              ].map((badge) => (
                <div
                  key={badge.label}
                  className="flex items-center gap-2 glass rounded-full px-5 py-2.5"
                >
                  <span className="text-lg">{badge.icon}</span>
                  <span className="text-white/90 text-sm font-semibold">
                    {badge.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center pt-1.5">
            <div className="w-1.5 h-2.5 bg-electric rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* ── SERVICES ──────────────────────────────────────────── */}
      <section id="services" className="py-24 lg:py-32 bg-navy-mid relative">
        {/* Decorative top edge */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-electric/50 to-transparent" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection className="text-center mb-16">
            <span className="text-electric text-sm font-bold tracking-widest uppercase mb-4 block">
              What We Do
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-6">
              Our Electrical <span className="gradient-text">Services</span>
            </h2>
            <p className="text-white/60 text-lg max-w-2xl mx-auto">
              From quick repairs to full panel upgrades, our licensed
              electricians handle it all with precision and care.
            </p>
          </FadeInSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {services.map((service, i) => {
              const Icon = service.icon;
              const isGoldAccent = i === 0 || i === 3 || i === 8;
              return (
                <FadeInSection key={service.name} delay={i * 0.06}>
                  <div
                    data-ocid={`services.item.${i + 1}`}
                    className="glass-card rounded-2xl p-6 h-full flex flex-col service-card-hover group cursor-default relative overflow-hidden"
                  >
                    {/* Sequential number — depth layer */}
                    <span
                      className="card-number absolute top-4 right-5 text-4xl font-black opacity-[0.04] text-white select-none pointer-events-none leading-none"
                      aria-hidden="true"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>

                    {/* Icon */}
                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-all duration-300 ${
                        isGoldAccent
                          ? "bg-gold/10 border border-gold/25 group-hover:bg-gold/20 group-hover:border-gold/50"
                          : "bg-electric/10 border border-electric/20 group-hover:bg-electric/20 group-hover:border-electric/45"
                      }`}
                    >
                      <Icon
                        className={`w-7 h-7 ${isGoldAccent ? "text-gold" : "text-electric"}`}
                      />
                    </div>

                    <h3 className="font-heading text-white font-bold text-base leading-snug mb-2">
                      {service.name}
                    </h3>
                    <p className="text-white/70 text-sm leading-relaxed flex-1 mb-5">
                      {service.desc}
                    </p>

                    <button
                      type="button"
                      data-ocid={`services.button.${i + 1}`}
                      onClick={() => handleServiceQuote(service.name)}
                      className={`flex items-center gap-1.5 text-sm font-bold transition-colors group/btn ${
                        isGoldAccent
                          ? "text-gold hover:text-gold-bright"
                          : "text-electric hover:text-electric-bright"
                      }`}
                    >
                      Get Quote
                      <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </FadeInSection>
              );
            })}
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-electric/30 to-transparent" />
      </section>

      {/* ── WHY CHOOSE US ─────────────────────────────────────── */}
      <section
        id="why-us"
        className="py-24 lg:py-32 bg-navy-deep relative overflow-hidden"
      >
        {/* Background electric arc decoration */}
        <div
          className="absolute -top-32 -right-32 w-96 h-96 rounded-full opacity-5"
          style={{
            background:
              "radial-gradient(circle, oklch(0.6 0.22 240) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full opacity-5"
          style={{
            background:
              "radial-gradient(circle, oklch(0.78 0.17 55) 0%, transparent 70%)",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <FadeInSection className="text-center mb-16">
            <span className="text-gold text-sm font-bold tracking-widest uppercase mb-4 block">
              Our Promise
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-6">
              Why Homeowners Trust{" "}
              <span className="text-electric text-glow-blue">ProSpark</span>
            </h2>
            <p className="text-white/60 text-lg max-w-2xl mx-auto">
              We've built our reputation on reliability, quality, and treating
              every customer like family.
            </p>
          </FadeInSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyUs.map((item, i) => {
              const Icon = item.icon;
              return (
                <FadeInSection key={item.title} delay={i * 0.1}>
                  <div className="glass-card rounded-2xl p-8 h-full text-center group hover:border-gold/30 transition-all duration-300 hover:-translate-y-1">
                    <div className="w-16 h-16 rounded-2xl bg-gold/10 border border-gold/20 flex items-center justify-center mx-auto mb-5 group-hover:bg-gold/15 group-hover:border-gold/40 transition-all duration-300">
                      <Icon className="w-8 h-8 text-gold" />
                    </div>
                    <h3 className="font-heading text-white font-bold text-lg mb-3 leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-white/55 text-sm leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </FadeInSection>
              );
            })}
          </div>

          {/* Stats bar */}
          <FadeInSection delay={0.4}>
            <div className="mt-16 glass rounded-2xl p-8 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
              {[
                { number: "2,500+", label: "Jobs Completed" },
                { number: "15+", label: "Years Experience" },
                { number: "24/7", label: "Emergency Service" },
                { number: "100%", label: "Licensed & Insured" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="font-display text-3xl sm:text-4xl font-black gradient-text mb-1">
                    {stat.number}
                  </div>
                  <div className="text-white/60 text-sm font-semibold">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* ── TESTIMONIALS ──────────────────────────────────────── */}
      <section
        id="testimonials"
        className="py-24 lg:py-32 bg-navy-mid relative"
      >
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection className="text-center mb-16">
            <span className="text-gold text-sm font-bold tracking-widest uppercase mb-4 block">
              Customer Reviews
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-6">
              What Our <span className="gradient-text">Customers Say</span>
            </h2>
            <p className="text-white/60 text-lg max-w-2xl mx-auto">
              Don't take our word for it — here's what real customers have to
              say about ProSpark Electric.
            </p>
          </FadeInSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, i) => (
              <FadeInSection key={testimonial.name} delay={i * 0.15}>
                <div
                  data-ocid={`testimonials.item.${i + 1}`}
                  className="glass-card rounded-2xl p-7 h-full flex flex-col hover:border-gold/25 transition-all duration-300 hover:-translate-y-1"
                >
                  {/* Stars */}
                  <div className="flex gap-1 mb-4">
                    {([1, 2, 3, 4, 5] as const)
                      .slice(0, testimonial.rating)
                      .map((si) => (
                        <Star
                          key={si}
                          className="w-4 h-4 text-gold fill-gold"
                        />
                      ))}
                  </div>

                  {/* Service tag */}
                  <span className="inline-block text-xs font-bold text-electric/80 bg-electric/10 border border-electric/20 rounded-full px-3 py-1 mb-4 w-fit">
                    {testimonial.service}
                  </span>

                  {/* Review */}
                  <blockquote className="text-white/75 text-sm leading-relaxed flex-1 mb-5 italic">
                    "{testimonial.text}"
                  </blockquote>

                  {/* Customer */}
                  <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-electric/40 to-gold/40 flex items-center justify-center">
                      <span className="text-white font-bold text-sm">
                        {testimonial.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </span>
                    </div>
                    <div>
                      <div className="text-white font-semibold text-sm">
                        {testimonial.name}
                      </div>
                      <div className="flex items-center gap-1 text-white/50 text-xs">
                        <MapPin className="w-3 h-3" />
                        {testimonial.location}
                      </div>
                    </div>
                  </div>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      </section>

      {/* ── CONTACT / QUOTE FORM ───────────────────────────────── */}
      <section
        id="contact"
        className="py-24 lg:py-32 bg-navy-deep relative overflow-hidden"
      >
        {/* Glow decoration */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] opacity-10 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse, oklch(0.6 0.22 240) 0%, transparent 70%)",
          }}
        />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <FadeInSection className="text-center mb-12">
            <span className="text-electric text-sm font-bold tracking-widest uppercase mb-4 block">
              Free Quote
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-4">
              Get Your <span className="gradient-text">Free Quote</span> Today
            </h2>
            <p className="text-white/60 text-lg">
              Fill out the form below and we'll get back to you within{" "}
              <span className="text-electric font-bold">1 hour</span>
            </p>
          </FadeInSection>

          {/* Urgency strip */}
          <FadeInSection delay={0.1}>
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="flex items-center gap-2 bg-gold/8 border border-gold/20 rounded-full px-5 py-2.5 text-sm">
                <span className="live-dot w-2 h-2 rounded-full bg-gold inline-block flex-shrink-0" />
                <span className="text-gold/90 font-semibold">
                  ⚡ We typically respond in under{" "}
                  <strong className="text-gold">30 minutes</strong>
                </span>
              </div>
            </div>
          </FadeInSection>

          <FadeInSection delay={0.15}>
            <div className="glass rounded-3xl p-8 sm:p-10 border border-electric/10">
              <AnimatePresence mode="wait">
                {formSuccess ? (
                  <motion.div
                    key="success"
                    data-ocid="contact.success_state"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="text-center py-12"
                  >
                    <div className="w-20 h-20 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="w-10 h-10 text-green-400" />
                    </div>
                    <h3 className="font-display text-3xl font-black text-white mb-3">
                      Quote Request Received!
                    </h3>
                    <p className="text-white/65 text-lg mb-8">
                      Thank you! Our team will contact you within 1 hour to
                      discuss your needs.
                    </p>
                    <Button
                      onClick={() => setFormSuccess(false)}
                      className="bg-electric hover:bg-electric-bright text-white font-bold rounded-full px-8"
                    >
                      Submit Another Request
                    </Button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Full Name */}
                      <div className="space-y-2">
                        <Label
                          htmlFor="name"
                          className="text-white/80 font-semibold text-sm"
                        >
                          Full Name <span className="text-electric">*</span>
                        </Label>
                        <Input
                          id="name"
                          data-ocid="contact.input"
                          placeholder="John Smith"
                          value={formData.name}
                          onChange={(e) =>
                            setFormData((p) => ({ ...p, name: e.target.value }))
                          }
                          required
                          className="bg-navy-surface border-white/10 text-white placeholder:text-white/30 focus:border-electric focus:ring-electric/30 rounded-xl h-12"
                        />
                      </div>

                      {/* Phone */}
                      <div className="space-y-2">
                        <Label
                          htmlFor="phone"
                          className="text-white/80 font-semibold text-sm"
                        >
                          Phone Number <span className="text-electric">*</span>
                        </Label>
                        <Input
                          id="phone"
                          data-ocid="contact.phone_input"
                          type="tel"
                          placeholder="(909) 555-0123"
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData((p) => ({
                              ...p,
                              phone: e.target.value,
                            }))
                          }
                          required
                          className="bg-navy-surface border-white/10 text-white placeholder:text-white/30 focus:border-electric focus:ring-electric/30 rounded-xl h-12"
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <Label
                        htmlFor="email"
                        className="text-white/80 font-semibold text-sm"
                      >
                        Email Address <span className="text-electric">*</span>
                      </Label>
                      <Input
                        id="email"
                        data-ocid="contact.email_input"
                        type="email"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData((p) => ({ ...p, email: e.target.value }))
                        }
                        required
                        className="bg-navy-surface border-white/10 text-white placeholder:text-white/30 focus:border-electric focus:ring-electric/30 rounded-xl h-12"
                      />
                    </div>

                    {/* Service Select */}
                    <div className="space-y-2">
                      <Label
                        htmlFor="service"
                        className="text-white/80 font-semibold text-sm"
                      >
                        Service Needed <span className="text-electric">*</span>
                      </Label>
                      <Select
                        value={formData.serviceType}
                        onValueChange={(v) =>
                          setFormData((p) => ({ ...p, serviceType: v }))
                        }
                        required
                      >
                        <SelectTrigger
                          id="service"
                          data-ocid="contact.select"
                          className="bg-navy-surface border-white/10 text-white focus:border-electric focus:ring-electric/30 rounded-xl h-12"
                        >
                          <SelectValue
                            placeholder="Select a service..."
                            className="text-white/30"
                          />
                        </SelectTrigger>
                        <SelectContent className="bg-navy-surface border-white/10">
                          {serviceNames.map((name) => (
                            <SelectItem
                              key={name}
                              value={name}
                              className="text-white hover:bg-electric/20 focus:bg-electric/20"
                            >
                              {name}
                            </SelectItem>
                          ))}
                          <SelectItem
                            value="Other"
                            className="text-white hover:bg-electric/20 focus:bg-electric/20"
                          >
                            Other
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Message */}
                    <div className="space-y-2">
                      <Label
                        htmlFor="message"
                        className="text-white/80 font-semibold text-sm"
                      >
                        Project Details
                      </Label>
                      <Textarea
                        id="message"
                        data-ocid="contact.textarea"
                        placeholder="Tell us more about your electrical needs, what's happening, or any specific requirements..."
                        value={formData.message}
                        onChange={(e) =>
                          setFormData((p) => ({
                            ...p,
                            message: e.target.value,
                          }))
                        }
                        rows={4}
                        className="bg-navy-surface border-white/10 text-white placeholder:text-white/30 focus:border-electric focus:ring-electric/30 rounded-xl resize-none"
                      />
                    </div>

                    {/* Trust micro-badges */}
                    <div className="flex flex-wrap items-center justify-center gap-3 py-1">
                      {[
                        { icon: Shield, label: "SSL Secure" },
                        { icon: CheckCircle, label: "No Spam" },
                        { icon: Clock, label: "Fast Response" },
                      ].map(({ icon: TrustIcon, label }) => (
                        <div
                          key={label}
                          className="flex items-center gap-1.5 text-white/40 text-xs"
                        >
                          <TrustIcon className="w-3 h-3 text-electric/60" />
                          {label}
                        </div>
                      ))}
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      data-ocid="contact.submit_button"
                      disabled={submitQuote.isPending}
                      className="btn-shimmer w-full text-white font-black text-lg py-5 rounded-xl disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
                    >
                      {submitQuote.isPending ? (
                        <>
                          <Loader2
                            className="w-5 h-5 animate-spin"
                            data-ocid="contact.loading_state"
                          />
                          Submitting Your Request…
                        </>
                      ) : (
                        <>
                          <Zap className="w-5 h-5" />
                          Request My Free Quote
                        </>
                      )}
                    </button>

                    {submitQuote.isError && (
                      <p
                        data-ocid="contact.error_state"
                        className="text-red-400 text-sm text-center"
                      >
                        Something went wrong. Please try again or call us
                        directly.
                      </p>
                    )}

                    <p className="text-white/35 text-xs text-center">
                      🔒 Your information is 100% private and will never be
                      shared.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </FadeInSection>

          {/* Contact info strip */}
          <FadeInSection delay={0.3}>
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
              {[
                {
                  icon: Phone,
                  label: "Call Us",
                  value: "(909) 555-0123",
                  href: "tel:+19095550123",
                },
                {
                  icon: Mail,
                  label: "Email Us",
                  value: "info@prosparkelectric.com",
                  href: "mailto:info@prosparkelectric.com",
                },
                {
                  icon: Clock,
                  label: "Hours",
                  value: "24/7 Emergency Service",
                  href: null,
                },
              ].map((item) => {
                const Icon = item.icon;
                const content = (
                  <div
                    key={item.label}
                    className="glass-card rounded-xl p-4 flex flex-col items-center gap-2 hover:border-electric/30 transition-colors"
                  >
                    <Icon className="w-5 h-5 text-electric" />
                    <span className="text-white/50 text-xs font-semibold uppercase tracking-wide">
                      {item.label}
                    </span>
                    <span className="text-white/85 text-sm font-semibold">
                      {item.value}
                    </span>
                  </div>
                );
                return item.href ? (
                  <a key={item.label} href={item.href}>
                    {content}
                  </a>
                ) : (
                  <div key={item.label}>{content}</div>
                );
              })}
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* ── FOOTER ─────────────────────────────────────────────── */}
      <footer className="bg-navy-deep border-t border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img
                  src="/assets/generated/electrician-logo-transparent.dim_300x300.png"
                  alt="ProSpark Electric"
                  className="w-10 h-10 object-contain"
                />
                <span className="font-display text-xl font-bold">
                  <span className="text-white">ProSpark</span>{" "}
                  <span className="text-electric">Electric</span>
                </span>
              </div>
              <p className="text-white/50 text-sm leading-relaxed max-w-xs">
                Powering homes and businesses with expert electrical solutions.
                Licensed, insured, and trusted by thousands of customers.
              </p>
              <div className="mt-4 flex items-center gap-2">
                <Phone className="w-4 h-4 text-gold" />
                <a
                  href="tel:+19095550123"
                  className="text-gold font-bold text-lg hover:text-gold-bright transition-colors"
                >
                  (909) 555-0123
                </a>
              </div>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-heading text-white font-bold mb-4 text-sm uppercase tracking-widest">
                Services
              </h4>
              <ul className="space-y-2">
                {services.slice(0, 6).map((s) => (
                  <li key={s.name}>
                    <button
                      type="button"
                      data-ocid="footer.link"
                      onClick={() => handleServiceQuote(s.name)}
                      className="text-white/50 text-sm hover:text-electric transition-colors text-left"
                    >
                      {s.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-heading text-white font-bold mb-4 text-sm uppercase tracking-widest">
                Quick Links
              </h4>
              <ul className="space-y-2">
                {[
                  { label: "Our Services", id: "services" },
                  { label: "Why Choose Us", id: "why-us" },
                  { label: "Customer Reviews", id: "testimonials" },
                  { label: "Get Free Quote", id: "contact" },
                ].map((link) => (
                  <li key={link.label}>
                    <button
                      type="button"
                      data-ocid="footer.link"
                      onClick={() => scrollTo(link.id)}
                      className="text-white/50 text-sm hover:text-electric transition-colors text-left"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>

              <div className="mt-6 space-y-1">
                <div className="flex items-center gap-2 text-white/50 text-xs">
                  <CheckCircle className="w-3.5 h-3.5 text-electric flex-shrink-0" />
                  <span>State Licensed Electricians</span>
                </div>
                <div className="flex items-center gap-2 text-white/50 text-xs">
                  <CheckCircle className="w-3.5 h-3.5 text-electric flex-shrink-0" />
                  <span>Fully Bonded & Insured</span>
                </div>
                <div className="flex items-center gap-2 text-white/50 text-xs">
                  <CheckCircle className="w-3.5 h-3.5 text-electric flex-shrink-0" />
                  <span>Satisfaction Guaranteed</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-white/35 text-xs">
            <span>© {currentYear} ProSpark Electric. All rights reserved.</span>
            <span>
              Built with ❤️ using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                  typeof window !== "undefined" ? window.location.hostname : "",
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-electric hover:text-electric-bright transition-colors"
              >
                caffeine.ai
              </a>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
