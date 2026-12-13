import { useEffect, useRef, useState, type ReactNode } from "react"
import { AnimatePresence, motion } from "motion/react"
import {
  AnimatedHeadline,
  AnimatedNumber,
  ContributionTooltip,
  MagneticLink,
  MotionAtmosphere,
  PortraitMotion,
  ProjectFilters,
  ProjectMotionCard,
  SectionHUD,
  TechMarquee,
} from "./components/PortfolioMotion"
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Atom,
  Award,
  BookOpen,
  BriefcaseBusiness,
  Check,
  CheckCheck,
  Code2,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Globe,
  GraduationCap,
  House,
  Layers3,
  Mail,
  MapPin,
  Menu,
  Monitor,
  Phone,
  Server,
  Terminal,
  X,
} from "lucide-react"

const github = "https://github.com/abdisa38"
const resume = "/documents/Abdisa-Awel-Resume.pdf"
const email = "abdisaawel82@gmail.com"

function Github({ size = 24 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  )
}

function Logo({ footer = false }: { footer?: boolean }) {
  return (
    <a
      href="#home"
      className={`brand ${footer ? "brand-footer" : ""}`}
      aria-label="Abdisa Awel — home"
    >
      <svg
        className="brand-mark"
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M5 29 17 8h6l12 21h-7L20 15l-4 7h8l4 7H5Z"
          fill="currentColor"
        />
        <path d="m8 33 3-5h21l3 5H8Z" fill="currentColor" opacity=".45" />
      </svg>
      <span>
        abdisa<span className="brand-dot">.</span>
      </span>
    </a>
  )
}

function SectionLabel({
  number,
  children,
}: {
  number: string
  children: ReactNode
}) {
  return (
    <div className="section-label">
      <span>{number}</span>
      <span className="label-line" />
      {children}
    </div>
  )
}

function SectionHeading({
  eyebrow,
  number,
  title,
  description,
  children,
}: {
  eyebrow: string
  number: string
  title: string
  description?: string
  children?: ReactNode
}) {
  return (
    <div className="section-heading reveal">
      <div>
        <SectionLabel number={number}>{eyebrow}</SectionLabel>
        <h2>
          {title}
          <span className="accent">.</span>
        </h2>
        {description && <p>{description}</p>}
      </div>
      {children}
    </div>
  )
}

