import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Compass,
  Layers3,
  MapPin,
  Sparkle,
} from "lucide-react";

export const FLAGSHIP_TITLE = "Foundry Finn | A free business plan for your ZIP code";
export const FLAGSHIP_DESCRIPTION =
  "Turn a local service idea into a free 11-section business blueprint. Research your ZIP code, shape your prices, and get a 14-day launch plan.";

const blueprint = [
  {
    label: "Know the neighborhood",
    title: "See who you’re building for.",
    body: "Get a local market overview, named competitors, likely customers, and places to meet them. Compare what nearby providers offer and find a gap worth testing.",
    example:
      "South Philadelphia sample · Compare storefront and row-home exterior cleaning as two distinct offers.",
    Icon: MapPin,
  },
  {
    label: "Shape the offer",
    title: "Give customers a clear choice.",
    body: "Turn your service into three packages, match the offer to your starting budget, and get a name, tagline, and visual direction you can put to work.",
    example:
      "South Philadelphia sample · Separate a walkway wash, a full façade wash, and recurring storefront care.",
    Icon: Layers3,
  },
  {
    label: "Make the first moves",
    title: "Know what to do on day one.",
    body: "Leave with a 14-day schedule, an 11-day follow-through sequence, and click-by-click playbooks for customer outreach, your tool stack, and setup resources.",
    example:
      "South Philadelphia sample · Identify the storefronts you can reach and pick a route for your first conversations.",
    Icon: Compass,
  },
];

export function FinnMark() {
  return (
    <span className="ff-lockup">
      <span className="ff-monogram" aria-hidden="true">
        <span>F</span>
        <span>F</span>
      </span>
      <span className="ff-wordmark">Foundry Finn</span>
    </span>
  );
}

type FlagshipProps = {
  home?: string;
  engine?: string;
  guides?: boolean;
};

export function FoundryFlagship({ home = "/finn/", engine = "", guides = false }: FlagshipProps) {
  const intake = engine + "/finn/app";
  const sample = engine + "/plans/sample";

  return (
    <div className="ff">
      <a className="ff-skip" href="#main-finn">
        Skip to content
      </a>
      <header className="ff-header">
        <div className="ff-container ff-nav">
          <a href={home} aria-label="Foundry Finn home">
            <FinnMark />
          </a>
          <nav aria-label="Foundry Finn">
            <a href="#blueprint">The blueprint</a>
            {guides && <a href={home + "guides/"}>Business guides</a>}
            <a href={sample}>Sample report</a>
          </nav>
          <a className="ff-button ff-button-outline ff-nav-cta" href={intake}>
            Start free <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </header>

      <main id="main-finn">
        <section className="ff-hero" aria-labelledby="finn-headline">
          <picture className="ff-hero-image">
            <source media="(max-width: 720px)" srcSet="/finn-media/founder-768.webp" />
            <img
              src="/finn-media/founder-1536.webp"
              alt=""
              width="1536"
              height="1024"
              fetchPriority="high"
            />
          </picture>
          <div className="ff-hero-wash" aria-hidden="true" />
          <div className="ff-hero-type" aria-hidden="true">
            FINN
          </div>
          <div className="ff-orbit" aria-hidden="true">
            <span />
            <span />
          </div>
          <div className="ff-container ff-hero-content">
            <div className="ff-hero-copy">
              <p className="ff-eyebrow">
                <span /> Local business planning
              </p>
              <h1 id="finn-headline">
                Build a business <em>where you are.</em>
              </h1>
              <p className="ff-lede">
                Bring a skill, a U.S. ZIP code, and a budget. Foundry Finn turns them into a free,
                researched business plan and a 14-day schedule you can actually follow.
              </p>
              <div className="ff-actions">
                <a className="ff-button ff-button-primary" href={intake}>
                  Build my free plan <ArrowRight aria-hidden="true" />
                </a>
                <a className="ff-text-link" href="#blueprint">
                  Explore the blueprint <ArrowDown aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        <div className="ff-facts">
          <div className="ff-container ff-facts-inner">
            <p>
              <strong>3</strong> starting questions
            </p>
            <p>
              <strong>11</strong> blueprint sections
            </p>
            <p>
              <strong>14</strong> days mapped out
            </p>
          </div>
        </div>

        <section
          className="ff-container ff-blueprint"
          id="blueprint"
          aria-labelledby="blueprint-title"
        >
          <div className="ff-blueprint-copy">
            <p className="ff-eyebrow">
              <span /> Inside the blueprint
            </p>
            <h2 id="blueprint-title">
              From a good idea to <em>your first move.</em>
            </h2>
            <p>
              Open a section to see what Finn builds for your business and how it looks in a real
              sample report.
            </p>
            <a className="ff-text-link" href={sample}>
              Read the full sample report <ArrowUpRight aria-hidden="true" />
            </a>
            <a className="ff-text-link ff-launch-link" href={engine + "/launch"}>
              See the 11-day launch sequence <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
          <div className="ff-preview">
            {blueprint.map(({ label, title, body, example, Icon }, index) => (
              <details name="finn-blueprint" key={label} open={index === 0}>
                <summary>
                  <Icon aria-hidden="true" />
                  <span>{label}</span>
                  <span className="ff-plus" aria-hidden="true" />
                </summary>
                <div className="ff-detail">
                  <h3>{title}</h3>
                  <p>{body}</p>
                  <p className="ff-example">{example}</p>
                </div>
              </details>
            ))}
          </div>
        </section>

        <section className="ff-field" aria-labelledby="finn-intake-title">
          <div className="ff-container ff-field-inner">
            <img
              src="/finn-media/storefront-1080.webp"
              alt="A small-business owner opening a neighborhood storefront in morning light"
              width="1080"
              height="720"
              loading="lazy"
            />
            <div className="ff-field-copy">
              <p className="ff-eyebrow">
                <Sparkle aria-hidden="true" /> Start with what you know
              </p>
              <h2 id="finn-intake-title">
                What could you offer <em>close to home?</em>
              </h2>
              <p>
                Cleaning, bookkeeping, a trade, or a service neighbors already ask you for. Sign in,
                answer three questions, and download your blueprint when it’s ready.
              </p>
              <a className="ff-button ff-button-light" href={intake}>
                Build my free plan <ArrowRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="ff-container ff-footer">
        <a href={home} aria-label="Foundry Finn home">
          <FinnMark />
        </a>
        {guides && <a href={home + "guides/"}>Explore the business guides</a>}
        <a href="/privacy">Privacy</a>
        <a href="/terms">Terms</a>
        <a href="https://thinktanksolutionsai.cloud/">
          Think Tank Solutions AI <ArrowUpRight aria-hidden="true" />
        </a>
      </footer>
    </div>
  );
}
