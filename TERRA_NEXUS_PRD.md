# TERRA NEXUS — Product Requirements Document
### Futuristic One-Page Space + Earth Website | Web Technology Competition

> **Version:** 1.0 | **Author:** Senior Product Designer + Frontend Architect | **Status:** FINAL — Ready to Build

---

## TABLE OF CONTENTS

1. Product Overview
2. Core Concept
3. Target Audience
4. Visual Design System
5. UX / Interaction Design
6. Website Structure
7. 3D Earth Requirements
8. Technical Stack
9. Responsive Design Rules
10. Performance Rules
11. Competition Wow Factors
12. Final Build Instructions for Antigravity

---

---

## 1. PRODUCT OVERVIEW

### What It Is

**TERRA NEXUS** is a single-page, immersive web experience that merges scientific awe with futuristic design. It presents Earth as the ultimate subject — an endangered, beautiful, technologically critical planet — through a cinematic lens powered by 3D rendering, scroll-driven storytelling, and cutting-edge UI design.

The site operates as a visual manifesto: *Space exploration teaches us to protect Earth. Future technology must save it.*

### Why It Exists

Built for a web technology competition, TERRA NEXUS exists to demonstrate that the web is not just a utility — it is a creative medium capable of delivering experiences that rival native apps, interactive films, and museum installations. It proves that pure HTML/CSS/JS + Three.js can produce something genuinely breathtaking.

### Why It Wins the Competition

- It is **technically ambitious** (real-time 3D WebGL, GSAP orchestration, shader effects)
- It is **emotionally resonant** (connects space exploration to Earth preservation)
- It is **visually unlike anything else** on the judging table
- It **communicates a message** — judges remember it because it *means* something
- It is **responsive, performant, and accessible** — not just a visual stunt

---

---

## 2. CORE CONCEPT

### Emotional Vibe

> *Awe. Fragility. Hope. Urgency.*

The user should feel what astronauts describe as the **Overview Effect** — looking at Earth from space and suddenly understanding how small, precious, and connected everything is. The site should evoke that feeling in 5 seconds.

### User First Impression (0–5 seconds)

- Screen goes **pitch black**
- Subtle star particles slowly materialize
- A glowing, slowly-rotating 3D Earth fades in from nothing
- A single headline appears, letter by letter:
  `"ONE PLANET. ONE CHANCE. ONE FUTURE."`
- User instinctively wants to scroll down

### Design Direction

**Retro-Futurism meets Scientific Precision**

Think: NASA's JPL design language + a high-end space documentary UI + a luxury tech brand. Clean, dark, data-driven — but with warmth and emotion. Not cold and clinical. Not loud and chaotic. *Precise beauty.*

Key aesthetic descriptors:
- **Dark cosmic backgrounds** with subtle nebula texture
- **Thin-line data overlays** like mission control HUDs
- **Glassmorphism cards** that feel like frosted observation panels
- **Electric blue / teal / amber** as accent colors — the palette of instruments and warning lights
- **Sparse, deliberate typography** — wide tracking, high contrast

---

---

## 3. TARGET AUDIENCE

### Primary: Competition Judges

- **Mental model:** They've seen hundreds of Bootstrap websites today. They want to be surprised.
- **What impresses them:** Technical depth, design cohesion, performance, originality, and a clear *concept* behind the execution.
- **What to give them:** Immediate visual wow, smooth performance, a site that clearly took vision — not just effort.

### Secondary: Students / Peers

- **Mental model:** Curious about what's possible with web tech.
- **What impresses them:** "How did they do that?" moments — the 3D Earth, the scroll animations, the glassmorphism cards.
- **What to give them:** Micro-interactions that reward exploration, cool facts that feel informative not preachy.

### Tertiary: General Visitors

- **Mental model:** Arrived via a link, no context.
- **What keeps them:** The visual experience pulls them in; the content gives them a reason to stay.
- **What to give them:** A short, clear narrative arc from top to bottom.

---

---

## 4. VISUAL DESIGN SYSTEM

### 4.1 Color Palette

```
PRIMARY BACKGROUND:    #020408  (near-black, space void)
SECONDARY BACKGROUND:  #060D18  (deep navy, cosmic depth)
SURFACE / CARD:        rgba(8, 20, 40, 0.65)  (glassmorphism base)

ACCENT — ELECTRIC BLUE:   #00D4FF  (primary CTA, highlights, Earth glow)
ACCENT — TEAL:            #00FFC8  (secondary highlights, data labels)
ACCENT — AMBER WARNING:   #FFB347  (urgency, timeline markers)
ACCENT — PALE GOLD:       #F5E6C8  (hero headline, premium text)

TEXT PRIMARY:    #E8F4FD  (near-white, slight blue tint)
TEXT SECONDARY:  #7BA3C4  (muted blue-grey for body copy)
TEXT MUTED:      #3D6080  (labels, captions)

BORDER / DIVIDER:  rgba(0, 212, 255, 0.12)  (subtle electric blue)
GLOW:              rgba(0, 212, 255, 0.25)  (for shadows and aura effects)
```

### 4.2 Typography

**Display / Hero Headlines**
- Font: `Orbitron` (Google Fonts) — geometric, futuristic, space-appropriate
- Weights: 400, 700, 900
- Letter spacing: 0.08em to 0.2em
- Usage: H1 hero, section labels, stat numbers