const projects = [
 
  {
    id: "nurobe-hotel",
    name: "Nurobe Hotel",
    type: "Web / Hospitality",
    category: "HOTEL & LUXURY HOSPITALITY",
    description:
      "A modern hotel and restaurant web platform in Bale Robe, Oromia, serving as the premier gateway to Bale Mountains National Park with online room reservations, luxury suite showcases, on-site dining booking, and corporate event hosting.",
    tags: ["React 19", "TypeScript", "Node.js", "Express", "Tailwind CSS", "MongoDB Atlas"],
    live: "https://www.nurobehotel.com/",
    image: "/images/nurobe.jpg",
    url: "nurobehotel.com",
  },

  {
    id: "meskott-culinary",
    name: "Meskott Culinary Experience",
    type: "Web / Hospitality",
    category: "FINE DINING & HOSPITALITY",
    description:
      "An upscale fine dining restaurant and immersive bar web platform in Arat Killo, Addis Ababa, featuring interactive 360° indoor/outdoor virtual tours, multi-zone table reservations, chef showcases, and corporate TIN invoicing support.",
    tags: ["React 19", "TypeScript", "Node.js", "Express", "MongoDB Atlas", "Mongoose"],
    live: "https://meskottculinary.com/",
    image: "/images/meskot.jpg",
    url: "meskottculinary.com",
  },
 
  // {
  //   id: "dukamo-coffee",
  //   name: "Dukamo Coffee",
  //   type: "Web / E-Commerce",
  //   category: "SPECIALTY COFFEE & E-COMMERCE",
  //   description:
  //     "A specialty Ethiopian coffee roastery, café chain, and e-commerce platform rooted in Sidama, showcasing flagship coffee shops (Hawassa, Mafi, Bherawi), online roasted bean ordering, food menus, and brand heritage storytelling.",
  //   tags: ["React", "JavaScript", "HTML5", "CSS3", "E-Commerce"],
  //   live: "https://www.dukamocoffee.com/",
  //   image: "/images/dukamo.jpg",
  //   url: "dukamocoffee.com",
  // },
 
  {
    id: "aman-ethiopia-tours",
    name: "Aman Ethiopia Tours",
    type: "Web / Tourism",
    category: "TOURISM & TRAVEL BOOKING",
    description:
      "An award-winning licensed tour operator and e-commerce travel booking platform based in Addis Ababa, offering customizable and fixed-date expeditions across Ethiopia and East Africa, transparent USD package pricing, online cart checkout, and 1,000+ verified TripAdvisor reviews.",
    tags: ["React 19", "TypeScript", "Node.js", "Express", "MongoDB Atlas", "Mongoose"],
    live: "https://amanethiopiatours.com/",
    image: "/images/amana.jpg",
    url: "amanethiopiatours.com",
  },
 
  // {
  //   id: "yama-tours-ethiopia",
  //   name: "Yama Ethiopia Tours",
  //   type: "Web / Tourism",
  //   category: "TOURISM & TRAVEL AGENCY",
  //   description:
  //     "A comprehensive tour operator and travel agency platform based in Addis Ababa (founded in 2009), offering custom itinerary builders, multi-day historical, cultural, festival, and trekking packages across Ethiopia, and live Google review integration.",
  //   tags: ["Next js", "TypeScript", "Node.js", "Express", "MongoDB Atlas", "Mongoose"],
  //   live: "https://yamatoursethiopia.com/",
  //   image: "/images/yama.jpg",
  //   url: "yamatoursethiopia.com",
  // },

  {
    id: "kiray",
    name: "AddisKiray",
    type: "Full-stack",
    category: "AI-POWERED REAL ESTATE",
    description:
      "A better way to find a place to call home. Natural language AI conversational property matching using Google Gemini 2.0 and real-time chat.",
    tags: ["React", "TypeScript", "Node.js", "Express", "MongoDB", "Gemini 2.0 AI"],
    live: "https://www.addiskiray.tech/",
    repo: "KirayAddis",
    image: "/images/addis-kiray.jpg",
    url: "addiskiray.tech",
  },

  {
    id: "ctc",
    name: "CTC Learning Platform",
    type: "Full-stack",
    category: "EDUCATION & DEVELOPER COMMUNITY",
    description:
      "A space to learn, build, and grow. Hands-on coding courses, progress tracking, and an engaged student developer community.",
    tags: ["React", "TypeScript", "Node.js", "Express", "MongoDB", "Material UI"],
    live: "https://www.ctc2026.codes/",
    repo: "CTC-Club1",
    image: "/images/ctc-learning-platform.jpg",
    url: "ctc2026.codes",
  },


  {
    id: "mwu",
    name: "MWU Digital Clearance",
    type: "Full-stack",
    category: "ENTERPRISE UNIVERSITY PLATFORM",
    description:
      "From six desks to one seamless flow. Digital multi-desk clearance pipeline with cryptographic SHA-256 and QR-verified certificates.",
    tags: ["Next.js", "TypeScript", "Node.js", "Express", "MongoDB Atlas", "Tailwind CSS"],
    live: "https://www.mwuclearance.tech/",
    repo: "mwuu-cms-web-based",
    image: "/images/mwu-cms.jpg",
    url: "mwuclearance.tech",
  },
 // {
  //   id: "addis-hiwot-hospital",
  //   name: "Addis Hiwot General Hospital",
  //   type: "Web / Healthcare",
  //   category: "HEALTHCARE & HOSPITAL SERVICES",
  //   description:
  //     "A comprehensive healthcare and hospital portal highlighting 25+ years of medical care, 70+ specialist doctors across ICU/NICU, diagnostic labs, and gynecology, an interactive doctor availability calendar, online appointment scheduling, and pharmacy request workflows.",
  //   tags: ["React 19", "TypeScript", "Node.js", "Express", "MongoDB Atlas", "Mongoose"],
  //   live: "https://www.addishiwotgeneralhospital.com/",
  //   image: "/images/addis.jpg",
  //   url: "addishiwotgeneralhospital.com",
  // },
  // {
  //   id: "gift-real-estate",
  //   name: "GIFT Real Estate",
  //   type: "Web / Real Estate",
  //   category: "REAL ESTATE & PROPERTY LISTINGS",
  //   description:
  //     "A real estate developer and property marketplace platform in Addis Ababa (established 2005), featuring searchable residential and mixed-use apartment listings across CMC, La Gare, 22 Mazoriya, and Ayat, property specifications, user accounts, and bilingual updates.",
  //   tags: ["WordPress", "PHP", "HTML5", "CSS3", "JavaScript", "Property Listing Engine"],
  //   live: "https://giftrealestate.com.et/",
  //   image: "/images/gift-real-estate.jpg",
  //   url: "giftrealestate.com.et",
  // },
  // {
  //   id: "dablo-law-firm",
  //   name: "DABLO Law Firm",
  //   type: "Web / Corporate Legal",
  //   category: "CORPORATE & COMMERCIAL LAW",
  //   description:
  //     "A full-service Ethiopian corporate law firm portal affiliated with the Lex Africa alliance, showcasing 17 specialized legal practice areas, regulatory insights, downloadable PDF legal guides on M&A, ESG, and investment directives, and executive profiles.",
  //   tags: ["React 19", "TypeScript", "Node.js", "Express", "MongoDB Atlas", "Mongoose"],
  //   live: "https://dablolawfirm.com/",
  //   image: "/images/dablo.jpg",
  //   url: "dablolawfirm.com",
  // },

  // {
  //   id: "salayish-ecolodge",
  //   name: "Salayish Lodge and Park",
  //   type: "Web / Hospitality",
  //   category: "ECO-LODGE & HOSPITALITY",
  //   description:
  //     "A lakeside eco-lodge and nature retreat on the shores of Lake Babogaya in Bishoftu, Ethiopia, highlighting sustainable bamboo dining, handcrafted traditional Areke distillation, tranquil accommodations, and guest testimonials.",
  //   tags: ["React", "TypeScript", "Node.js", "Express", "MongoDB", "Material UI"],
  //   live: "https://www.salayishecolodge.com/",
  //   image: "/images/salayishh.png",
  //   url: "salayishecolodge.com",
  // },
  // {
  //   id: "negash-resort",
  //   name: "Negash Resort",
  //   type: "Web / Hospitality",
  //   category: "RESORT & WELLNESS HOSPITALITY",
  //   description:
  //     "A heritage wellness resort in Woliso, Ethiopia (established 1940), showcasing mineral-rich natural hot spring indoor/outdoor pools, spa services, Ethiopian cultural-themed rooms with ETB pricing, and online room reservations.",
  //   tags: ["React", "TypeScript", "Node.js", "Express", "MongoDB", "Material UI"],
  //   live: "https://negashresort.com/",
  //   image: "/images/negashh.png",
  //   url: "negashresort.com",
  // },
  // {
  //   id: "bale-mountains-trekking",
  //   name: "Bale Mountains Trekking Tours Ethiopia",
  //   type: "Web / Tourism",
  //   category: "ADVENTURE TOURISM & TREKKING",
  //   description:
  //     "An adventure tour and trekking operator platform based in Dinsho, Ethiopia, offering guided wildlife expeditions, multi-day hikes in Bale Mountains National Park, cultural excursions, and TripAdvisor/Google-backed traveler reviews.",
  //   tags: ["Next.js", "TypeScript", "Node.js", "Express", "MongoDB", "Material UI"],
  //   live: "https://balemountainstrekking.com/",
  //   image: "/images/balee.png",
  //   url: "balemountainstrekking.com",

  // },
  // {
  //   id: "ilillii",
  //   name: "Ilillii Bar & Restaurant",
  //   type: "Full-stack",
  //   category: "HOSPITALITY & DINING MANAGEMENT",
  //   description:
  //     "Full-stack restaurant operations platform in Bale Robe with multilingual menu (Afaan Oromo, Amharic), real-time order tracking, kitchen queue, and staff RBAC.",
  //   tags: ["React 19", "TypeScript", "Node.js", "Express", "MongoDB Atlas", "Mongoose"],
  //   live: "https://ilillii-restauarant.pro.et/",
  //   repo: "Ilillii-bar-and-restaurant",
  //   image: "/images/ililli-restaurant.jpg",
  //   url: "ilillii.pro.et",
  // },
  //  {
  //   id: "doho-lodge",
  //   name: "Doho Lodge and Hot Springs",
  //   type: "Web / Hospitality",
  //   category: "HOSPITALITY & ECO-TOURISM",
  //   description:
  //     "An eco-lodge and natural hot springs resort website at the northern edge of Awash National Park, Ethiopia, showcasing room bookings, wellness retreats, wildlife safaris, and local excursions.",
  //   tags: ["Next.js", "TypeScript", "Node.js", "Express", "MongoDB", "Material UI"],
  //   live: "https://doholodge.com/",
  //   image: "/images/dohoo.png",
  //   url: "doholodge.com",
  // },

  // {
  //   id: "hotel",
  //   name: "Asella Ras Hotel & Resort",
  //   type: "Frontend",
  //   category: "HOSPITALITY EXPERIENCE",
  //   description:
  //     "Luxury hotel web application featuring interactive room discovery, smooth reservation booking flows, and curated regional travel showcase.",
  //   tags: ["Next.js", "Tailwind CSS", "Framer Motion", "Swiper.js"],
  //   live: "https://rashotel.pro.et",
  //   repo: "Ras-hotel",
  //   image: "/images/ras-hotel.jpg",
  //   url: "rashotel.pro.et",
  // },
  // {
  //   id: "odaroba",
  //   name: "Oda Roba General Hospital",
  //   type: "Full-stack",
  //   category: "HEALTHCARE MANAGEMENT SYSTEM",
  //   description:
  //     "Hospital EHR and clinical operations platform featuring appointment bookings, patient queues, doctor triage workspaces, laboratory orders, and pharmacy dispensing.",
  //   tags: ["React 19", "TypeScript", "Node.js", "Express", "Tailwind CSS"],
  //   live: "https://odarobahospital.pro.et/",
  //   repo: "Oda-Roba-general-Hospital-ms",
  //   image: "/images/oda-roba-hospital.jpg",
  //   url: "odaroba.pro.et",
  // },


]

