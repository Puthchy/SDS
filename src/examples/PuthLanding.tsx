import { Footer, Header } from "compositions";
import placeholder from "../ui/images/placeholder.svg";
import "./PuthLanding.css";

const FEATURES = [
  {
    title: "30+ Accessible Components",
    desc: "From buttons to complex layouts — every component is built with accessibility first, fully keyboard-navigable and screen-reader friendly.",
    action: "Explore components",
  },
  {
    title: "Design Tokens & Theming",
    desc: "A complete token system for colors, spacing, typography and radii. Switch between light and dark themes with a single variable change.",
    action: "View tokens",
  },
  {
    title: "Figma Code Connect",
    desc: "Every component is connected to Figma. Go from design to production-ready code without losing fidelity or fighting naming mismatches.",
    action: "Learn more",
  },
];

const TESTIMONIALS = [
  {
    quote: '"Puth cut our design-to-dev handoff time in half. We ship faster and the code actually matches the designs."',
    name: "Alex Kim",
    role: "Lead Designer, Acme Corp",
  },
  {
    quote: '"The token system is brilliant. One update in Figma, one update in code — done. No more drift."',
    name: "Sara Chen",
    role: "Frontend Engineer, Vercel",
  },
  {
    quote: '"Finally a design system that doesn\'t fight you. The components just work out of the box."',
    name: "Marco Rossi",
    role: "Product Manager, Linear",
  },
  {
    quote: '"Accessibility is baked in everywhere. It\'s the first system I\'ve used that I trust with enterprise clients."',
    name: "Priya Nair",
    role: "UX Engineer, Stripe",
  },
  {
    quote: '"The Storybook integration is top notch. Our whole team uses it as the single source of truth."',
    name: "James Liu",
    role: "CTO, Startup Studio",
  },
  {
    quote: '"Onboarding new devs is so much easier now. Point them at the docs and they\'re productive in an hour."',
    name: "Lena Müller",
    role: "Engineering Lead, N26",
  },
];

export function PuthLanding() {
  return (
    <div className="puth-landing">
      <Header />

      {/* Hero */}
      <section className="puth-hero">
        <div className="puth-hero__content">
          <span className="puth-hero__badge">✨ Your new design system is here</span>
          <h1 className="puth-hero__title">
            Build beautiful UIs
            <br />
            with Puth Design System
          </h1>
          <p className="puth-hero__subtitle">
            A complete, accessible component library crafted with love.
            <br />
            Design faster, build smarter — all with one cohesive system.
          </p>
          <div className="puth-hero__ctas">
            <button className="puth-hero__btn puth-hero__btn--primary">Get Started Free</button>
            <button className="puth-hero__btn puth-hero__btn--secondary">View Components</button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="puth-section">
        <div className="puth-section__heading">
          <h2 className="puth-section__title">Everything you need to build</h2>
          <p className="puth-section__subtitle">
            From buttons to complex layouts — all components are accessible, customizable, and ready to use.
          </p>
        </div>
        <div className="puth-feature-cards">
          {FEATURES.map((f) => (
            <div key={f.title} className="puth-feature-card">
              <div className="puth-feature-card__image">
                <img src={placeholder} alt="" />
              </div>
              <div className="puth-feature-card__body">
                <div>
                  <p className="puth-feature-card__title">{f.title}</p>
                  <p className="puth-feature-card__desc">{f.desc}</p>
                </div>
                <button className="puth-feature-card__action">{f.action}</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Panel */}
      <div className="puth-panel">
        <div className="puth-panel__image">
          <img src={placeholder} alt="" />
        </div>
        <div className="puth-panel__image">
          <img src={placeholder} alt="" />
        </div>
      </div>

      {/* Testimonials */}
      <section className="puth-section puth-section--secondary">
        <div className="puth-section__heading">
          <h2 className="puth-section__title">Loved by designers &amp; developers</h2>
          <p className="puth-section__subtitle">
            Thousands of teams use Puth to build their products faster.
          </p>
        </div>
        <div className="puth-testimonials">
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="puth-testimonial-card">
              <p className="puth-testimonial-card__quote">{t.quote}</p>
              <div className="puth-testimonial-card__author">
                <div className="puth-testimonial-card__avatar">
                  <img src={placeholder} alt={t.name} />
                </div>
                <div className="puth-testimonial-card__info">
                  <p className="puth-testimonial-card__name">{t.name}</p>
                  <p className="puth-testimonial-card__role">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