**Body / Subheadings**
- Font: `Exo 2` (Google Fonts) — modern, readable, technical feel
- Weights: 300, 400, 600
- Letter spacing: 0.02em
- Usage: All body copy, card text, descriptions

**Monospace / Data Labels**
- Font: `JetBrains Mono` (Google Fonts) — precision, scientific authenticity
- Weights: 400
- Usage: Stats, coordinates, timeline dates, HUD overlays

```html
<!-- Google Fonts Import -->
<link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Exo+2:wght@300;400;600&family=JetBrains+Mono&display=swap" rel="stylesheet">
```

### 4.3 Background Style

**Hero Section:**
- Pure black `#020408` base
- A CSS `radial-gradient` creating a subtle deep blue nebula in the center-upper area
- Procedurally generated star field using JavaScript canvas or Three.js particles (800–1200 stars)
- Optional: ultra-subtle grain texture overlay at 3% opacity for depth

**Below-the-fold Sections:**
- `#060D18` base with section-dividing horizontal gradient bands
- Each section separated by a thin `1px` line using the border color

### 4.4 Gradients

```css
/* Hero nebula glow — behind the Earth */
background: radial-gradient(ellipse 60% 50% at 50% 30%,
  rgba(0, 80, 180, 0.18) 0%,
  rgba(0, 30, 80, 0.08) 50%,
  transparent 100%);

/* Section accent line — top of each section */
background: linear-gradient(90deg,
  transparent 0%,
  #00D4FF 30%,
  #00FFC8 70%,
  transparent 100%);

/* CTA Button gradient */
background: linear-gradient(135deg, #00D4FF 0%, #0096CC 100%);

/* Card surface gradient */
background: linear-gradient(145deg,
  rgba(0, 212, 255, 0.07) 0%,
  rgba(8, 20, 40, 0.65) 100%);
```

### 4.5 Shadows

```css
/* Earth glow — applied to canvas wrapper */
filter: drop-shadow(0 0 60px rgba(0, 180, 255, 0.4))
        drop-shadow(0 0 120px rgba(0, 100, 200, 0.2));

/* Card elevation */
box-shadow:
  0 0 0 1px rgba(0, 212, 255, 0.12),
  0 8px 32px rgba(0, 0, 0, 0.4),
  0 0 24px rgba(0, 212, 255, 0.06) inset;

/* CTA Button glow */
box-shadow:
  0 0 20px rgba(0, 212, 255, 0.5),
  0 4px 16px rgba(0, 0, 0, 0.3);

/* Text glow — headlines */
text-shadow: 0 0 40px rgba(0, 212, 255, 0.3);
```

### 4.6 Glassmorphism Usage

Apply to: Info cards, timeline nodes, modal overlays, nav bar

```css
/* Standard glass card */
.glass-card {
  background: rgba(8, 20, 40, 0.65);
  backdrop-filter: blur(16px) saturate(180%);
  -webkit-backdrop-filter: blur(16px) saturate(180%);
  border: 1px solid rgba(0, 212, 255, 0.12);
  border-radius: 16px;
}

/* Heavy glass — for hero overlay elements */
.glass-heavy {
  background: rgba(2, 8, 20, 0.80);
  backdrop-filter: blur(24px);
  border: 1px solid rgba(0, 212, 255, 0.18);
}
```

**Rule:** Never apply glassmorphism where there's no background content to blur. It only works over the Earth, stars, or textured backgrounds.

### 4.7 Button Styles

**Primary CTA (Electric Blue)**
```css
.btn-primary {
  background: linear-gradient(135deg, #00D4FF, #0096CC);
  color: #020408;
  font-family: 'Orbitron', sans-serif;
  font-weight: 700;
  font-size: 0.85rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  padding: 14px 36px;
  border-radius: 4px;
  border: none;
  cursor: pointer;
  box-shadow: 0 0 20px rgba(0, 212, 255, 0.4);
  transition: all 0.3s ease;
}
.btn-primary:hover {
  box-shadow: 0 0 40px rgba(0, 212, 255, 0.7), 0 0 80px rgba(0, 212, 255, 0.3);
  transform: translateY(-2px);
  filter: brightness(1.1);
}
```

**Secondary (Ghost / Outline)**
```css
.btn-secondary {
  background: transparent;
  color: #00D4FF;
  border: 1px solid rgba(0, 212, 255, 0.5);
  font-family: 'Orbitron', sans-serif;
  font-size: 0.85rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  padding: 13px 35px;
  border-radius: 4px;
  transition: all 0.3s ease;
}
.btn-secondary:hover {
  background: rgba(0, 212, 255, 0.08);
  border-color: #00D4FF;
  box-shadow: 0 0 20px rgba(0, 212, 255, 0.2);
}
```

### 4.8 Card Styles

```css
.fact-card {
  background: rgba(8, 20, 40, 0.65);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(0, 212, 255, 0.12);
  border-radius: 16px;
  padding: 32px;
  transition: transform 0.4s ease, box-shadow 0.4s ease, border-color 0.4s ease;
}
.fact-card:hover {
  transform: translateY(-8px);
  border-color: rgba(0, 212, 255, 0.4);
  box-shadow:
    0 20px 60px rgba(0, 0, 0, 0.5),
    0 0 40px rgba(0, 212, 255, 0.1);
}
```

### 4.9 Spacing System

Use an 8px base grid:

