import {
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from "react"
import {
  animate,
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react"
import { ArrowUpRight, Compass, Pause, Play, Sparkles } from "lucide-react"

const smoothSpring = { stiffness: 150, damping: 22, mass: 0.8 }
const snappySpring = { stiffness: 320, damping: 26, mass: 0.6 }
const revealEase = [0.22, 1, 0.36, 1] as const

// Force active animations so user gets full dynamic motion regardless of OS setting
const reduced = false

/**
 * Interactive Particle Canvas:
 * Renders lightweight ambient luminous particles that drift softly,
 * connect with subtle lines when close, and gently react to cursor movement.
 */
function AmbientParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationFrameId: number
    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)

    const handleResize = () => {
      if (!canvas) return
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }

    window.addEventListener("resize", handleResize, { passive: true })

    const mouse = { x: -1000, y: -1000, active: false }
    const onPointerMove = (e: globalThis.PointerEvent) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
      mouse.active = true
    }
    const onPointerLeave = () => {
      mouse.active = false
    }

    window.addEventListener("pointermove", onPointerMove, { passive: true })
    document.addEventListener("pointerleave", onPointerLeave)

    const particleCount = Math.min(50, Math.floor((width * height) / 25000))
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      size: Math.random() * 2 + 0.8,
      alpha: Math.random() * 0.4 + 0.2,
      color: Math.random() > 0.35 ? "194, 242, 119" : "255, 255, 255",
    }))

    const render = () => {
      ctx.clearRect(0, 0, width, height)

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        p.x += p.vx
        p.y += p.vy

        if (p.x < -10) p.x = width + 10
        if (p.x > width + 10) p.x = -10
        if (p.y < -10) p.y = height + 10
        if (p.y > height + 10) p.y = -10

        if (mouse.active) {
          const dx = mouse.x - p.x
          const dy = mouse.y - p.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 130 && dist > 0) {
            const force = (130 - dist) / 130
            p.x -= (dx / dist) * force * 1.5
            p.y -= (dy / dist) * force * 1.5
          }
        }

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`
        ctx.shadowBlur = 9
        ctx.shadowColor = `rgba(${p.color}, 0.6)`
        ctx.fill()

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j]
          const dx = p.x - p2.x
          const dy = p.y - p2.y
          const d = Math.sqrt(dx * dx + dy * dy)
          if (d < 100) {
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.strokeStyle = `rgba(194, 242, 119, ${0.14 * (1 - d / 100)})`
            ctx.lineWidth = 0.6
            ctx.shadowBlur = 0
            ctx.stroke()
          }
        }
      }

      animationFrameId = requestAnimationFrame(render)
    }

    render()

    return () => {
      window.removeEventListener("resize", handleResize)
      window.removeEventListener("pointermove", onPointerMove)
      document.removeEventListener("pointerleave", onPointerLeave)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="ambient-particles-canvas"
      aria-hidden="true"
    />
  )
}

export function MotionAtmosphere() {
  const { scrollYProgress } = useScroll()
  const x = useMotionValue(-1000)
  const y = useMotionValue(-1000)
  const opacity = useMotionValue(0)
  const smoothX = useSpring(x, { stiffness: 65, damping: 24 })
  const smoothY = useSpring(y, { stiffness: 65, damping: 24 })

  useEffect(() => {
    const move = (event: globalThis.PointerEvent) => {
      x.set(event.clientX)
      y.set(event.clientY)
      opacity.set(1)
    }
    const leave = () => opacity.set(0)
    window.addEventListener("pointermove", move, { passive: true })
    document.addEventListener("pointerleave", leave)
    return () => {
      window.removeEventListener("pointermove", move)
      document.removeEventListener("pointerleave", leave)
    }
  }, [x, y, opacity])

  return (
    <>
      <div className="ambient-field" aria-hidden="true">
        <span />
        <span />
        <span className="ambient-glow-three" />
      </div>
      <AmbientParticles />
      <motion.div
        className="pointer-halo"
        aria-hidden="true"
        style={{ x: smoothX, y: smoothY, opacity }}
      />
      <motion.div
        className="scroll-progress"
        aria-hidden="true"
        style={{ scaleX: scrollYProgress }}
      />
    </>
  )
}

/**
 * AnimatedHeadline with dynamic cycling subhead and entrance reveal
 */
export function AnimatedHeadline() {
  const lines = [
    ["Thoughtful", "code."],
    ["Real-world", "impact."],
  ]

  const roles = [
    "Full-Stack Software Engineer",
    "Next.js & React 19 Architect",
    "AI Systems & Gemini Integration",
    "Enterprise Digital Systems",
    "Software Leader @ CTC Club",
  ]

  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length)
    }, 3000)
    return () => clearInterval(timer)
  }, [roles.length])

  return (
    <div className="hero-heading-wrapper">
      <h1 aria-label="Thoughtful code. Real-world impact.">
        {lines.map((words, line) => (
          <span
            className={`headline-line ${line === 1 ? "accent-line" : ""}`}
            key={line}
            aria-hidden="true"
          >
            {words.map((word, index) => (
              <span className="word-mask" key={word}>
                <motion.span
                  className="headline-word"
                  initial={{ y: "115%", rotate: 5, opacity: 0 }}
                  animate={{ y: 0, rotate: 0, opacity: 1 }}
                  transition={{
                    duration: 1,
                    delay: 0.18 + line * 0.2 + index * 0.12,
                    ease: revealEase,
                  }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </span>
        ))}
      </h1>

      <div className="hero-dynamic-role" aria-live="polite">
        <span className="role-sparkle">
          <Sparkles size={13} />
        </span>
        <span className="role-caption">ARCHITECTING</span>
        <div className="role-cycler-viewport">
          <AnimatePresence mode="wait">
            <motion.span
              key={roles[roleIndex]}
              className="role-cycler-text"
              initial={{ y: 16, opacity: 0, filter: "blur(4px)" }}
              animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
              exit={{ y: -16, opacity: 0, filter: "blur(4px)" }}
              transition={{ duration: 0.45, ease: revealEase }}
            >
              {roles[roleIndex]}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

type MagneticLinkProps = {
  href: string
  className: string
  children: ReactNode
  download?: string
  onClick?: () => void
}

export function MagneticLink({
  href,
  className,
  children,
  download,
  onClick,
}: MagneticLinkProps) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const smoothX = useSpring(x, smoothSpring)
  const smoothY = useSpring(y, smoothSpring)

  function move(event: PointerEvent<HTMLAnchorElement>) {
    if (event.pointerType !== "mouse") return
    const bounds = event.currentTarget.getBoundingClientRect()
    x.set((event.clientX - bounds.left - bounds.width / 2) * 0.2)
    y.set((event.clientY - bounds.top - bounds.height / 2) * 0.25)
  }

  return (
    <motion.a
      href={href}
      className={className}
      download={download}
      onClick={onClick}
      style={{ x: smoothX, y: smoothY }}
      onPointerMove={move}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
      onBlur={() => {
        x.set(0)
        y.set(0)
      }}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.96 }}
    >
      {children}
    </motion.a>
  )
}

export function useTilt<T extends HTMLElement>(strength: number) {
  const ref = useRef<T>(null)
  const rotateX = useMotionValue(0)
  const rotateY = useMotionValue(0)
  const smoothX = useSpring(rotateX, snappySpring)
  const smoothY = useSpring(rotateY, snappySpring)

  function onPointerMove(event: PointerEvent<T>) {
    if (event.pointerType !== "mouse") return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width
    const y = (event.clientY - bounds.top) / bounds.height
    rotateX.set((0.5 - y) * strength)
    rotateY.set((x - 0.5) * strength)
    event.currentTarget.style.setProperty("--light-x", `${x * 100}%`)
    event.currentTarget.style.setProperty("--light-y", `${y * 100}%`)
    event.currentTarget.style.setProperty("--mouse-x", `${event.clientX - bounds.left}px`)
    event.currentTarget.style.setProperty("--mouse-y", `${event.clientY - bounds.top}px`)
  }

  return {
    ref,
    onPointerMove,
    onPointerLeave: (event: PointerEvent<T>) => {
      rotateX.set(0)
      rotateY.set(0)
      event.currentTarget.style.removeProperty("--mouse-x")
      event.currentTarget.style.removeProperty("--mouse-y")
    },
    style: {
      rotateX: smoothX,
      rotateY: smoothY,
      transformPerspective: 1100,
    },
  }
}

/**
 * Floating Micro Tech Chip for Portrait
 */
export function FloatingChip({
  text,
  className,
  delay = 0,
}: {
  text: string
  className: string
  delay?: number
}) {
  return (
    <motion.span
      className={`floating-chip ${className}`}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{
        opacity: 1,
        scale: 1,
        y: [0, -7, 0],
      }}
      transition={{
        y: {
          duration: 4.2,
          repeat: Infinity,
          repeatType: "mirror",
          ease: "easeInOut",
          delay,
        },
        opacity: { duration: 0.6, delay: 0.4 + delay },
        scale: { duration: 0.6, delay: 0.4 + delay },
      }}
      whileHover={{ scale: 1.1, borderColor: "var(--accent)" }}
    >
      <i className="chip-dot" />
      {text}
    </motion.span>
  )
}

export function PortraitMotion({ children }: { children: ReactNode }) {
  const tilt = useTilt<HTMLDivElement>(11)
  const { scrollY } = useScroll()
  const parallax = useTransform(scrollY, [0, 750], [0, -50])

  return (
    <motion.div
      className="hero-visual"
      {...tilt}
      style={{ ...tilt.style, y: parallax }}
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        duration: 1.1,
        delay: 0.25,
        ease: revealEase,
      }}
    >
      <span className="portrait-orbit" aria-hidden="true" />
      <FloatingChip
        text="Next.js 15 + React 19"
        className="chip-top-left"
        delay={0}
      />
      <FloatingChip
        text="Google Gemini 2.0"
        className="chip-top-right"
        delay={1.2}
      />
      <FloatingChip
        text="SHA-256 Verified"
        className="chip-bottom-left"
        delay={2.4}
      />
      {children}
    </motion.div>
  )
}

type ProjectMotionCardProps = {
  children: ReactNode
  index: number
}

export function ProjectMotionCard({ children, index }: ProjectMotionCardProps) {
  const tilt = useTilt<HTMLElement>(7)

  return (
    <motion.article
      className="project-card"
      {...tilt}
      layout
      initial={{ opacity: 0, y: 35, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{
        duration: 0.65,
        delay: (index % 2) * 0.12,
        ease: revealEase,
        layout: { type: "spring", stiffness: 260, damping: 28 },
      }}
      whileHover={{ y: -6 }}
    >
      <div className="card-spotlight-overlay" />
      {children}
    </motion.article>
  )
}

type AnimatedNumberProps = {
  value: number
  decimals?: number
}

export function AnimatedNumber({ value, decimals = 0 }: AnimatedNumberProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const visible = useInView(ref, { once: true, amount: 0.5 })
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (!visible) return
    const controls = animate(0, value, {
      duration: 1.8,
      delay: 0.3,
      ease: revealEase,
      onUpdate: setCurrent,
    })
    return () => controls.stop()
  }, [visible, value])

  return (
    <span ref={ref} className="count-value" aria-label={String(value)}>
      {current.toFixed(decimals)}
    </span>
  )
}

const toolkit = [
  { name: "React", slug: "react", color: "#61DAFB" },
  { name: "Next.js", slug: "nextdotjs", color: "#FFFFFF" },
  { name: "TypeScript", slug: "typescript", color: "#3178C6" },
  { name: "Node.js", slug: "nodedotjs", color: "#70B456" },
  { name: "MongoDB", slug: "mongodb", color: "#47A248" },
  { name: "Tailwind CSS", slug: "tailwindcss", color: "#38BDF8" },
  { name: "Docker", slug: "docker", color: "#2496ED" },
  { name: "Express", slug: "express", color: "#FFFFFF" },
]

/**
 * Continuous Infinite Marquee flowing to the left:
 * Renders 3 identical groups so it loops infinitely with translateX(-33.333333%)
 */
export function TechMarquee() {
  const [paused, setPaused] = useState(false)

  return (
    <div className="tech-ribbon">
      <div className="container ribbon-inner">
        <span className="ribbon-label">MY EVERYDAY TOOLKIT</span>
        <div className="ribbon-viewport">
          <div className={`ribbon-track ${paused ? "is-paused" : ""}`}>
            {[0, 1, 2].map((copy) => (
              <div
                className="ribbon-group"
                key={copy}
                aria-hidden={copy > 0 ? true : undefined}
              >
                {toolkit.map((tech) => (
                  <span
                    key={`${copy}-${tech.slug}`}
                    className="marquee-pill"
                    style={{ "--tech-color": tech.color } as React.CSSProperties}
                  >
                    <img src={`/images/tech/${tech.slug}.svg`} alt="" />
                    {tech.name}
                    <i />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
        <button
          className="icon-button marquee-toggle"
          onClick={() => setPaused(!paused)}
          aria-label={paused ? "Resume tech animation" : "Pause tech animation"}
          aria-pressed={paused}
        >
          {paused ? <Play size={13} /> : <Pause size={13} />}
        </button>
        <a href="#stack" aria-label="See full tech stack" className="marquee-stack-link">
          <ArrowUpRight size={18} />
        </a>
      </div>
    </div>
  )
}

/**
 * Interactive Filter Tabs with sliding pill indicator
 */
export function ProjectFilters({
  activeFilter,
  onSelect,
}: {
  activeFilter: string
  onSelect: (val: string) => void
}) {
  const categories = [
    { id: "All projects", count: "04" },
    { id: "Full-stack", count: "03" },
    { id: "Frontend", count: "01" },
  ]

  return (
    <div className="project-filters reveal" role="group" aria-label="Filter projects">
      {categories.map((cat) => {
        const isSelected = activeFilter === cat.id
        return (
          <button
            key={cat.id}
            className={`filter-btn ${isSelected ? "selected" : ""}`}
            aria-pressed={isSelected}
            onClick={() => onSelect(cat.id)}
          >
            {isSelected && (
              <motion.span
                layoutId="activeFilterPill"
                className="filter-active-pill"
                transition={{ type: "spring", stiffness: 350, damping: 30 }}
              />
            )}
            <span className="filter-label">{cat.id}</span>
            <span className="filter-count">{cat.count}</span>
          </button>
        )
      })}
    </div>
  )
}

/**
 * Interactive Hover Tooltip for GitHub calendar cells
 */
export function ContributionTooltip({
  cellData,
}: {
  cellData: { count: number; date: string; x: number; y: number } | null
}) {
  if (!cellData) return null

  return (
    <motion.div
      className="contribution-live-tooltip"
      initial={{ opacity: 0, y: 6, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 4, scale: 0.9 }}
      transition={{ duration: 0.15 }}
      style={{
        left: cellData.x,
        top: cellData.y - 38,
      }}
    >
      <strong>{cellData.count} contributions</strong>
      <span>{new Date(cellData.date + "T12:00:00").toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })}</span>
    </motion.div>
  )
}

/**
 * Floating Section HUD:
 * An interactive indicator that animates smoothly whenever the user navigates
 * between sections/pages, providing tactile spatial feedback.
 */
export function SectionHUD({ active }: { active: string }) {
  const sectionLabels: Record<string, { title: string; num: string }> = {
    home: { title: "HOME // OVERVIEW", num: "00" },
    work: { title: "SELECTED WORK", num: "01" },
    about: { title: "ABOUT // DEVELOPER", num: "02" },
    stack: { title: "MY TECH STACK", num: "03" },
    experience: { title: "EXPERIENCE & TIMELINE", num: "04" },
    certificates: { title: "CERTIFICATES", num: "05" },
    github: { title: "GITHUB CONSISTENCY", num: "06" },
    contact: { title: "LET'S CONNECT", num: "07" },
  }

  const current = sectionLabels[active] ?? { title: active.toUpperCase(), num: "—" }

  return (
    <aside className="section-hud" aria-label="Current section">
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          className="section-hud-inner"
          initial={{ opacity: 0, y: 12, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -12, scale: 0.95 }}
          transition={{ duration: 0.35, ease: revealEase }}
        >
          <Compass size={12} className="hud-compass" />
          <span className="hud-num">{current.num}</span>
          <span className="hud-line" />
          <b className="hud-title">{current.title}</b>
        </motion.div>
      </AnimatePresence>
    </aside>
  )
}
