import { useEffect, useRef, useState } from "react";
import Hero from "../components/Hero";
import { companyInfo } from "../data/company";
import { team } from "../data/team";
import { stats } from "../data/stats";
import "../css/Home.css";
import "../css/ScrollReveal.css";
import { useNavigate } from "react-router-dom";
import { useScrollReveal } from "../hooks/useScrollReveal";
import ceoImage from "../assets/jsbGroupWebsite/ceoHomeBanner.webp";


// break
import visionImg from "../assets/About us/Vision.webp";
import missionImg from "../assets/About us/MISSION__.webp";
import purposeImg from "../assets/About us/Purpose__.webp";
import rushab from "../assets/Partners/rushab-assets-1.webp";
import sinha from "../assets/Partners/sanjeevupdated.webp";
import sanal from "../assets/Partners/sanal-assets-1.webp";
import deep from "../assets/Partners/deep01.webp";
import supriyaImg from "../assets/Partners/supriya-assets-1.webp";
import naz from "../assets/Partners/Nas-asset-1.webp";
import ashik from "../assets/Partners/ashiknew.webp";
import noel from "../assets/Partners/noel.webp";

// Impact icons
import icon01 from "../assets/icons-impact/icon-01.webp";
import icon02 from "../assets/icons-impact/icon-02.webp";
import icon03 from "../assets/icons-impact/icon-03.webp";
import icon04 from "../assets/icons-impact/icon-04.webp";


// home page image 
import pressmanshomeimage from "../assets/homepageimg/pressmansimagehome.webp";
// import groupPhoto2 from "../assets/group/group-photo-2.jpg";
import motivimagehome from "../assets/homepageimg/motivimagehome.webp";
import snapimagehome from "../assets/homepageimg/snapimagehome.webp";
import zerogimagehome from "../assets/homepageimg/zerogimagehome.webp";

/* ─── CEO Writeup ─────────────────────────────────────────────── */
const statIcons = [
  <img src={icon01} alt="" width="80" height="80" />,
  <img src={icon02} alt="" width="80" height="80" />,
  <img src={icon03} alt="" width="80" height="80" />,
  <img src={icon04} alt="" width="80" height="80" />,
];