| Token | Value | Usage |
|-------|-------|-------|
| `--space-xs` | 8px | Icon gaps, small padding |
| `--space-sm` | 16px | Card inner padding small |
| `--space-md` | 24px | Default component padding |
| `--space-lg` | 40px | Section inner padding |
| `--space-xl` | 64px | Between subsections |
| `--space-2xl` | 96px | Between major sections |
| `--space-3xl` | 160px | Hero vertical breathing room |

### 4.10 Border Radius

| Element | Radius |
|---------|--------|
| Cards | 16px |
| Buttons | 4px (sharp, precise) |
| Image containers | 12px |
| Tags / Labels | 4px |
| Circular badges | 50% |
| Input fields | 6px |

---

---

## 5. UX / INTERACTION DESIGN

### 5.1 Hover Effects

**Cards (Fact cards, mission cards):**
- `translateY(-8px)` lift on hover
- Border color transitions from `rgba(0,212,255,0.12)` → `rgba(0,212,255,0.4)`
- Subtle inner glow appears
- Duration: 400ms ease

**Buttons:**
- Glow pulse expands (via `box-shadow`)
- 2px upward lift
- Brightness increase 1.1x

**Navigation links:**
- Bottom border slides in from left (transform scaleX)
- Color transitions to `#00D4FF`

**3D Earth:**
- Mouse proximity brightens atmosphere glow
- Earth rotation speed increases slightly when cursor enters hero

**Timeline items:**
- Marker dot expands + glows
- Connected line animates a travel pulse

### 5.2 Mouse Parallax

Apply a subtle parallax to layered hero elements:

```javascript
// Vanilla JS parallax — no library needed
document.addEventListener('mousemove', (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 2; // -1 to 1
  const y = (e.clientY / window.innerHeight - 0.5) * 2;

  // Parallax layers — different depths
  stars.style.transform = `translate(${x * 15}px, ${y * 10}px)`;
  earthWrapper.style.transform = `translate(${x * 8}px, ${y * 6}px)`;
  heroText.style.transform = `translate(${x * 4}px, ${y * 3}px)`;
  nebula.style.transform = `translate(${x * 20}px, ${y * 15}px)`;
});
```

This creates a 3-layer depth illusion: stars move most, Earth moves medium, text moves least.

### 5.3 Scroll Animations

Use **GSAP ScrollTrigger** for all scroll-driven animations.

**Entrance Animations (per section):**
- Section title: `opacity: 0 → 1`, `y: 40 → 0`, duration 0.8s
- Cards: staggered entrance, each delayed by 0.15s
- Stats: number counter animation triggered on enter
- Timeline: line draws from top to bottom as user scrolls

```javascript
// GSAP ScrollTrigger example
gsap.from('.fact-card', {
  scrollTrigger: {
    trigger: '#facts-section',
    start: 'top 80%',
    toggleActions: 'play none none reverse'
  },
  opacity: 0,
  y: 60,
  stagger: 0.15,
  duration: 0.8,
  ease: 'power3.out'
});
```

**Earth transition on scroll:**
- As user scrolls past hero, Earth subtly scales down (1.0 → 0.7) and moves to top-right corner
- Feels like zooming out from Earth into a dashboard view

### 5.4 Smooth Transitions

```css
/* Apply to all interactive elements */
* {
  transition-timing-function: cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

html {
  scroll-behavior: smooth;
}

/* Section fade-in base state */
.section-animate {
  opacity: 0;
  transform: translateY(40px);
}
```

### 5.5 Micro-Interactions

| Element | Interaction |
|---------|-------------|
| CTA Button | Click ripple effect (CSS keyframe radial expand) |
| Stat counters | Number rolls up from 0 when in viewport |
| Navigation dots | Pulse animation on active section indicator |
| Timeline markers | Ping animation (CSS) like Google Maps |
| Card icon | Subtle float animation (3s loop, translateY ±6px) |
| Footer social icons | Scale 1.2x + color fill on hover |

### 5.6 Loading / Intro Animation

Sequence (total: ~2.5 seconds):
1. `0ms` — Black screen. Silence.
2. `300ms` — Stars fade in (opacity 0 → 1, 800ms)
3. `800ms` — Earth materializes (opacity 0 → 1, scale 0.8 → 1, 1000ms)
4. `1600ms` — Subtle atmospheric glow pulses once
5. `2000ms` — Headline appears letter by letter (typed effect or reveal)
6. `2400ms` — CTA buttons fade in + scroll indicator appears
7. `2500ms` — Loading overlay dissolves

```javascript
// Sequencer using GSAP timeline
const tl = gsap.timeline();
tl.to('#stars', { opacity: 1, duration: 0.8 })
  .to('#earth-canvas', { opacity: 1, scale: 1, duration: 1.0 }, '-=0.3')
  .to('#hero-title', { opacity: 1, duration: 0.6 }, '-=0.2')
  .to('#hero-subtitle', { opacity: 1, y: 0, duration: 0.5 }, '-=0.1')
  .to('#hero-cta', { opacity: 1, y: 0, duration: 0.4 }, '-=0.1')
  .to('#scroll-indicator', { opacity: 1, duration: 0.3 });
```

### 5.7 Custom Cursor (Optional — High Impact)

```css
* { cursor: none; }

.cursor-dot {
  width: 8px; height: 8px;
  background: #00D4FF;
  border-radius: 50%;
  position: fixed;
  pointer-events: none;
  z-index: 9999;
  transition: transform 0.1s ease;
}

.cursor-ring {
  width: 36px; height: 36px;
  border: 1px solid rgba(0, 212, 255, 0.6);
  border-radius: 50%;
  position: fixed;
  pointer-events: none;
  z-index: 9998;
  transition: all 0.15s ease; /* Slight lag for fluid feel */
}

/* Expand ring on hover over interactive elements */
a:hover ~ .cursor-ring, button:hover ~ .cursor-ring {
  width: 56px; height: 56px;
  border-color: #00D4FF;
}
```

