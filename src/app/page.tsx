import Image from "next/image";
import AnimatedStats from "./animated-stats";

const navigation = [
  { href: "#home", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#about", label: "About us" },
  { href: "#contact", label: "Contact" },
];

const services = [
  {
    number: "01",
    name: "Construction management",
    description:
      "From planning to handover, we keep every project organized, on schedule, and built to the highest standard.",
    icon: "building",
  },
  {
    number: "02",
    name: "Equipment rentals",
    description:
      "Reliable, well-maintained heavy equipment to keep your team moving and your job site productive.",
    icon: "equipment",
  },
  {
    number: "03",
    name: "Construction materials",
    description:
      "Quality materials and dependable supply for projects of every size, delivered with care and precision.",
    icon: "materials",
  },
  {
    number: "04",
    name: "Consultation",
    description:
      "Practical advice from experienced people to help shape your plans and make your next project a success.",
    icon: "consultation",
  },
] as const;

const projects = [
  {
    name: "UMEE Parking",
    location: "San Jose · Sta. Catalina St.",
    image: "UMEE_PARKING_SAN_JOSE_STA_CATALINA_ST.webp",
  },
  {
    name: "Henia Hotel",
    location: "Public Market",
    image: "HENIA_HOTEL_PUBLIC_MARKET.webp",
  },
  {
    name: "Dumaguete Christian School",
    location: "Dumaguete City",
    image: "DGTE_CHRISTIAN_SCHOOL_ALVI_TIA_Architect.webp",
  },
  {
    name: "Alano & Sons Building",
    location: "Real St.",
    image: "ALANO_SONS_BLDG_REAL_ST.webp",
  },
  {
    name: "Qualfon 1",
    location: "Bantayan",
    image: "QUALFON_1_Bantayan.webp",
  },
  {
    name: "HVL Building",
    location: "Santa Rosa St.",
    image: "HVL_BLDG_Santa_Rosa_St.webp",
  },
];

type ServiceIconName = (typeof services)[number]["icon"];

function ServiceIcon({ name }: { name: ServiceIconName }) {
  const commonProps = {
    "aria-hidden": true as const,
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.6,
    viewBox: "0 0 48 48",
  };

  switch (name) {
    case "building":
      return (
        <svg {...commonProps}>
          <path d="M10 40V11l14-5v34M24 17h14v23M6 40h36M16 15v2m0 7v2m0 7v2m16-9v2m0 7v2" />
        </svg>
      );
    case "equipment":
      return (
        <svg {...commonProps}>
          <path d="M5 31h5l4-13h12l7 8h7l4 5v8H5zM14 18l-3-7h9m6 7 6 8M15 39a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm20 0a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
        </svg>
      );
    case "materials":
      return (
        <svg {...commonProps}>
          <path d="m24 7 18 9-18 9-18-9 18-9Zm-18 17 18 9 18-9M6 32l18 9 18-9" />
        </svg>
      );
    case "consultation":
      return (
        <svg {...commonProps}>
          <path d="M24 6v5m0 26v5m18-18h-5M11 24H6m30.7-12.7-3.5 3.5M14.8 33.2l-3.5 3.5m25.4 0-3.5-3.5m-18.4-18.4-3.5-3.5" />
          <circle cx="24" cy="24" r="13" />
          <path d="m24 17 4 7-4 7-4-7 4-7Z" />
        </svg>
      );
  }
}

function AnimatedTitleLine({
  text,
  accent = false,
  delayOffset = 0,
}: {
  text: string;
  accent?: boolean;
  delayOffset?: number;
}) {
  const characterCount = text.replaceAll(" ", "").length;
  const center = (characterCount - 1) / 2;
  const titleWords = text.split(" ");

  const words = titleWords.flatMap((word, wordIndex) => {
    const wordOffset = titleWords
      .slice(0, wordIndex)
      .reduce((offset, previousWord) => offset + previousWord.length, 0);

    const wordElement = (
      <span className="hero-title-word" key={`${word}-${wordIndex}`}>
        {Array.from(word).map((character, index) => (
          <span
            className="hero-title-character"
            key={index}
            style={{
              animationDelay: `${delayOffset + Math.abs(wordOffset + index - center) * 45}ms`,
            }}
          >
            {character}
          </span>
        ))}
      </span>
    );

    return wordIndex === 0 ? [wordElement] : [" ", wordElement];
  });

  return (
    <span
      className={`hero-title-line${accent ? " hero-title-line-accent" : ""}`}
      aria-hidden="true"
    >
      {words}
    </span>
  );
}

export default function Home() {
  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="G. Uymatiao Jr. Construction home">
          <Image
            src="/images/brand/newlogo.png"
            alt=""
            width={44}
            height={44}
            priority
          />
          <span className="brand-name">
            G. Uymatiao Jr.
            <strong>Construction</strong>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
          <a className="nav-cta" href="#contact">
            Let&apos;s talk <span aria-hidden="true">↗</span>
          </a>
        </nav>

        <details className="mobile-menu">
          <summary aria-label="Toggle navigation">
            <span />
            <span />
            <span />
          </summary>
          <nav aria-label="Mobile navigation">
            {navigation.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
        </details>
      </header>

      <main>
        <section className="hero" id="home" aria-labelledby="hero-title">
          <div className="hero-shade" />
          <div className="hero-content">
            <p className="hero-kicker">Building dreams, crafting legacies</p>
            <h1 id="hero-title" aria-label="G. Uymatiao Jr. Construction">
              <AnimatedTitleLine text="G. Uymatiao Jr." />
              <AnimatedTitleLine text="Construction" accent delayOffset={180} />
            </h1>
            <p className="hero-tagline">Where precision meets craftsmanship.</p>
            <a className="button button-light" href="#contact">
              Contact us today <span aria-hidden="true">↗</span>
            </a>
          </div>
          <a className="scroll-cue" href="#services">
            <span>Scroll to explore</span>
            <span className="scroll-line" aria-hidden="true" />
          </a>
        </section>

        <section className="services section-pad" id="services" aria-labelledby="services-title">
          <div className="section-heading">
            <p className="eyebrow">Built around your vision</p>
            <h2 id="services-title">Services we provide</h2>
            <p className="section-intro">
              From the first conversation to the finishing details, our team brings
              expertise and care to every stage of your project.
            </p>
          </div>

          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.number}>
                <div className="service-card-top">
                  <span className="service-number">{service.number}</span>
                  <ServiceIcon name={service.icon} />
                </div>
                <h3>{service.name}</h3>
                <p>{service.description}</p>
                <a href="#contact" className="text-link">
                  Know more <span aria-hidden="true">↗</span>
                </a>
              </article>
            ))}
          </div>
        </section>

        <AnimatedStats />

        <section className="projects section-pad" id="projects" aria-labelledby="projects-title">
          <div className="section-heading">
            <p className="eyebrow">Made to stand the test of time</p>
            <h2 id="projects-title">Finished projects</h2>
            <p className="section-intro">
              A selection of places and spaces we are proud to have brought to life.
              Every project is built on a promise of quality, precision, and care.
            </p>
          </div>

          <div className="project-grid">
            {projects.map((project, index) => (
              <a className="project-card" href="#contact" key={project.name}>
                <div className="project-image">
                  <Image
                    src={`/images/projects/${project.image}`}
                    alt={`${project.name}, ${project.location}`}
                    fill
                    sizes="(max-width: 680px) 100vw, (max-width: 980px) 50vw, 33vw"
                  />
                  <span className="project-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="project-arrow" aria-hidden="true">
                    ↗
                  </span>
                </div>
                <div className="project-caption">
                  <h3>{project.name}</h3>
                  <p>{project.location}</p>
                </div>
              </a>
            ))}
          </div>
          <a className="button button-green projects-cta" href="#contact">
            Discuss your project <span aria-hidden="true">↗</span>
          </a>
        </section>

        <section className="about" id="about" aria-labelledby="about-title">
          <div className="about-shade" />
          <div className="about-content">
            <p className="eyebrow eyebrow-light">A legacy built with purpose</p>
            <h2 id="about-title">About G. Uymatiao Jr. Construction</h2>
            <p>
              Since 1982, G. Uymatiao Jr. Construction has been a cornerstone of
              expertise and innovation in the construction industry. Across diverse
              design and construction projects, we have built a reputation for
              quality and reliability — with specialized work in roofing, structural
              steel, electrical systems, and more.
            </p>
            <p>
              We believe a lasting structure starts with a team that cares about
              every detail. That belief guides every project and every partnership.
            </p>
            <a className="button button-light" href="#contact">
              Learn more <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="about-note">
            <span>1982</span>
            <p>Building with purpose for over four decades.</p>
          </div>
        </section>

        <section className="contact section-pad" id="contact" aria-labelledby="contact-title">
          <div className="contact-mark" aria-hidden="true">GU</div>
          <div className="contact-content">
            <p className="eyebrow">Your next project starts here</p>
            <h2 id="contact-title">
              Work with G. Uymatiao Jr. Construction
            </h2>
            <p>
              Tell us what you have in mind. From construction management to
              equipment rentals, our team is ready to help bring your vision to life.
            </p>
            <a
              className="button button-green"
              href="mailto:glubrosdevtcorp@gmail.com?subject=Construction%20project%20inquiry"
            >
              Get in touch <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-content">
          <nav className="footer-nav" aria-label="Footer navigation">
            {navigation.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <p className="footer-label">Get in touch</p>
          <div className="social-links">
            <a href="https://www.facebook.com/glujr" target="_blank" rel="noreferrer" aria-label="Facebook">
              <svg viewBox="0 0 48 48" aria-hidden="true">
                <path fill="currentColor" d="M27.5 43V26.2h5.7l.9-6.5h-6.6v-4.1c0-1.9.6-3.2 3.3-3.2h3.5V6.6c-.6-.1-2.7-.3-5.2-.3-5.2 0-8.8 3.2-8.8 9v4.4h-5.9v6.5h5.9V43h7.2Z" />
              </svg>
            </a>
            <a href="mailto:glubrosdevtcorp@gmail.com" aria-label="Email">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <path d="M3 5.5h18v13H3zM3.5 6l8.5 7 8.5-7" />
              </svg>
            </a>
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.7" cy="6.7" r="0.8" fill="currentColor" stroke="none" />
              </svg>
            </a>
          </div>
          <p className="copyright">2026 <span aria-hidden="true">│</span> G. Uymatiao Jr. Construction</p>
        </div>
      </footer>
    </>
  );
}