const verticalCategories = [
  {
    label: "Investment",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path
          d="M3 20h18"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M4 16l5-5 4 3 7-8"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15 6h5v5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    label: "Retail & Distribution",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path
          d="M7 8V6a5 5 0 0 1 10 0v2"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <rect
          x="4"
          y="8"
          width="16"
          height="13"
          rx="1.5"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M9 12a3 3 0 0 0 6 0"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    label: "Technology",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <rect
          x="7"
          y="7"
          width="10"
          height="10"
          rx="1.2"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <rect
          x="10"
          y="10"
          width="4"
          height="4"
          rx="0.6"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <path
          d="M9 3v2M12 3v2M15 3v2M9 19v2M12 19v2M15 19v2M3 9h2M3 12h2M3 15h2M19 9h2M19 12h2M19 15h2"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    label: "Food & Beverage (F&B)",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path
          d="M7 3v7a2 2 0 0 0 2 2v9M7 3v5M9 3v5M11 3v7a2 2 0 0 1-2 2"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M17 3c-1.7 0-3 1.8-3 4s1.3 4 3 4v10"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    label: "Turnkey Interiors ",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path
          d="M5 11V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <rect
          x="3"
          y="11"
          width="18"
          height="6"
          rx="1.5"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M4 17v3M20 17v3"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },

  {
    label: "Fitness & Sports ",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path
          d="M4 10v4M20 10v4"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <rect x="1.5" y="9" width="3" height="6" rx="1" fill="currentColor" />
        <rect x="19.5" y="9" width="3" height="6" rx="1" fill="currentColor" />
        <rect
          x="5.5"
          y="7.5"
          width="2.5"
          height="9"
          rx="1"
          fill="currentColor"
        />
        <rect
          x="16"
          y="7.5"
          width="2.5"
          height="9"
          rx="1"
          fill="currentColor"
        />
        <path
          d="M8 12h8"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

const directors = [

    {
      name: "Noel Harrison",
      role: "Partner",
      desc: "With over 30 years of commercial experience in supply and distribution across retail, software, and electronics industries, Deep brings a wealth of expertise to his role as Managing Director of Denaster.Under his leadership for more than two decades",
      img: noel,
      order: 2,
    },
  {
    name: "Naz Hayat",
    role: "Partner",
    bio: "30+ years in software and electronics industries. Worked with major UK and international retailers including Amazon and HMV. Expert in distribution channels.",
    slug: "naz-hayat",
    img: naz,
    order: 4,
  },
  {
    name: "Rushab Bhatnagar",
    role: "Director",
    bio: "Master’s in strategic marketing from Imperial College, and a bachelor’s degree in Business & Economics from Exeter",
    slug: "rushab-bhatnagar",
    img: rushab,
    order: 5,
  },
  {
    name: "Sanjeev K Sinha",
    role: "Group CFO",
    bio: "A Chartered Accountant with close to three decades of experience turning finance from a reporting function into a driver of profitability and growth. My remit today covers business strategy, the full accounting and finance function, IT, HR & Administration and Marketing — with a particular focus on operational efficiency and new business development. Designing the policies, procedures and controls that let a fast-moving group scale cleanly is where I do my best work. Over my career I've built and re-engineered finance and commercial functions at Landmark Group (EMAX), Sana Fashion, Samsung India and Mattel Inc. Core strengths: business & financial strategy, commercial finance, budgeting & forecasting, controls & SOP design, supply chain and working-capital management, ERP and process automation, and building teams that run the numbers well.",
    slug: "sanjeev-sinha",
    img: sinha,
    order: 7,
  },
  {
    name: "Mohammed Ashik",
    role: "Group CTO",
    bio: "An accomplished MBA in Data Science and Applied AI - With over 15 years of experience in technology, enterprise systems and digital transformation, Mohammed Ashik is a strategic technology leader specializing in AI-enabled ERP and enterprise platform architecture across the retail, distribution, FMCG and fitness sectors. An accomplished PhD professional with an MBA in Data Science and Applied AI, he brings together strong academic expertise and extensive hands-on experience in building intelligent, scalable and data-driven technology ecosystems.    His expertise encompasses ERP and POS systems, enterprise integrations, AI and ML-driven analytics, intelligent MIS platforms, eCommerce solutions, cloud and microservices architecture, and cross-platform digital applications. His approach focuses on transforming complex business operations into integrated, automated and decision-driven digital platforms, enabling organizations to leverage technology and data for greater visibility, efficiency and measurable business outcomes.As Chief Technology Officer at JSB Group, he leads the architecture and delivery of integrated technology platforms across multiple business functions and sectors. His responsibilities span enterprise system architecture, ERP and POS integration, AI-driven analytics, business intelligence, cloud infrastructure, eCommerce platforms and API-led system integration. He also heads technology for Vanitykart Technologies DMCC, the Group’s Technology Division, delivering commercial POS solutions, Business Intelligence platforms and technology integrations for external customers.With a strong focus on applied AI and decision intelligence, Mohammed has developed systems that transform enterprise data into actionable insights through intelligent dashboards, forecasting models and automated workflows. His expertise in designing secure API ecosystems, data pipelines and microservices enables seamless connectivity between ERP, POS, commerce, loyalty and operational platforms.His career reflects a commitment to using technology not simply as an operational function, but as a strategic enabler for innovation, scalability and business growth—bridging the intersection of business operations, enterprise architecture and applied artificial intelligence to build future-ready technology platforms.",
    slug: "mohammed-ashik",
    img: ashik,
    order: 8,
  },
  // {
  //   name: "Manish Kishore",
  //   role: "Partner",
  //   bio: "test",
  //   slug: "Manish Kishore",
  //   img: null,
  //   order: 8,
  // },
  {
    name: "Sanal Kumar",
    role: "Business Head",
    bio: "A mechanical engineer with an MBA in Marketing and over three decades of experience across consumer electronics, brand management, distribution and sourcing. As CEO of Target One LLC, I lead business growth and brand development across the UAE and Qatar, with a focus on building brands from the ground up and establishing strong, sustainable market presence.My role spans sourcing, brand positioning, market entry and channel development, bringing together the right brands, partners and distribution networks to create long-term business value.Building enduring relationships with global brands, suppliers and retail partners, while creating the foundations for sustainable growth, is central to how I work.Core strengths: business leadership, brand development, consumer electronics, strategic sourcing, distribution management, market expansion, channel development and partner relationships.",
    slug: "sanal-kumar",
    img: sanal,
    order: 6,
  },
  {
    name: "Deep Bhogal",
    role: "Partner",
    bio: "With over 30 years of commercial experience in supply and distribution across retail, software, and electronics industries, Deep brings a wealth of expertise to his role as Managing Director of Denaster. Under his leadership for more than two decades, Denaster has evolved into a multimillion-dollar SME with a workforce of over 100 employees, establishing itself as a key supplier and operator in the Middle East Duty Free and retail sectors.Deep's strategic vision and passion have driven Denaster to secure exclusive regional rights for renowned brands and leveraging his insights and industry knowledge to foster successful partnerships and drive growth.",
    slug: "deep-bhogal",
    img: deep,
    order: 3,
  },
  {
    name: "Supriya Hurkat",
    role: "Director",
    bio: "A Chartered Accountant (CA) and the accomplished Finance Manager at NB Venture. With a proven track record in financial management, Supriya brings a wealth of expertise to ensure the financial success and growth of our ventures. Her strategic insights, meticulous attention to detail, and ethical approach make her an invaluable asset to our team.",
    slug: "supriya-hurkat",
    img: supriyaImg,
    order: 1,
  },
];

const testimonials = [
  {
    quote:
      "Working with JSB Group has been a transformative experience. Their strategic vision and hands-on approach made all the difference in our growth journey across the region.",
    author: "Client Name",
    role: "CEO, Partner Company",
  },
  {
    quote:
      "The JSB team brings unmatched depth of experience across sectors. Their commitment to excellence and long-term relationships sets them apart from any other group we've worked with.",
    author: "Client Name",
    role: "Director, Partner Company",
  },
];

const contactBlocks = [
  {
    text: "JSB Group operates across multiple sectors including F&B, Retail, Distribution, Fitness, Technology, Venture Capital, Interior Fitouts, and Outdoor Furniture across the UAE. ",
  },
  {
    text: " Our group is built on innovation, excellence, and purpose-driven leadership across all business verticals. ",
  },
  {
    text: "For business inquiries, partnerships, or collaborations, JSB Group welcomes opportunities to connect with global and regional partners.",
  },
];

/* ─── Animation helpers ─────────────────────────────────────── */
function easeOutExpo(t) {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

function parseStatValue(value) {
  const match = value.match(/^([+]?)([\d,]+)\s*([KkMmBb]?)([^0-9]*)$/);
  if (!match) return { prefix: "", numeric: 0, multiplier: 1, suffix: value };
  const prefix = match[1];
  const raw = parseInt(match[2].replace(/,/g, ""), 10);
  const letter = match[3].toUpperCase();
  const tail = match[4];
  const multiplierMap = { K: 1_000, M: 1_000_000, B: 1_000_000_000 };
  const multiplier = multiplierMap[letter] || 1;
  const suffix = letter ? letter + tail : tail;
  return { prefix, numeric: raw, multiplier, suffix };
}

function useCountAnimation(
  target,
  duration = 1800,
  delay = 0,
  trigger = false,
) {
  const [value, setValue] = useState(0);
  const rafRef = useRef(null);
  useEffect(() => {
    if (!trigger) {
      const r = setTimeout(() => setValue(0), 0);
      return () => clearTimeout(r);
    }
    const timeout = setTimeout(() => {
      const start = performance.now();
      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        setValue(Math.round(easeOutExpo(progress) * target));
        if (progress < 1) rafRef.current = requestAnimationFrame(step);
      };
      rafRef.current = requestAnimationFrame(step);
    }, delay);
    return () => {
      clearTimeout(timeout);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [trigger, target, duration, delay]);
  return value;
}

function StatBox({ item, icon, index, trigger }) {
  const { prefix, numeric, suffix } = parseStatValue(item.value);
  const animated = useCountAnimation(numeric, 1800, index * 120, trigger);
  return (
    <div
      className="stat-box"
      data-reveal="up"
      data-delay={String(index * 150 + 100)}
    >
      <div className="stat-icon">{icon}</div>
      <h2>
        {prefix}
        {animated.toLocaleString()}
        {suffix}
      </h2>
      <p className="stat-label">{item.label}</p>
      <small className="stat-desc">{item.desc}</small>
    </div>
  );
}

function GroupPhoto({ image, alt }) {
  return (
    <img
      src={image}
      alt={alt}
      className="group-photo-image"
      loading="lazy"
    />
  );
}

/* ─── CEO Modal ──────────────────────────────────────────────── */
function CeoModal({ onClose }) {
  return (
    <div className="ceo-modal-overlay" onClick={onClose}>
      <div className="ceo-modal" onClick={(e) => e.stopPropagation()}>
        <button className="ceo-modal-close" onClick={onClose}>
          ×
        </button>

        <div className="ceo-modal-img-panel">
          <img src={ceoImage} alt="Neelesh Bhatnagar" />
        </div>

        <div className="ceo-modal-content">
          <span className="ceo-modal-tag">The Architect</span>
          <h2 className="ceo-modal-name">Neelesh Bhatnagar</h2>
          <p className="ceo-modal-role">Founder & CEO , JSB Group</p>
          <div className="ceo-modal-divider" />
           <div className="ceo-modal-bio">
  <p>
    <span
      style={{
        color: "#7a1515",
        fontStyle: "italic",
        fontWeight: "600",
      }}
    >
      Neelesh Bhatnagar doesn’t chase trends—he builds the next chapter of
      commerce, capability, and growth.
    </span>
    <br />
    Neelesh Bhatnagar is a seasoned entrepreneur with{" "}
    <strong>30+ years of experience across the Middle East and India</strong>.
    As <strong>FOUNDER & CEO of JSB Group</strong>, he has built a diversified
    conglomerate with a strong, execution-first focus on{" "}
    <strong>Retail & Distribution</strong>, alongside interests in{" "}
    <strong>fitness, hospitality, healthcare, and technology</strong>.
  </p>

  <p>
    Under Neelesh’s leadership, JSB Group has grown into a multi-vertical
    ecosystem where each business strengthens the other—driving scale,
    operational efficiency, and long-term value creation. His vision has
    guided the Group’s expansion across key markets, establishing meaningful
    presence across the <strong>UAE, and beyond</strong>, while staying deeply connected to the
    needs of customers, partners, and communities.
  </p>

  <p>
    Known for spotting opportunities ahead of the curve, Neelesh leads with a <strong>hands-on style</strong>, decisive execution, and a clear commitment to building
    brands and businesses that last. For him, entrepreneurship isn’t just about
    growth—it’s about impact: creating value not only for shareholders, but for
    the people and communities that power the economy every day.
  </p>

  <p>
    Neelesh’s journey reflects resilience, foresight, and an unwavering belief
    in the power of strong leadership and strategic entrepreneurship to
    transform markets—and lives.
  </p>
</div>
          <a href="/pillars" className="home-modal-btn" onClick={onClose}>
            The Pillars
          </a>
        </div>
      </div>
    </div>
  );
}

/* ─── Director Modal (mirrors CeoModal exactly) ──────────────── */
function DirectorModal({ director, onClose }) {
  if (!director) return null;

  const initials = director.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);

  // Use the full write-up from team.js when available so the Home modal
  // matches the About / Pillars modals; fall back to the short Home bio.
  const fullBio =
    team.coreTeam.find((p) => p.name === director.name)?.desc ??
    director.bio ??
    "";

  return (
    <div className="ceo-modal-overlay" onClick={onClose}>
      <div className="ceo-modal" onClick={(e) => e.stopPropagation()}>
        <button className="ceo-modal-close" onClick={onClose}>
          ×
        </button>

        <div className="ceo-modal-img-panel">
          {director.img ? (
            <img src={director.img} alt={director.name} />
          ) : (
            <div className="pillar-modal-fallback">{initials}</div>
          )}
        </div>

        <div className="ceo-modal-content">
          <span className="ceo-modal-tag">Pillar</span>
          <h2 className="ceo-modal-name">{director.name}</h2>
          <p className="ceo-modal-role">{director.role}</p>
          <div className="ceo-modal-divider" />
          <div className="ceo-modal-bio">
            {fullBio
              .split(/\n+/)
              .map((para) => para.trim())
              .filter(Boolean)
              .map((para, i) => (
                <p key={i}>{para}</p>
              ))}
          </div>
          <a
            href={`/pillars#${director.slug}`}
            className="home-modal-btn"
            onClick={onClose}
          >
            Know More
          </a>
        </div>
      </div>
    </div>
  );
}

/* ─── Brand Modal ────────────────────────────────────────────── */
function BrandModal({ brand, onClose }) {
  if (!brand) return null;
  return (
    <div className="home-modal-overlay" onClick={onClose}>
      <div className="home-modal" onClick={(e) => e.stopPropagation()}>
        <button className="home-modal-close" onClick={onClose}>
          ×
        </button>

        <div className="home-modal-logo-wrap">
          <img src={brand.img} alt={brand.name} data-brand={brand.name} />
        </div>

        <h3 className="home-modal-name">{brand.name}</h3>
        <p className="home-modal-bio">{brand.desc}</p>

        <button
          className="home-modal-btn"
          onClick={() => {
            const url = brand.url;
            onClose();

            setTimeout(() => {
              window.open(url, "_blank", "noopener,noreferrer");
            }, 50);
          }}
        >
          Visit Website
        </button>
      </div>
    </div>
  );
}

/* ─── Directors Slider ───────────────────────────────────────── */
function DirectorsSlider({ onSelect }) {
  const trackRef = useRef();
  const wrapRef = useRef();

  const sortedDirectors = [...directors].sort(
    (a, b) => (a.order || 999) - (b.order || 999),
  );
  const doubled = [...sortedDirectors, ...sortedDirectors];
  const slideAmount = 340;

  return (
    <section id="pillars" className="directors-section">
      <div className="container">
        <div className="section-title-wrap" data-reveal="fade">
          <span className="section-title">Pillars</span>
        </div>

        <div className="directors-slider-wrap">
          <div
            className="directors-marquee"
            ref={wrapRef}
            data-reveal="up"
            data-delay="150"
          >
            <div className="directors-track-marquee" ref={trackRef}>
              {doubled.map((d, i) => (
                <div
                  key={`${d.slug}-${i}`}
                  className="pillar-card"
                  onClick={() => onSelect(d)}
                >
                  <div className="pillar-photo-wrap">
                    {d.img ? (
                      <img
                        src={d.img}
                        alt={d.name}
                        className="pillar-photo"
                        loading="lazy"
                      />
                    ) : (
                      <div className="pillar-avatar-fallback">
                        {d.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")
                          .slice(0, 2)}
                      </div>
                    )}
                    <div className="pillar-photo-accent" />
                  </div>
                  <div className="pillar-text-col">
                    <h4 className="pillar-name">{d.name}</h4>
                    <p className="pillar-role">{d.role}</p>
                    <p className="pillar-bio">{d.bio}</p>
                    <span
                      className="pillar-know-more"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelect(d);
                      }}
                    >
                      Know More →
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            className="slider-nav slider-nav-right"
            onClick={() => {
              trackRef.current.scrollLeft += slideAmount;
            }}
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
}

function VerticalsGrid({ onSelect }) {
  return (
    <section className="home-verticals">
      <div className="container">
        <div className="section-title-wrap" data-reveal="fade">
          <span className="section-title">Verticals</span>
        </div>
        <div className="vertical-cats-grid">
          {verticalCategories.map((cat, i) => (
            <div
              key={cat.label}
              className="vertical-cat-card"
              data-reveal="up"
              data-delay={String(i * 100 + 100)}
              onClick={() => onSelect(cat.label)}
            >
              <div className="vertical-cat-content">
                {cat.icon}
                <h3>{cat.label}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function VisionMissionSection() {
  const cards = [
    {
      label: "Vision",
      text: companyInfo.vision,
      image: visionImg,
    },
    {
      label: "Mission",
      text: companyInfo.mission,
      image: missionImg,
    },
    {
      label: "Purpose",
      text: companyInfo.purpose,
      image: purposeImg,
    },
  ];

  return (
    <section className="section vmp-section home-vmp-section">
      <div className="container">
        <div className="section-title-wrap" data-reveal="fade">
          <span className="section-title">Vision, Mission & Purpose</span>
        </div>

        <div className="vmp-grid">
          {cards.map(({ label, text, image }, i) => (
            <div
              key={label}
              className="vmp-card"
              data-reveal="up"
              data-delay={String(i * 150 + 100)}
            >
              <div className="vmp-card-img">
                <img
                  src={image}
                  alt={`${label} - JSB Group`}
                  className="vmp-card-image"
                />
              </div>

              <div className="vmp-card-body">
                <h3>{label}</h3>
                <p>{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Main component ─────────────────────────────────────────── */
function Home() {
  useScrollReveal();
  const navigate = useNavigate();

  const getId = (title) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  const handleVerticalClick = (title) => {
    const id = getId(title);

    navigate("/verticals", {
      state: { scrollTo: id },
    });

    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 300);
  };

  const sectionRef = useRef(null);
  const [triggered, setTriggered] = useState(false);
  const [ceoModalOpen, setCeoModalOpen] = useState(false);
  const [selectedDirector, setSelectedDirector] = useState(null);
  const [selectedBrand, setSelectedBrand] = useState(null);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") {
        setCeoModalOpen(false);
        setSelectedDirector(null);
        setSelectedBrand(null);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        setCeoModalOpen(false);
        setSelectedDirector(null);
        setSelectedBrand(null);
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange,
      );
    };
  }, []);

  useEffect(() => {
    if (ceoModalOpen || selectedDirector || selectedBrand) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [ceoModalOpen, selectedDirector, selectedBrand]);

  useEffect(() => {
    const resetTimer = setTimeout(() => setTriggered(false), 0);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setTriggered(true);
      },
      { threshold: 0.2 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => {
      clearTimeout(resetTimer);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <Hero />
      {/* ── INTRO ── */}
<section className="section home-intro">
  <div className="container">
    <div className="home-intro-text">
      <h2 data-reveal="up">
        An Organisation Inspired by Dreams &amp; Led by Purpose.
      </h2>

 {companyInfo.about.map((paragraph, index) => (
  <p
    key={index}
    data-reveal="up"
    data-delay={200 + index * 100}
    className={index === 2 ? "about-highlight-red" : ""}
  >
    {paragraph
      .split(/(15\+ companies \/ brands|Investment & Technology,[^.]*?India Verticals)/)
      .map((part, i) =>
        i % 2 === 1 ? <strong key={i}>{part}</strong> : part
      )}
  </p>
))}
    </div>
  </div>
</section>
      {/* ── CEO ── */}
      <section className="ceo-section" data-reveal="fade">
        <div className="ceo-content">
          <img src={ceoImage} alt="CEO" className="ceo-img" loading="lazy" />
          <div className="ceo-info">
            <h3 data-reveal="right">Neelesh Bhatnagar</h3>
            <p className="ceo-role" data-reveal="right" data-delay="150">
              FOUNDER & CEO
            </p>
           <p data-reveal="right" data-delay="250">
  <span
    style={{
      color: "#7a1515",
      fontStyle: "italic",
      fontWeight: "600",
    }}
  >
    Neelesh Bhatnagar doesn’t chase trends—he builds the next chapter of commerce, capability, and growth.
  </span>
  <br />
  Neelesh Bhatnagar is a seasoned entrepreneur with{" "}
  <strong>30+ years of experience across the Middle East and India</strong>.
  As <strong>Founder & CEO of JSB Group</strong>, he has built a diversified
  conglomerate with a strong, execution-first focus on{" "}
  <strong>Retail & Distribution</strong>, alongside interests in{" "}
  <strong>fitness, Sports, hospitality, healthcare, and technology</strong>.
</p>
            <button
              className="read-more-link"
              onClick={() => setCeoModalOpen(true)}
            >
              Read More
            </button>
          </div>
        </div>
      </section>
      {/* vision mission section  */}
      <VisionMissionSection />
      {/* ── VERTICALS GRID ── */}
      <VerticalsGrid onSelect={handleVerticalClick} />{" "}
      {/* ── DIRECTORS SLIDER ── */}
      <DirectorsSlider onSelect={setSelectedDirector} />
      {/* ── IMPACT / STATS ── */}
      <section className="section home-impact" ref={sectionRef}>
        <div className="container">
          <div className="section-title-wrap" data-reveal="fade">
            <span className="section-title">Impact</span>
          </div>
          <p className="impact-intro" data-reveal="up" data-delay="150">
            Crafting Tomorrow's Experiences: Bridging F&B, Retail,
            Distribution, and Technology for a Brighter Future.
          </p>
          <div className="stats-grid">
            {stats.map((item, i) => (
              <StatBox
                key={i}
                item={item}
                icon={statIcons[i]}
                index={i}
                trigger={triggered}
              />
            ))}
          </div>
        </div>
      </section>
    
      {/* ── GROUP PHOTOS ── */}
<section className="home-group-photos">
  <div className="container">
    <div className="group-photo-grid">

      {/* LEFT LARGE IMAGE */}
      <div className="gp-col-left" data-reveal="left">
        <div className="gp-card gp-card--tall">
          <GroupPhoto
            image={snapimagehome}
            alt="JSB Group"
          />
        </div>
      </div>

      {/* MIDDLE LARGE IMAGE */}
      <div
        className="gp-col-mid"
        data-reveal="up"
        data-delay="150"
      >
        <div className="gp-card gp-card--mid">
          <GroupPhoto
            image={zerogimagehome}
            alt="JSB Group"
          />
        </div>
      </div>

      {/* RIGHT TWO IMAGES */}
      <div className="gp-col-right">

        <div
          className="gp-card gp-card--sm"
          data-reveal="right"
          data-delay="200"
        >
          <GroupPhoto
            image={pressmanshomeimage}
            alt="JSB Group"
          />
        </div>

        <div
          className="gp-card gp-card--sm"
          data-reveal="right"
          data-delay="350"
        >
          <GroupPhoto
            image={motivimagehome}
            alt="JSB Group"
          />
        </div>

      </div>
    </div>
  </div>
</section>
      {/* ── TESTIMONIALS ── */}
      <section className="home-testimonials">
        <div className="testimonials-overlay">
          <div className="container">
            <div className="testimonials-inner">
              <div className="testimonials-heading">
                <h2 data-reveal="up">
                  Our Client
                  <br />
                  <span>That Trust Our Service</span>
                </h2>
                <p
                  className="testimonials-sub"
                  data-reveal="up"
                  data-delay="200"
                />
              </div>
              <div className="testimonials-cards">
                {testimonials.map((t, i) => (
                  <div
                    key={i}
                    className="testimonial-card"
                    data-reveal="up"
                    data-delay={String(i * 200 + 100)}
                  >
                    <div className="tq-open">&#8220;</div>
                    <p className="testimonial-text">{t.quote}</p>
                    <div className="tq-close">&#8221;</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* ── CONTACT ── */}
      <section className="home-contact">
        <div className="container">
          <div className="contact-inner">
            <div className="contact-red-panel" data-reveal="left">
              <h2>Get In Touch</h2>
              <div className="contact-info">
                <p>Archita Patel</p>
                <p>Marketing Manager</p>
                <a href="mailto:archita@nbventuresme.com">
                  archita@nbventuresme.com
                </a>
                <p>050-6785243</p>
              </div>
            </div>
            <div className="contact-text-blocks">
              {contactBlocks.map((block, i) => (
                <p
                  key={i}
                  className="contact-text-block"
                  data-reveal="right"
                  data-delay={String(i * 150 + 150)}
                >
                  {block.text}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* ── MODALS ── */}
      {ceoModalOpen && <CeoModal onClose={() => setCeoModalOpen(false)} />}
      <DirectorModal
        director={selectedDirector}
        onClose={() => setSelectedDirector(null)}
      />
      <BrandModal
        brand={selectedBrand}
        onClose={() => setSelectedBrand(null)}
      />
    </>
  );
}

export default Home;