This replaces the default cursor with a precise dot + trailing ring, consistent with the space-mission aesthetic.

---

---

## 6. WEBSITE STRUCTURE

### SECTION 1 — HERO

**Purpose:** Deliver the "Overview Effect" in 5 seconds. Make judges lean forward.

**Layout:**
```
[Full viewport, 100vh]
- Stars background (canvas, absolute, full-bleed)
- Nebula gradient (CSS, absolute, center-top)
- 3D Earth canvas (centered, 500px diameter on desktop)
  - Atmospheric glow ring (CSS filter)
- Hero content (centered over/below Earth)
  - Eyebrow tag: "MISSION EARTH — 2024"
  - H1: "ONE PLANET." / "ONE CHANCE." / "ONE FUTURE."
  - Subheadline: "Exploring space to understand, protect, and restore our home."
  - CTA row: [Explore Mission] [Learn More ↓]
- HUD overlay elements (decorative, positioned absolute)
  - Top-left: coordinates "28.6°N 77.2°E | ALT: 408KM"
  - Top-right: orbit ring animation
  - Bottom-center: scroll indicator (animated arrow + "SCROLL TO EXPLORE")
```

**Content:**
- Headline font: Orbitron 900, 72px desktop / 42px mobile
- Color: `#F5E6C8` (warm gold) for "ONE PLANET." then `#E8F4FD` for rest
- Eyebrow tag: glassmorphism pill, `#00D4FF` text, Orbitron font, letter-spacing 0.3em

**Animations:**
- Full intro sequence (see 5.6)
- Earth rotates continuously (0.001 rad/frame)
- Earth responds to mouse parallax
- Stars twinkle (random opacity flicker, very subtle)
- Coordinates in top-left count up like a live feed (JS setInterval)
- Scroll indicator bounces gently (CSS keyframe)

**CTA Buttons:**
- Primary: "EXPLORE MISSION" → scrolls to Earth facts section
- Secondary: "LEARN MORE" → scrolls to missions timeline

---

### SECTION 2 — EARTH FACTS

**Purpose:** Ground the visual spectacle in real data. Establish credibility.

**Layout:**
```
[Full width, ~100vh]
- Section label: "// PLANETARY DATA" (monospace, teal)
- H2: "Know Your Planet"
- Stat row: 4 large animated counters
- Facts grid: 3-column (desktop) / 1-column (mobile) glassmorphism cards
```

**Content:**

Animated Stats (number counters):
| Stat | Value | Label |
|------|-------|-------|
| Age | 4.5B | Years Old |
| Surface | 71% | Covered by Ocean |
| Species | 8.7M | Known Species |
| Temperature | +1.2°C | Avg Rise Since 1880 |

Fact Cards (6 total, 3×2 grid):
1. **Atmosphere** — "Earth's atmosphere is 78% nitrogen and 21% oxygen — a precise recipe for life."
2. **Oceans** — "The ocean absorbs 30% of all CO₂ produced by humans, slowing climate change."
3. **Magnetic Field** — "Earth's magnetic field deflects lethal solar radiation, making life possible."
4. **Biodiversity** — "Tropical rainforests cover 6% of Earth's surface but contain 50% of species."
5. **Water Cycle** — "97.5% of Earth's water is saltwater. Only 0.3% is accessible fresh water."
6. **Orbit** — "Earth travels at 107,000 km/h around the Sun — completing one orbit per year."

Each card has:
- A minimal line-art icon (SVG, `#00D4FF`)
- Bold stat or key phrase in Orbitron
- 2-3 sentence body in Exo 2
- Hover: lift + border glow

**Animations:**
- Section fades in on scroll (ScrollTrigger)
- Stats count up from 0 when in viewport (GSAP counter)
- Cards stagger in from bottom, 0.15s delay each
- Card icons have slow float animation (CSS)

---

### SECTION 3 — SPACE MISSIONS TIMELINE

**Purpose:** Connect space exploration to Earth understanding. Show humanity's ambition.

**Layout:**
```
[Full width, ~120vh]
- Section label: "// MISSION LOG" (monospace, amber)
- H2: "Humanity's Greatest Voyages"
- Vertical timeline (center-axis on desktop, left-axis on mobile)
  - Timeline spine: 2px line, animated gradient traveling down on scroll
  - Timeline nodes: circular markers with outer ping animation
  - Alternating left-right cards (desktop) / all-right (mobile)
```

**Missions (6 nodes):**

| Year | Mission | Agency | Significance |
|------|---------|--------|--------------|
| 1972 | Apollo 17 | NASA | Last humans on Moon. First "Blue Marble" photo — changed how humanity sees Earth. |
| 1990 | Hubble Space Telescope | NASA/ESA | Revealed the universe's scale. Redefined our cosmic insignificance. |
| 2003 | Mars Express | ESA | Found evidence of water ice on Mars. Deepened understanding of planetary habitability. |
| 2014 | Rosetta | ESA | Landed on a comet. Suggested comets seeded Earth's water and organic molecules. |
| 2021 | James Webb Telescope | NASA/ESA/CSA | Sees 13.7B years into the past. Searching for signatures of life across the cosmos. |
| 2024 | Artemis Program | NASA | Returns humans to the Moon. Stepping stone to Mars and beyond. |