type BrowserFrameProps = {
  url: string
  children: ReactNode
}

function BrowserFrame({ url, children }: BrowserFrameProps) {
  return (
    <div className="browser-frame">
      <div className="browser-bar">
        <div className="browser-dots">
          <i />
          <i />
          <i />
        </div>
        <span>{url}</span>
        <ExternalLink size={10} />
      </div>
      {children}
    </div>
  )
}

type ProjectItem = (typeof projects)[number]

function ProjectPreview({ project }: { project: ProjectItem }) {
  return (
    <div
      className={`project-preview ${project.id}-preview`}
      aria-label={`${project.name} live application screenshot preview`}
    >
      <div className="preview-ambient-glow" />
      <BrowserFrame url={project.url}>
        <div className="screenshot-frame">
          <img
            src={project.image}
            alt={`${project.name} live application interface screenshot`}
            loading="lazy"
            className="project-screenshot-img"
          />
          <div className="screenshot-overlay" />
        </div>
      </BrowserFrame>
      <span className="preview-caption">LIVE APPLICATION PREVIEW</span>
    </div>
  )
}

const stackGroups = [
  {
    title: "Frontend",
    note: "Interfaces that feel right.",
    icon: Monitor,
    tech: [
      { name: "React", slug: "react", color: "61DAFB" },
      { name: "Next.js", slug: "nextdotjs", color: "FFFFFF" },
      { name: "TypeScript", slug: "typescript", color: "3178C6" },
      { name: "Tailwind CSS", slug: "tailwindcss", color: "38BDF8" },
      { name: "Redux", slug: "redux", color: "A78BFA" },
      { name: "JavaScript", slug: "javascript", color: "F7DF1E" },
    ],
  },
  {
    title: "Backend & data",
    note: "Built to work. Built to scale.",
    icon: Server,
    tech: [
      { name: "Node.js", slug: "nodedotjs", color: "70B456" },
      { name: "Express", slug: "express", color: "FFFFFF" },
      { name: "MongoDB", slug: "mongodb", color: "47A248" },
      { name: "MySQL", slug: "mysql", color: "5EACD3" },
      { name: "Prisma", slug: "prisma", color: "C4D7E0" },
      { name: "Python", slug: "python", color: "FFD343" },
    ],
  },
  {
    title: "Tools & workflow",
    note: "From first commit to deploy.",
    icon: Terminal,
    tech: [
      { name: "Git", slug: "git", color: "F05032" },
      { name: "GitHub", slug: "github", color: "FFFFFF" },
      { name: "Docker", slug: "docker", color: "2496ED" },
      { name: "Vercel", slug: "vercel", color: "FFFFFF" },
      { name: "JWT", slug: "jsonwebtokens", color: "EC4899" },
      { name: "CI/CD", slug: "githubactions", color: "9BB5E0" },
    ],
  },
]