Each card includes:
- Year (Orbitron, large, `#FFB347`)
- Mission name (Orbitron bold, white)
- Agency badge (glassmorphism pill)
- 2-sentence description (Exo 2)
- Status tag: COMPLETED / ACTIVE / ONGOING

**Animations:**
- Timeline line draws from top down as user scrolls (GSAP `scaleY` + ScrollTrigger)
- Nodes appear with a ping/ripple effect as line reaches them
- Cards slide in from left/right alternately
- On hover, mission card glows with `#FFB347` amber tint

---

### SECTION 4 — SAVE EARTH CTA

**Purpose:** Emotional payoff. Drive action. Leave the lasting impression.

**Layout:**
```
[Full width, ~80vh, centered]
- Background: subtle animated gradient mesh (slow shifting, blue/teal/purple)
- Large decorative Earth outline (CSS/SVG, very low opacity, 40% scale, absolute background)
- Content centered:
  - Section label: "// CALL TO ACTION"
  - H2: "The Mission Starts Here."
  - Body: 2-sentence paragraph — powerful, urgent, hopeful
  - CTA button group (stacked on mobile, row on desktop)
- 3 stat badges above buttons (horizontal row):
  - "7.9B Lives at Stake" | "1.5°C Remaining Budget" | "10 Years to Act"
```

**Content:**
- Headline: "The Mission Starts Here." (Orbitron 900, 64px, pale gold)
- Body: *"Every space mission that has looked back at Earth has returned with the same message: there is no backup planet. The technology that took us to the stars must now save the home we left behind."*
- CTA 1 (Primary): `TAKE ACTION` → links to a real climate action resource
- CTA 2 (Secondary): `SHARE THIS MISSION` → opens native share or copies URL

**Animations:**
- Background gradient mesh pulses slowly (CSS keyframe)
- Stat badges count up when in view
- Headline has letter-reveal animation on scroll
- Buttons have extra-intense glow on this section

---

### SECTION 5 — FOOTER

**Purpose:** Close cleanly. Reinforce identity. Avoid feeling abandoned.

**Layout:**
```
[Full width, ~200px]
- Top: thin gradient divider line
- Left: Logo + "TERRA NEXUS" wordmark + tagline
- Center: Navigation links (horizontal, 5 items)
- Right: "Built with Three.js + GSAP" badge + GitHub icon
- Bottom strip: "© 2024 TERRA NEXUS | Made for Earth" — center-aligned, muted
```

**Content:**
- Tagline: *"Exploring the cosmos. Protecting the home."*
- Nav: Hero | Earth Facts | Missions | Take Action | About
- Tech badge: glassmorphism pill listing: Three.js, GSAP, WebGL

**Animations:**
- Footer slides up gently on scroll enter
- Nav links have hover underline slide-in effect
- Wordmark has subtle letter-spacing expand on hover

---

---

## 7. 3D EARTH REQUIREMENTS

### 7.1 Setup

```javascript
// Scene
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 1000);
camera.position.z = 2.5;

const renderer = new THREE.WebGLRenderer({
  canvas: document.getElementById('earth-canvas'),
  alpha: true,        // Transparent background
  antialias: true,    // Smooth edges
  powerPreference: 'high-performance'
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // Cap at 2x for performance
renderer.setSize(500, 500); // Hero canvas size
```

### 7.2 Earth Sphere

```javascript
const geometry = new THREE.SphereGeometry(1, 64, 64); // 64 segments = smooth sphere

const textureLoader = new THREE.TextureLoader();

// Textures — use NASA's free high-res textures
const earthTexture = textureLoader.load('textures/earth_daymap.jpg');     // 8k day texture
const normalMap = textureLoader.load('textures/earth_normal.jpg');         // Surface relief
const specularMap = textureLoader.load('textures/earth_specular.jpg');     // Ocean shine
const cloudsTexture = textureLoader.load('textures/earth_clouds.jpg');     // Cloud layer

const material = new THREE.MeshPhongMaterial({
  map: earthTexture,
  normalMap: normalMap,
  specularMap: specularMap,
  specular: new THREE.Color(0x334466),
  shininess: 25
});

const earth = new THREE.Mesh(geometry, material);
scene.add(earth);
```

### 7.3 Cloud Layer

```javascript
const cloudGeometry = new THREE.SphereGeometry(1.01, 64, 64); // Slightly larger
const cloudMaterial = new THREE.MeshPhongMaterial({
  map: cloudsTexture,
  transparent: true,
  opacity: 0.4,
  depthWrite: false
});
const clouds = new THREE.Mesh(cloudGeometry, cloudMaterial);
scene.add(clouds);
```

### 7.4 Atmosphere / Haze Glow