const certificates = [
  {
    title: "Full-Stack Web Development",
    issuer: "Evangadi INC",
    subtitle: "MERN Stack Program",
    year: "2025",
    image: "/images/certificate-evangadi.jpeg",
  },
  {
    title: "Software Engineering Internship",
    issuer: "Kuraz Technologies",
    subtitle: "Summer Internship",
    year: "2025",
    image: "/images/certificate-kuraz.jpg",
  },
  {
    title: "Future Startup Founders",
    issuer: "Ministry of Innovation & Technology",
    subtitle: "In partnership with Madda Walabu University",
    year: "2026",
    image: "/images/certificate-startup.jpg",
  },
  {
    title: "Entrepreneurship Training",
    issuer: "Madda Walabu University",
    subtitle: "Training & Workshop",
    year: "2026",
    image: "/images/certificate-entrepreneurship.jpg",
  },
]

type Contribution = {
  date: string
  count: number
  level: number
}
type Activity = {
  contributions: Contribution[]
  total: Record<string, number>
}

function GithubActivity() {
  const [data, setData] = useState<Activity | null>(null)
  const [status, setStatus] = useState("Loading activity")
  const [hoveredCell, setHoveredCell] = useState<{
    count: number
    date: string
    x: number
    y: number
  } | null>(null)
  useEffect(() => {
    const controller = new AbortController()
    let mounted = true
    let hasSnapshot = false
    async function load() {
      try {
        const cached = await fetch("/github-contributions.json", {
          signal: controller.signal,
        })
        if (cached.ok) {
          const snapshot = await cached.json()
          if (mounted) {
            setData(snapshot)
            hasSnapshot = true
            setStatus("Saved GitHub snapshot")
          }
        }
      } catch {
        /* The live request can still succeed without the snapshot. */
      }
      try {
        const response = await fetch(
          "https://github-contributions-api.jogruber.de/v4/abdisa38?y=last",
          { signal: controller.signal },
        )
        if (!response.ok) throw new Error("Activity unavailable")
        const activity = await response.json()
        if (!Array.isArray(activity.contributions) || !activity.total)
          throw new Error("Invalid activity")
        if (mounted) {
          setData(activity)
          setStatus("Live from GitHub")
        }
      } catch {
        if (mounted)
          setStatus(
            hasSnapshot ? "Saved GitHub snapshot" : "Activity unavailable",
          )
      }
    }
    void load()
    return () => {
      mounted = false
      controller.abort()
    }
  }, [])
  const days = data?.contributions.slice(-364) ?? []
  const total = days.reduce((sum, day) => sum + day.count, 0)
  const leadingDays = days[0]
    ? new Date(`${days[0].date}T12:00:00`).getDay()
    : 0
  const calendar: (Contribution | null)[] = [
    ...Array<null>(leadingDays).fill(null),
    ...days,
  ]
  const weeks = Array.from({ length: 53 }, (_, i) =>
    calendar.slice(i * 7, i * 7 + 7),
  )
  return (
    <div className="github-panel reveal">
      <div className="github-panel-top">
        <div className="github-identity">
          <span className="github-icon">
            <Github size={23} />
          </span>
          <div>
            <b>
              abdisa38 <ArrowUpRight size={13} />
            </b>
            <span>Small commits. Steady progress.</span>
          </div>
        </div>
        <a className="text-link" href={github} target="_blank" rel="noopener noreferrer">
          View GitHub <ArrowUpRight size={15} />
        </a>
      </div>
      <div className="contribution-head">
        <p>
          {data ? (
            <>
              <b>{total.toLocaleString()}</b> contributions in the last 52 weeks
            </>
          ) : status === "Activity unavailable" ? (
            "Activity is unavailable. View it on GitHub."
          ) : (
            "Loading contribution activity…"
          )}
        </p>
        <span>
          <i className="status-dot" /> {status}
        </span>
      </div>
      <div
        className="contribution-scroll"
        tabIndex={0}
        role="region"
        aria-label="GitHub contribution chart, scroll horizontally on small screens"
      >
        <div className="contribution-chart">
          <div className="day-labels">
            <span>Mon</span>
            <span>Wed</span>
            <span>Fri</span>
          </div>
          <div className="contribution-body">
            <div className="month-labels">
              {weeks.map((week, i) => {
                const day = week.find(Boolean)
                const prev = weeks[i - 1]?.find(Boolean)
                const show =
                  day &&
                  (!prev || day.date.slice(0, 7) !== prev.date.slice(0, 7))
                return (
                  <span key={i}>
                    {show
                      ? new Date(`${day.date}T12:00:00`).toLocaleDateString(
                        "en-US",
                        { month: "short" },
                      )
                      : ""}
                  </span>
                )
              })}
            </div>
            <div className="contribution-grid">
              {data
                ? weeks.map((week, i) => (
                  <div className="contribution-week" key={i}>
                    {week.map((day, index) =>
                      day ? (
                        <span
                          key={day.date}
                          className={`contribution-cell level-${Math.min(4, Math.max(0, day.level))}`}
                          onPointerEnter={(e) => {
                            const rect = e.currentTarget.getBoundingClientRect()
                            setHoveredCell({
                              count: day.count,
                              date: day.date,
                              x: rect.left + rect.width / 2,
                              y: rect.top,
                            })
                          }}
                          onPointerLeave={() => setHoveredCell(null)}
                        />
                      ) : (
                        <span
                          className="contribution-cell empty-cell"
                          key={`empty-${index}`}
                        />
                      ),
                    )}
                  </div>
                ))
                : Array.from({ length: 53 }, (_, i) => (
                  <div className="contribution-week" key={i}>
                    {Array.from({ length: 7 }, (_, j) => (
                      <span
                        className="contribution-cell loading-cell"
                        key={j}
                      />
                    ))}
                  </div>
                ))}
            </div>
            <ContributionTooltip cellData={hoveredCell} />
          </div>
        </div>
      </div>
      <div className="contribution-bottom">
        <span>
          {data
            ? `${days[0]?.date} — ${days[days.length - 1]?.date}`
            : "Public contribution activity"}
        </span>
        <div>
          Less <span className="contribution-cell level-0" />
          <span className="contribution-cell level-1" />
          <span className="contribution-cell level-2" />
          <span className="contribution-cell level-3" />
          <span className="contribution-cell level-4" /> More
        </div>
      </div>
    </div>
  )
}