```javascript
// Glow shader — fake atmosphere effect
const atmosphereGeometry = new THREE.SphereGeometry(1.15, 64, 64);
const atmosphereMaterial = new THREE.ShaderMaterial({
  vertexShader: `
    varying vec3 vNormal;
    void main() {
      vNormal = normalize(normalMatrix * normal);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    varying vec3 vNormal;
    void main() {
      float intensity = pow(0.65 - dot(vNormal, vec3(0, 0, 1.0)), 3.0);
      gl_FragColor = vec4(0.1, 0.6, 1.0, 1.0) * intensity;
    }
  `,
  blending: THREE.AdditiveBlending,
  side: THREE.BackSide,
  transparent: true
});
const atmosphere = new THREE.Mesh(atmosphereGeometry, atmosphereMaterial);
scene.add(atmosphere);
```

### 7.5 Lighting

```javascript
// Ambient — low, cold. Represents deep space.
const ambient = new THREE.AmbientLight(0x111133, 0.4);
scene.add(ambient);

// Directional — "the sun" — warm, from left-slightly-top
const sunLight = new THREE.DirectionalLight(0xFFEECC, 1.8);
sunLight.position.set(-2, 1.5, 1);
scene.add(sunLight);

// Rim light — subtle blue backlight for atmosphere depth
const rimLight = new THREE.DirectionalLight(0x0066FF, 0.3);
rimLight.position.set(2, -1, -2);
scene.add(rimLight);
```

### 7.6 Rotation + Mouse Response

```javascript
let mouseX = 0, mouseY = 0;
let targetRotationX = 0, targetRotationY = 0;

// Mouse tracking
document.addEventListener('mousemove', (e) => {
  mouseX = (e.clientX / window.innerWidth - 0.5) * 0.5;
  mouseY = (e.clientY / window.innerHeight - 0.5) * 0.3;
});

// Animation loop
function animate() {
  requestAnimationFrame(animate);

  // Auto-rotation (slow, dignified)
  earth.rotation.y += 0.0015;
  clouds.rotation.y += 0.0018; // Slightly faster for realism

  // Mouse tilt — smooth lerp
  targetRotationX += (mouseY - targetRotationX) * 0.03;
  targetRotationY += (mouseX - targetRotationY) * 0.03;

  earth.rotation.x = targetRotationX;
  clouds.rotation.x = targetRotationX;

  renderer.render(scene, camera);
}
animate();
```

### 7.7 Star Field

```javascript
// 1500 stars using BufferGeometry (performance-optimized)
const starGeometry = new THREE.BufferGeometry();
const starCount = 1500;
const positions = new Float32Array(starCount * 3);

for (let i = 0; i < starCount * 3; i++) {
  positions[i] = (Math.random() - 0.5) * 100;
}

starGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
const starMaterial = new THREE.PointsMaterial({
  color: 0xFFFFFF,
  size: 0.08,
  transparent: true,
  opacity: 0.8,
  sizeAttenuation: true
});
const stars = new THREE.Points(starGeometry, starMaterial);
scene.add(stars);
```

### 7.8 Performance Optimization

- Canvas pixel ratio capped at `Math.min(devicePixelRatio, 2)`
- Sphere geometry at 64 segments — smooth but not excessive (128 is overkill)
- Textures: use compressed `.jpg` not `.png` for day/night maps
- Texture resolution: 4k for desktop, lazy-load 2k for mobile (detect by screen width)
- `renderer.dispose()` on resize to prevent memory leaks
- Use `requestAnimationFrame` natively — never `setInterval` for animation
- Pause animation when tab not visible: `document.addEventListener('visibilitychange', ...)`

---

---

## 8. TECHNICAL STACK

### Core

| Technology | Version | Purpose |
|------------|---------|---------|
| **HTML5** | Latest | Semantic structure |
| **CSS3** | Latest | Design system, animations, glassmorphism |
| **Vanilla JavaScript** | ES2022+ | Interactivity, parallax, scroll logic |

### Libraries (CDN — fast, no build step needed)

| Library | CDN URL | Purpose |
|---------|---------|---------|
| **Three.js** | `https://cdn.jsdelivr.net/npm/three@0.161.0/build/three.min.js` | 3D Earth rendering |
| **GSAP** | `https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.4/gsap.min.js` | Animations |
| **GSAP ScrollTrigger** | `https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.4/ScrollTrigger.min.js` | Scroll-driven animations |
| **Google Fonts** | Google CDN | Orbitron, Exo 2, JetBrains Mono |

### File Structure

```
terra-nexus/
├── index.html              ← Single HTML file
├── css/
│   ├── reset.css           ← Normalize
│   ├── variables.css       ← CSS custom properties (design tokens)
│   ├── base.css            ← Typography, spacing, base styles
│   ├── components.css      ← Cards, buttons, badges
│   └── sections.css        ← Per-section styles
├── js/
│   ├── earth.js            ← Three.js Earth setup
│   ├── stars.js            ← Star field
│   ├── animations.js       ← GSAP timelines + ScrollTrigger
│   ├── parallax.js         ← Mouse parallax
│   └── cursor.js           ← Custom cursor (optional)
└── textures/
    ├── earth_daymap.jpg    ← NASA Blue Marble (free use)
    ├── earth_normal.jpg    ← Normal map
    ├── earth_specular.jpg  ← Specular map
    └── earth_clouds.jpg    ← Cloud alpha map
```

**Note:** All textures are freely available from NASA's Visible Earth catalog (visibleearth.nasa.gov) — they are public domain.

### No Build Step

This entire project runs with zero Node.js, zero bundlers, zero config. Open `index.html` in a browser or deploy to any static host (GitHub Pages, Netlify, Vercel) instantly.

---

---

## 9. RESPONSIVE DESIGN RULES

### Breakpoints

```css
/* Mobile first */
:root { /* Mobile: base */ }

@media (min-width: 768px)  { /* Tablet */ }
@media (min-width: 1024px) { /* Desktop */ }
@media (min-width: 1440px) { /* Large desktop */ }
```

### Desktop (1024px+)

- Earth canvas: 520px × 520px, centered in hero
- Hero headline: 72px, centered
- Fact cards: 3-column CSS Grid
- Timeline: center-axis, alternating left/right cards
- Max content width: 1200px, centered with auto margins
- Custom cursor: **enabled**
- Mouse parallax: **enabled**

### Tablet (768px–1023px)

- Earth canvas: 380px × 380px
- Hero headline: 48px
- Fact cards: 2-column grid
- Timeline: left-axis, cards all on right
- Custom cursor: **disabled** (touch device fallback)
- Mouse parallax: **reduced to 50% strength**

### Mobile (< 768px)

- Earth canvas: 280px × 280px, centered
- Hero headline: 32px, line breaks adjusted
- HUD overlays: hidden (too cluttered)
- Fact cards: 1-column
- Timeline: full-width single column
- CTA buttons: full-width stacked
- Parallax: **disabled entirely**
- Custom cursor: **disabled**
- Performance: load 2k textures instead of 4k/8k

### CSS Grid for Cards

```css
.facts-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr); /* Desktop */
  gap: 24px;
}

@media (max-width: 1023px) {
  .facts-grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 767px) {
  .facts-grid { grid-template-columns: 1fr; }
}
```

---

---

## 10. PERFORMANCE RULES

### Load Time

- Target: **First Contentful Paint < 1.5s**, **LCP < 2.5s**
- All scripts loaded with `defer` attribute
- CSS is render-blocking — keep it lean, no unnecessary rules
- Google Fonts loaded with `display=swap` to prevent FOIT

### Animation Performance

- All CSS transitions use **only** `transform` and `opacity` (GPU-composited)
- Never animate `top`, `left`, `width`, `height`, `margin` — triggers layout
- `will-change: transform` applied sparingly to known animation targets
- GSAP `force3D: true` on all animated elements

### Three.js Performance

- PixelRatio capped at 2.0
- `powerPreference: 'high-performance'` in WebGL context
- Dispose textures on unmount
- Mobile: skip normal map (save a texture request)
- `renderer.shadowMap.enabled = false` (no shadows needed here)

### Asset Optimization

- Textures in `.jpg` format (not PNG) — ~3–5x smaller
- Textures lazy-loaded using `TextureLoader` (non-blocking)
- No external image CDNs — host locally for competition reliability
- Avoid web fonts over 200KB combined — Orbitron + Exo 2 + JBMono = ~150KB total

### Code Quality

- Zero console errors or warnings
- All GSAP animations registered with `ScrollTrigger.refresh()` after dynamic content
- Debounce resize handlers
- Use `passive: true` on scroll/wheel event listeners

---

---

## 11. COMPETITION WOW FACTORS

These are the 10 moments where judges will put down their pens and look up.

| # | Wow Factor | Why It Lands |
|---|------------|--------------|
| 1 | **The Earth appears from nothing** | The fade-in from black is cinematic, unexpected, emotionally powerful |
| 2 | **Mouse makes Earth tilt** | Immediate "wait, it responded to me" delight — breaks passive observation |
| 3 | **The atmosphere shader glow** | Looks like a real space photograph. They won't believe it's CSS/WebGL in a browser |
| 4 | **Stat counters rolling up** | Classic but always works — gives the data section kinetic life |
| 5 | **Custom cursor (dot + ring)** | Replaces the default cursor — signals "this is a crafted experience" |
| 6 | **Timeline line that draws as you scroll** | Storytelling through scroll — judges feel like they're discovering history |
| 7 | **Cards that lift with glow on hover** | Rewards curiosity. Every hover feels like a reward |
| 8 | **The CTA section gradient mesh** | Ambient, evolving background makes the "Call to Action" feel urgent |
| 9 | **HUD / mission coordinates in hero** | Details sell it — the tiny "28.6°N 77.2°E | ALT: 408KM" makes it feel alive |
| 10 | **Zero lag, buttery smooth** | Other entries stutter. This doesn't. Judges subconsciously score it higher. |

---

---

## 12. FINAL BUILD INSTRUCTIONS FOR ANTIGRAVITY

These are direct, ordered, implementation-ready instructions. Build in this sequence to avoid dependency issues.

---

### STEP 1 — HTML SKELETON

Create `index.html` with the following semantic sections in order:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>TERRA NEXUS — One Planet. One Chance.</title>
  <!-- Fonts -->
  <!-- CSS files in order: reset → variables → base → components → sections -->
  <!-- NO scripts in head — use defer in body -->
</head>
<body>

  <!-- LOADING OVERLAY -->
  <div id="loader"><!-- Fullscreen black overlay with progress --></div>

  <!-- CUSTOM CURSOR -->
  <div class="cursor-dot"></div>
  <div class="cursor-ring"></div>

  <!-- FIXED NAV -->
  <nav id="navbar"><!-- Logo + nav links + active section dots --></nav>

  <!-- SECTION 1: HERO -->
  <section id="hero">
    <canvas id="earth-canvas"></canvas>
    <div id="stars-bg"></div>       <!-- CSS or canvas stars -->
    <div id="nebula-bg"></div>      <!-- CSS gradient -->
    <div class="hero-hud-tl"><!-- coordinates --></div>
    <div class="hero-content">
      <span class="eyebrow-tag">MISSION EARTH — 2024</span>
      <h1 id="hero-title">ONE PLANET.<br>ONE CHANCE.<br>ONE FUTURE.</h1>
      <p class="hero-sub">Exploring space to understand, protect, and restore our home.</p>
      <div class="hero-cta-row">
        <button class="btn-primary">EXPLORE MISSION</button>
        <button class="btn-secondary">LEARN MORE ↓</button>
      </div>
    </div>
    <div class="scroll-indicator">SCROLL TO EXPLORE ↓</div>
  </section>

  <!-- SECTION 2: EARTH FACTS -->
  <section id="facts">
    <div class="section-label">// PLANETARY DATA</div>
    <h2>Know Your Planet</h2>
    <div class="stats-row"><!-- 4 stat counters --></div>
    <div class="facts-grid"><!-- 6 glass cards --></div>
  </section>

  <!-- SECTION 3: MISSIONS TIMELINE -->
  <section id="timeline">
    <div class="section-label">// MISSION LOG</div>
    <h2>Humanity's Greatest Voyages</h2>
    <div class="timeline-container"><!-- 6 nodes --></div>
  </section>

  <!-- SECTION 4: SAVE EARTH CTA -->
  <section id="cta">
    <div class="cta-bg-mesh"></div>
    <div class="cta-content">
      <h2>The Mission Starts Here.</h2>
      <p><!-- Body text --></p>
      <div class="cta-stats-row"><!-- 3 stat badges --></div>
      <div class="cta-btn-row">
        <button class="btn-primary">TAKE ACTION</button>
        <button class="btn-secondary">SHARE THIS MISSION</button>
      </div>
    </div>
  </section>

  <!-- FOOTER -->
  <footer id="footer"><!-- Logo | Nav | Tech badge | Copyright --></footer>

  <!-- SCRIPTS (in this order!) -->
  <script src="https://cdn.jsdelivr.net/npm/three@0.161.0/build/three.min.js" defer></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.4/gsap.min.js" defer></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.4/ScrollTrigger.min.js" defer></script>
  <script src="js/earth.js" defer></script>
  <script src="js/stars.js" defer></script>
  <script src="js/animations.js" defer></script>
  <script src="js/parallax.js" defer></script>
  <script src="js/cursor.js" defer></script>
</body>
</html>
```

---

### STEP 2 — CSS VARIABLES FILE

Create `css/variables.css` first. Define every color, font size, spacing token as a CSS custom property. All other CSS files reference only these variables. This ensures global consistency and instant theme changes.

---

### STEP 3 — BUILD THE EARTH (earth.js)

Build the Three.js Earth first. It is the centerpiece. If it looks bad, nothing else matters.

1. Load textures from `/textures/` folder
2. Create sphere + cloud layer + atmosphere shader
3. Set up 3-point lighting (ambient + sun + rim)
4. Set up star field (BufferGeometry, 1500 points)
5. Write animation loop
6. Add mouse listener for tilt response
7. Add resize handler

Test at this stage: open browser, confirm Earth is visible, rotating, glowing, with stars. Get this right before moving on.

---

### STEP 4 — LAYOUT + DESIGN SYSTEM (CSS)

Apply the full design system. Priority order:
1. Variables file (tokens)
2. Base styles (body, html, typography)
3. Navbar
4. Hero section layout (position canvas + content overlay)
5. All section layouts
6. Cards, buttons, glassmorphism utilities

---

### STEP 5 — GSAP ANIMATIONS (animations.js)

Wire up in this order:
1. `gsap.registerPlugin(ScrollTrigger)` at top
2. Hero intro timeline (runs once on load)
3. ScrollTrigger for each section
4. Stat counter animation (custom, triggers once)
5. Timeline line draw animation
6. Card stagger animations

---

### STEP 6 — PARALLAX + CURSOR (parallax.js, cursor.js)

Add mouse event listeners. Keep parallax subtle — 5–20px movement max. Test on a real mouse, not a trackpad.

---

### STEP 7 — RESPONSIVE PASS

Open DevTools, resize to 375px, 768px, 1024px. Fix:
- Earth canvas size
- Font sizes
- Grid columns
- Hidden elements on mobile
- Parallax disable on touch

---

### STEP 8 — POLISH PASS (30 minutes before submission)

- Verify zero console errors
- Check all scroll animations trigger correctly
- Confirm CTA buttons work (scroll behavior)
- Test in Chrome, Safari, Firefox
- Run Lighthouse — target 90+ Performance score
- Take a screenshot for the thumbnail

---

### CHECKLIST BEFORE SUBMISSION

- [ ] 3D Earth rotating with glow
- [ ] Stars visible in background
- [ ] Mouse tilt works on Earth
- [ ] Hero intro animation plays correctly
- [ ] All 6 fact cards visible with hover effects
- [ ] Timeline renders with 6 missions
- [ ] Stats count up on scroll
- [ ] CTA section has animated background
- [ ] Footer complete
- [ ] Custom cursor visible (desktop)
- [ ] No layout breaks on mobile
- [ ] No console errors
- [ ] Page loads in < 3 seconds
- [ ] Submitted as a live URL or ZIP with textures included

---

> **Final Note to Builder:**
>
> The difference between a good competition entry and a winning one is **30 minutes of polish**. After you have everything working, spend 30 minutes making every transition slightly smoother, every shadow slightly more refined, every font slightly better spaced. That final hour of craft is what judges feel even when they can't name it.
>
> *Build something you'd be proud to show five years from now. Good luck.*

---

*TERRA NEXUS PRD v1.0 — Ready for Build*