function Modal({
  title,
  children,
  onClose,
}: {
  title: string
  children: ReactNode
  onClose: () => void
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current
    dialog?.showModal()
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = previous
    }
  }, [])
  return (
    <dialog
      ref={ref}
      className="document-modal"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      aria-label={title}
    >
      <div className="modal-header">
        <h3>{title}</h3>
        <button
          className="icon-button"
          onClick={onClose}
          aria-label="Close preview"
        >
          <X size={20} />
        </button>
      </div>
      {children}
    </dialog>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState("home")
  const [filter, setFilter] = useState("All projects")
  const [certificate, setCertificate] =
    useState<typeof certificates[number] | null>(null)
  const [resumeOpen, setResumeOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const [copyError, setCopyError] = useState(false)
  const copyTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(() => {
    const revealObserver = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible")
            revealObserver.unobserve(entry.target)
          }
        }),
      { threshold: 0.08 },
    )
    document
      .querySelectorAll(".reveal")
      .forEach((element) => revealObserver.observe(element))
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: "-20% 0px -55% 0px" },
    )
    document
      .querySelectorAll("main > section[id]")
      .forEach((element) => sectionObserver.observe(element))
    return () => {
      revealObserver.disconnect()
      sectionObserver.disconnect()
      clearTimeout(copyTimer.current)
    }
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false)
    }
    document.addEventListener("keydown", closeOnEscape)
    return () => document.removeEventListener("keydown", closeOnEscape)
  }, [menuOpen])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setCopyError(false)
      clearTimeout(copyTimer.current)
      copyTimer.current = setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopyError(true)
    }
  }

  const navigation = [
    { id: "home", label: "Home" },
    { id: "work", label: "Work" },
    { id: "about", label: "About" },
    { id: "stack", label: "Stack" },
    { id: "certificates", label: "Certificates" },
  ]
  return (
    <>
      <MotionAtmosphere />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="container header-inner">
          <Logo />
          <nav
            className={`desktop-nav ${menuOpen ? "menu-open" : ""}`}
            id="main-navigation"
            aria-label="Main navigation"
          >
            {navigation.map((item) => {
              const isActive = active === item.id
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`nav-link ${isActive ? "active" : ""}`}
                  aria-current={isActive ? "location" : undefined}
                  onClick={(e) => {
                    e.preventDefault()
                    setMenuOpen(false)
                    setActive(item.id)
                    const target = document.getElementById(item.id)
                    if (target) {
                      target.scrollIntoView({ behavior: "smooth" })
                    }
                  }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navActivePill"
                      className="nav-active-capsule"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="nav-link-text">{item.label}</span>
                </a>
              )
            })}
            <a
              className="mobile-contact"
              href="#contact"
              onClick={() => setMenuOpen(false)}
            >
              Let’s talk <ArrowUpRight size={15} />
            </a>
          </nav>
          <MagneticLink
            href="#contact"
            className="button button-outline header-contact"
          >
            Let’s talk <ArrowUpRight size={15} />
          </MagneticLink>
          <button
            className="icon-button menu-toggle"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </header>

      <main id="main">
        <SectionHUD active={active} />
        <section className="hero container" id="home">
          <div className="hero-main">
            <div className="hero-copy">
              <div className="availability">
                <span className="status-dot" /> AVAILABLE FOR OPPORTUNITIES{" "}
                <span className="availability-line" />
              </div>
              <p className="hero-intro">
                Hi, I'm Abdisa Awel <span className="intro-line" />
              </p>
              <AnimatedHeadline />
              <p className="hero-description">
                Full-stack developer with 3+ years of experience.
                <br className="desktop-break" /> I turn complex ideas into
                simple, reliable web apps.
              </p>
              <div className="hero-actions">
                <MagneticLink href="#work" className="button button-primary">
                  Explore my work <ArrowUpRight size={17} />
                </MagneticLink>
                <MagneticLink
                  href={resume}
                  className="button button-outline"
                  download="Abdisa-Awel-Resume.pdf"
                >
                  <Download size={16} /> Download resume
                </MagneticLink>
              </div>
              <div className="hero-proof">
                <div>
                  <b>
                    <AnimatedNumber value={3} />
                    <span>+</span>
                  </b>
                  <span>Years of experience</span>
                </div>
                <div>
                  <b>
                    <AnimatedNumber value={92} />
                    <span>+</span>
                  </b>
                  <span>Public repositories</span>
                </div>
                <div>
                  <b>
                    <AnimatedNumber value={3} />k<span>+</span>
                  </b>
                  <span>GitHub commits</span>
                </div>
              </div>
            </div>
            <PortraitMotion>
              <div className="portrait-coordinate coordinate-top">
                01 / THE DEVELOPER
              </div>
              <div className="portrait-grid" />
              <div className="portrait-frame">
                <img
                  src="/images/abdisa-awel.jpg"
                  alt="Abdisa Awel, full-stack developer"
                  fetchPriority="high"
                />
                <div className="portrait-shade" />
                <div className="portrait-name">
                  <span>ABDISA AWEL</span>
                </div>
                <span className="portrait-corner top-left" />
                <span className="portrait-corner bottom-right" />
              </div>
              <div className="floating-code" aria-hidden="true">
                <Code2 strokeWidth={1.4} size={33} />
              </div>
              <div className="portrait-role">
                <span className="role-icon">
                  <Layers3 size={19} />
                </span>
                <div>
                  <b>Full-stack developer</b>
                  <span>From idea to production.</span>
                </div>
                <ArrowUpRight size={17} />
              </div>
              <div className="portrait-coordinate coordinate-bottom">
                <MapPin size={12} /> BASED IN ADDIS ABABA, ETHIOPIA
              </div>
              <span className="portrait-plus plus-one" aria-hidden="true">
                +
              </span>
              <span className="portrait-plus plus-two" aria-hidden="true">
                +
              </span>
            </PortraitMotion>
          </div>
          <div className="hero-bottom">
            <div>
              <span className="small-dot" /> GOOD AT THE DETAILS. FOCUSED ON THE
              BIG PICTURE.
            </div>
            <a href="#work">
              SCROLL TO EXPLORE <ArrowDown size={13} />
            </a>
          </div>
        </section>

        <TechMarquee />

        <section className="section container" id="work">
          <SectionHeading
            number="01"
            eyebrow="SELECTED WORK"
            title="Built to make a difference"
            description="Real problems. Thoughtful solutions. From frontend to backend."
          >
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              All repositories <ArrowUpRight size={16} />
            </a>
          </SectionHeading>
          <ProjectFilters activeFilter={filter} onSelect={setFilter} />
          <div className="project-grid">
            <AnimatePresence initial={false}>
              {projects
                .filter(
                  (project) =>
                    filter === "All projects" || project.type === filter,
                )
                .map((project, index) => (
                  <ProjectMotionCard index={index} key={project.id}>
                    <a
                      href={project.live}
                      className="project-preview-link"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${project.name} live website`}
                    >
                      <ProjectPreview project={project} />
                      <span className="project-visit">
                        <ArrowUpRight size={21} />
                      </span>
                    </a>
                    <div className="project-details">
                      <span className="project-category">
                        {project.category}
                      </span>
                      <div className="project-title">
                        <h3>{project.name}</h3>
                        <span className="project-number">
                          0{projects.indexOf(project) + 1}
                        </span>
                      </div>
                      <p>{project.description}</p>
                      <div className="project-tags">
                        {project.tags.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                      <div className="project-links">
                        <a href={project.live} target="_blank" rel="noopener noreferrer">
                          <Globe size={14} /> Live website{" "}
                          <ArrowUpRight size={13} />
                        </a>
                        {/* <a
                          href={`${github}/${project.repo}`}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <Github size={14} /> Source code{" "}
                          <ArrowUpRight size={13} />
                        </a> */}
                      </div>
                    </div>
                  </ProjectMotionCard>
                ))}
            </AnimatePresence>
          </div>
          <div className="work-note">
            <span className="small-dot" />
            <p>Every project is a chance to build something better.</p>
            <span>
              ALWAYS BUILDING <Code2 size={14} />
            </span>
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="container section about-grid">
            <div className="about-portrait reveal">
              <div className="about-image">
                <img
                  src="/images/abdisa-awel.jpg"
                  alt="Abdisa Awel"
                  loading="lazy"
                />
                <span className="photo-label">
                  <span className="status-dot" /> THE PERSON BEHIND THE CODE
                </span>
              </div>
              <div className="about-photo-bottom">
                <span>Abdisa Awel Tahir</span>
                <span>
                  Addis Ababa, ET <ArrowUpRight size={14} />
                </span>
              </div>
            </div>
            <div className="about-copy reveal">
              <SectionLabel number="02">A LITTLE ABOUT ME</SectionLabel>
              <h2>
                A developer.
                <br />A problem solver<span className="accent">.</span>
              </h2>
              <p>
                I’m Abdisa, a full-stack developer based in Ethiopia. I build
                web apps that are easy to use, reliable, and ready for the real
                world.
              </p>
              <p>
                My work spans AI-powered marketplaces, university systems, and
                learning platforms. I care about clean code and the people who
                use it.
              </p>
              <p>
                Beyond building, I lead and mentor developers at the Coding &
                Technology Club. Good work gets better when we share what we
                know.
              </p>
              <div className="about-principles">
                <span>
                  <Check size={14} /> Clean, maintainable code
                </span>
                <span>
                  <Check size={14} /> User-first thinking
                </span>
                <span>
                  <Check size={14} /> End-to-end ownership
                </span>
                <span>
                  <Check size={14} /> Always learning
                </span>
              </div>
              <a className="text-link" href="#contact">
                Let’s build something good <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </section>

        <section className="section container" id="stack">
          <SectionHeading
            number="03"
            eyebrow="MY TECH STACK"
            title="The right tools. Solid results"
            description="A focused toolkit for building across the stack."
          />
          <div className="stack-grid">
            {stackGroups.map((group) => (
              <div
                className="stack-card reveal"
                key={group.title}
                onPointerMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect()
                  e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`)
                  e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`)
                }}
                onPointerLeave={(e) => {
                  e.currentTarget.style.removeProperty("--mouse-x")
                  e.currentTarget.style.removeProperty("--mouse-y")
                }}
              >
                <div className="stack-card-head">
                  <span className="stack-category-icon">
                    <group.icon size={21} strokeWidth={1.5} />
                  </span>
                  <div>
                    <h3>{group.title}</h3>
                    <p>{group.note}</p>
                  </div>
                </div>
                <div className="stack-technologies">
                  {group.tech.map((tech) => (
                    <div className="tech-item" key={tech.name}>
                      <img
                        src={`/images/tech/${tech.slug}.svg`}
                        alt=""
                        loading="lazy"
                      />
                      <span>{tech.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="stack-extra reveal">
            <span>AND THE THINKING BEHIND THEM</span>
            <div>
              <span>REST APIs</span>
              <span>Authentication & RBAC</span>
              <span>Responsive design</span>
              <span>AI & RAG</span>
              <span>CI/CD</span>
            </div>
          </div>
        </section>

        <section
          className="section container experience-section"
          id="experience"
        >
          <SectionHeading
            number="04"
            eyebrow="EXPERIENCE & EDUCATION"
            title="Learning. Building. Growing"
            description="Hands-on experience, with a strong foundation."
          >
            <button
              className="button button-outline"
              onClick={() => setResumeOpen(true)}
            >
              <FileText size={15} /> View full resume <ArrowUpRight size={14} />
            </button>
          </SectionHeading>
          <div className="experience-layout reveal">
            <div className="experience-note">
              <span className="experience-symbol">
                <BriefcaseBusiness size={28} strokeWidth={1.25} />
              </span>
              <h3>
                Real teams.
                <br />
                Real responsibility.
              </h3>
              <p>
                Building useful products, sharing knowledge, and getting better
                every day.
              </p>
              <a
                href={resume}
                className="text-link"
                download="Abdisa-Awel-Resume.pdf"
              >
                Download resume <Download size={14} />
              </a>
            </div>
            <div className="timeline">
              <article
                onPointerMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect()
                  e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`)
                  e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`)
                }}
                onPointerLeave={(e) => {
                  e.currentTarget.style.removeProperty("--mouse-x")
                  e.currentTarget.style.removeProperty("--mouse-y")
                }}
              >
                <div className="timeline-icon">
                  <Code2 size={17} />
                </div>
                <div className="timeline-content">
                  <div className="timeline-top">
                    <span>EXPERIENCE</span>
                    <span className="timeline-date">
                      <i className="status-dot" /> Ongoing
                    </span>
                  </div>
                  <h3>Software Development Leader</h3>
                  <h4>Coding & Technology Club</h4>
                  <p>
                    Leading student developers, mentoring on the MERN stack, and
                    building campus-wide digital tools.
                  </p>
                </div>
              </article>
              <article
                onPointerMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect()
                  e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`)
                  e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`)
                }}
                onPointerLeave={(e) => {
                  e.currentTarget.style.removeProperty("--mouse-x")
                  e.currentTarget.style.removeProperty("--mouse-y")
                }}
              >
                <div className="timeline-icon">
                  <BriefcaseBusiness size={17} />
                </div>
                <div className="timeline-content">
                  <div className="timeline-top">
                    <span>EXPERIENCE</span>
                    <span className="timeline-date">
                      Summer 2025 · 3 months
                    </span>
                  </div>
                  <h3>Software Engineering Intern</h3>
                  <h4>Kuraz Technologies</h4>
                  <p>
                    Built EdTech tools, including voice-guided Amharic learning,
                    and worked across the full development cycle.
                  </p>
                </div>
              </article>
              <article
                onPointerMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect()
                  e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`)
                  e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`)
                }}
                onPointerLeave={(e) => {
                  e.currentTarget.style.removeProperty("--mouse-x")
                  e.currentTarget.style.removeProperty("--mouse-y")
                }}
              >
                <div className="timeline-icon">
                  <GraduationCap size={18} />
                </div>
                <div className="timeline-content">
                  <div className="timeline-top">
                    <span>EDUCATION</span>
                    <span className="timeline-date">2022 — Expected 2026</span>
                  </div>
                  <h3>Bachelor of Computer Science</h3>
                  <h4>Madda Walabu University</h4>
                  <p>
                    A foundation in software engineering, algorithms, databases,
                    and computer systems.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="certificates-section" id="certificates">
          <div className="section container">
            <SectionHeading
              number="05"
              eyebrow="CERTIFICATES"
              title="Backed by learning"
              description="Four milestones. A commitment to keep improving."
            >
              <span className="certificate-count">
                <Award size={16} /> 04 CERTIFICATES
              </span>
            </SectionHeading>
            <div className="certificate-grid">
              {certificates.map((cert) => (
                <button
                  className="certificate-card reveal"
                  key={cert.title}
                  onClick={() => setCertificate(cert)}
                  aria-label={`View ${cert.title} certificate`}
                  onPointerMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect()
                    e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`)
                    e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`)
                  }}
                  onPointerLeave={(e) => {
                    e.currentTarget.style.removeProperty("--mouse-x")
                    e.currentTarget.style.removeProperty("--mouse-y")
                  }}
                >
                  <div className="certificate-image">
                    <img
                      src={cert.image}
                      alt={`${cert.title} certificate awarded to Abdisa Awel`}
                      loading="lazy"
                    />
                    <span className="certificate-expand">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                  <div className="certificate-info">
                    <div>
                      <span className="certificate-issuer">{cert.issuer}</span>
                      <span className="certificate-year">{cert.year}</span>
                    </div>
                    <h3>{cert.title}</h3>
                    <p>{cert.subtitle}</p>
                    <span className="certificate-view">
                      View certificate <ArrowUpRight size={13} />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="section container" id="github">
          <SectionHeading
            number="06"
            eyebrow="CONSISTENCY, IN COMMITS"
            title="Showing up. Shipping often"
            description="A little progress, every day. Here’s what that looks like."
          >
            <span className="github-handle">
              <Github size={16} /> @abdisa38
            </span>
          </SectionHeading>
          <GithubActivity />
          <div className="github-bottom-stats reveal">
            <div>
              <Code2 size={19} />
              <b>92+</b>
              <span>Public repositories</span>
            </div>
            <div>
              <Github size={19} />
              <b>3,000+</b>
              <span>Lifetime commits</span>
            </div>
            <div>
              <BookOpen size={19} />
              <b>Always</b>
              <span>Learning something new</span>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="container section">
            <div className="contact-top reveal">
              <div>
                <SectionLabel number="07">LET’S CONNECT</SectionLabel>
                <h2>
                  Good things start
                  <br />
                  with a <span>conversation.</span>
                </h2>
                <p>
                  Have a role, a project, or an idea in mind?
                  <br />
                  I’d love to hear about it.
                </p>
              </div>
              <a
                href={`mailto:${email}`}
                className="contact-arrow"
                aria-label="Email Abdisa Awel"
              >
                <ArrowUpRight strokeWidth={1} />
              </a>
            </div>
            <div className="contact-bottom reveal">
              <div className="contact-email">
                <span>SAY HELLO</span>
                <div>
                  <a href={`mailto:${email}`}>{email}</a>
                  <button
                    className="icon-button copy-button"
                    onClick={copyEmail}
                    aria-label={copied ? "Email copied" : "Copy email address"}
                  >
                    {copied ? <Check size={17} /> : <Copy size={17} />}
                  </button>
                </div>
                <span className="copy-feedback" role="status">
                  {copied
                    ? "Email copied to clipboard."
                    : copyError
                      ? "Please select and copy the email address."
                      : "Open for full-time roles & meaningful projects."}
                </span>
              </div>
              <div className="contact-options">
                <a href="tel:+251938890645">
                  <Phone size={16} />
                  <span>+251 938 890 645</span>
                  <ArrowUpRight size={15} />
                </a>
                <a href={github} target="_blank" rel="noopener noreferrer">
                  <Github size={16} />
                  <span>GitHub / abdisa38</span>
                  <ArrowUpRight size={15} />
                </a>
                <span>
                  <MapPin size={16} /> Addis Ababa, Ethiopia
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer container">
        <Logo footer />
        <p>© {new Date().getFullYear()} Abdisa Awel. Built with care.</p>
        <a href="#home">
          BACK TO TOP <ArrowUp size={14} />
        </a>
      </footer>

      {certificate && (
        <Modal title={certificate.title} onClose={() => setCertificate(null)}>
          <div className="certificate-modal-body">
            <img
              src={certificate.image}
              alt={`${certificate.title} certificate for Abdisa Awel`}
            />
          </div>
          <div className="modal-footer">
            <span>
              {certificate.issuer} · {certificate.year}
            </span>
            <a
              href={certificate.image}
              download
              className="button button-primary"
            >
              <Download size={15} /> Download certificate
            </a>
          </div>
        </Modal>
      )}
      {resumeOpen && (
        <Modal
          title="Abdisa Awel — Resume"
          onClose={() => setResumeOpen(false)}
        >
          <iframe
            className="resume-frame"
            src={resume}
            title="Abdisa Awel professional resume"
          />
          <div className="modal-footer">
            <a
              href={resume}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              Open PDF <ExternalLink size={14} />
            </a>
            <a
              href={resume}
              download="Abdisa-Awel-Resume.pdf"
              className="button button-primary"
            >
              <Download size={15} /> Download resume
            </a>
          </div>
        </Modal>
      )}
    </>
  )
}
