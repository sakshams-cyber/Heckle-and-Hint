{
  "brand": {
    "name": "Heckle & Hint",
    "personality": [
      "neo-brutalist neon bar signage",
      "gig-poster / ticket-stub energy",
      "scan-first from 10m (TV) + thumb-first (phones)",
      "comedian-forward: punchy, cheeky, bilingual"
    ],
    "non_negotiables": [
      "Use EXACT palette + Be Vietnam Pro only (400/600/800)",
      "Square corners everywhere (radius 0)",
      "2px borders + hard 4px black offset shadow on buttons",
      "Pressed state: shadow disappears + element translates 4px 4px",
      "Answer colors ALWAYS paired with shapes (triangle/diamond/circle/square)",
      "No stock photos / no people photos — use emoji scenes + simple vector shapes",
      "Mobile tap targets >=56px",
      "Motion 150–250ms; respect prefers-reduced-motion",
      "All interactive + key info elements MUST have data-testid"
    ]
  },

  "design_tokens": {
    "css_custom_properties": {
      "note": "Implement in /frontend/src/index.css :root and .dark (or just :root if always-dark). Keep shadcn variables but override to match palette. Radius must be 0.",
      "colors_hex": {
        "bg": "#0B0B12",
        "surface": "#16161F",
        "raised": "#1F1F2B",
        "text": "#F5F5F7",
        "muted": "#A0A0B2",
        "pink_primary": "#FF2E88",
        "yellow_laugh": "#FFE14D",
        "cyan_info": "#22D3EE",
        "lime_correct": "#A3E635",
        "red_wrong": "#F43F5E",
        "answer_red": "#E21B3C",
        "answer_blue": "#1368CE",
        "answer_yellow": "#D89E00",
        "answer_green": "#26890C",
        "black": "#000000"
      },
      "team_colors_hex": {
        "team_1": "#FF2E88",
        "team_2": "#22D3EE",
        "team_3": "#A3E635",
        "team_4": "#FFE14D",
        "team_5": "#F97316",
        "team_6": "#60A5FA",
        "team_7": "#C084FC",
        "team_8": "#34D399"
      },
      "core_tokens": {
        "--radius": "0px",
        "--border_w": "2px",
        "--shadow_offset": "4px",
        "--shadow_color": "#000000",
        "--focus_ring": "0 0 0 2px #0B0B12, 0 0 0 4px #22D3EE",
        "--tap_min_h": "56px",
        "--motion_fast": "150ms",
        "--motion": "200ms",
        "--motion_slow": "250ms"
      },
      "tailwind_recipes": {
        "app_shell": "min-h-dvh bg-[var(--hh-bg)] text-[var(--hh-text)] font-[\"Be Vietnam Pro\"]",
        "panel": "bg-[var(--hh-surface)] border-2 border-black",
        "panel_raised": "bg-[var(--hh-raised)] border-2 border-black",
        "neon_divider": "h-0.5 bg-black/80",
        "marquee_label": "uppercase tracking-[0.12em] text-xs text-[var(--hh-muted)]",
        "hard_shadow": "shadow-[4px_4px_0_#000]",
        "hard_shadow_press": "active:translate-x-[4px] active:translate-y-[4px] active:shadow-none",
        "focus": "focus-visible:outline-none focus-visible:ring-[var(--hh-focus)]",
        "tap": "min-h-[56px]"
      },
      "implementation_snippet": "/* Add these near :root in index.css */\n:root{\n  --hh-bg:#0B0B12;--hh-surface:#16161F;--hh-raised:#1F1F2B;\n  --hh-text:#F5F5F7;--hh-muted:#A0A0B2;\n  --hh-pink:#FF2E88;--hh-yellow:#FFE14D;--hh-cyan:#22D3EE;\n  --hh-lime:#A3E635;--hh-red:#F43F5E;\n  --hh-border:2px;--hh-radius:0px;\n  --hh-shadow:4px 4px 0 #000;\n  --hh-focus:0 0 0 2px #0B0B12,0 0 0 4px #22D3EE;\n}\n"
    }
  },

  "typography": {
    "font": {
      "family": "Be Vietnam Pro",
      "weights": [400, 600, 800],
      "usage": {
        "display": "800",
        "ui": "600",
        "body": "400"
      }
    },
    "scale": {
      "tv_question": "text-[56px] leading-[1.05] font-extrabold",
      "tv_option": "text-[36px] leading-[1.1] font-bold",
      "tv_room_code": "text-[120px] leading-none font-extrabold tracking-[0.06em]",
      "mobile_h1": "text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.05]",
      "mobile_h2": "text-base md:text-lg font-semibold",
      "body": "text-sm sm:text-base text-[var(--hh-text)]",
      "meta": "text-xs uppercase tracking-[0.14em] text-[var(--hh-muted)]"
    },
    "bilingual_rules": [
      "English default; show VI|EN toggle on every screen in the top bar.",
      "Keep strings short; prefer punchy clauses. Avoid long paragraphs.",
      "When showing both languages together: EN first, VI second in smaller muted line (or vice versa per product decision) — but never reduce contrast below AA.",
      "Vietnamese diacritics must remain crisp: avoid ultra-tight letter spacing on VI lines (tracking-normal)."
    ]
  },

  "signature_visual_motifs": {
    "motifs": [
      "Neon tube strokes: 2px borders + 1px inner highlight (use pseudo-element) on key panels",
      "Ticket-stub chips: perforation dots on the left edge for meta badges (round dots but container still square)",
      "Saigon sign stack: vertical left spine (cyan) + module blocks aligned to it",
      "Gig-poster type blocks: big uppercase labels with hard black shadow"
    ],
    "texture": {
      "rule": "No gradients. Use subtle noise overlay only (<=10% opacity) on backgrounds; never on text-heavy cards.",
      "css": "/* optional noise */\n.hh-noise{position:relative;}\n.hh-noise:before{content:\"\";position:absolute;inset:0;pointer-events:none;opacity:.06;mix-blend-mode:overlay;background-image:url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22120%22 height=%22120%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%222%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22120%22 height=%22120%22 filter=%22url(%23n)%22 opacity=%220.35%22/%3E%3C/svg%3E');}"
    }
  },

  "components": {
    "component_path": {
      "button": "/app/frontend/src/components/ui/button.jsx",
      "tabs": "/app/frontend/src/components/ui/tabs.jsx",
      "card": "/app/frontend/src/components/ui/card.jsx",
      "badge": "/app/frontend/src/components/ui/badge.jsx",
      "progress": "/app/frontend/src/components/ui/progress.jsx",
      "dialog": "/app/frontend/src/components/ui/dialog.jsx",
      "sheet": "/app/frontend/src/components/ui/sheet.jsx",
      "switch": "/app/frontend/src/components/ui/switch.jsx",
      "sonner_toast": "/app/frontend/src/components/ui/sonner.jsx",
      "scroll_area": "/app/frontend/src/components/ui/scroll-area.jsx",
      "separator": "/app/frontend/src/components/ui/separator.jsx",
      "table": "/app/frontend/src/components/ui/table.jsx",
      "tooltip": "/app/frontend/src/components/ui/tooltip.jsx"
    },
    "class_recipes": {
      "primary_button": "min-h-[56px] px-4 py-3 bg-[var(--hh-pink)] text-black font-extrabold border-2 border-black shadow-[4px_4px_0_#000] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none focus-visible:outline-none focus-visible:ring-[var(--hh-focus)]",
      "secondary_button": "min-h-[56px] px-4 py-3 bg-[var(--hh-raised)] text-[var(--hh-text)] font-bold border-2 border-black shadow-[4px_4px_0_#000] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none",
      "ghost_button": "min-h-[56px] px-3 py-3 bg-transparent text-[var(--hh-text)] border-2 border-black/70 hover:border-black shadow-[4px_4px_0_#000] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none",
      "top_bar": "sticky top-0 z-50 bg-[var(--hh-surface)] border-b-2 border-black",
      "top_bar_row": "h-14 flex items-center justify-between px-3 gap-2",
      "pill_counter": "px-2 py-1 bg-[var(--hh-raised)] border-2 border-black text-xs font-extrabold tracking-[0.12em]",
      "danger_blackout": "bg-black text-[var(--hh-yellow)] border-2 border-[var(--hh-yellow)] shadow-[4px_4px_0_#000]",
      "answer_quad_base": "relative min-h-[calc((100dvh-56px-72px)/2)] w-full border-2 border-black shadow-[4px_4px_0_#000] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none flex items-end p-4",
      "answer_label": "text-2xl font-extrabold leading-tight text-black drop-shadow-none",
      "shape_badge": "absolute top-3 left-3 w-10 h-10 border-2 border-black bg-black/10 flex items-center justify-center"
    },
    "answer_shape_mapping": [
      {"key":"A","shape":"triangle","color":"#E21B3C","icon":"Triangle"},
      {"key":"B","shape":"diamond","color":"#1368CE","icon":"Diamond"},
      {"key":"C","shape":"circle","color":"#D89E00","icon":"Circle"},
      {"key":"D","shape":"square","color":"#26890C","icon":"Square"}
    ],
    "icons": {
      "library": "lucide-react",
      "notes": [
        "Use lucide icons only (no emoji icons). Emoji allowed only as content (team emoji picker / scenes).",
        "Suggested: QrCode, Lock, Mic, Flame, Zap, EyeOff (blackout), Timer, Users, Trophy, ArrowRight, Dice5"
      ]
    }
  },

  "layouts": {
    "global": {
      "mobile_first": true,
      "grid": {
        "mobile": "single column; 12px outer padding; 12–16px gaps",
        "tv": "16:9 safe area; 64px outer padding; max width 1600px; keep key text centered vertically"
      },
      "language_toggle": {
        "placement": "top bar right",
        "ui": "two square buttons 'EN' 'VI' with 2px border; active filled cyan with black text",
        "data_testid": "language-toggle"
      }
    },

    "routes": {
      "/": {
        "purpose": "Landing: explain vibe + how to play + CTA to Host / Join",
        "structure": [
          "Hero: left-aligned marquee block; tagline + secondary; 2 CTAs",
          "How it works: 3 steps as ticket-stub cards",
          "House rules strip: sticky-ish banner",
          "Footer: minimal, no gradients"
        ],
        "hero_recipe": "min-h-dvh px-4 pt-10 pb-8 hh-noise bg-[var(--hh-bg)]",
        "cta": [
          {"label":"Host a night","testid":"landing-host-cta"},
          {"label":"Join a game","testid":"landing-join-cta"}
        ]
      },

      "/host": {
        "purpose": "Host setup: create room, set rounds, language default, house rules",
        "key_controls": [
          "Create room button (primary)",
          "Rounds/Timer sliders (shadcn slider)",
          "House rules textarea",
          "Sound/Blackout defaults"
        ],
        "layout": "Stacked panels with left cyan spine (2px) as visual anchor.",
        "testids": ["host-create-room-button","host-rounds-slider","host-timer-slider","host-house-rules-textarea"]
      },

      "/host/CODE?key=": {
        "purpose": "Comedian one-handed console",
        "must_have": [
          "Sticky top bar: phase, countdown, team count, BLACKOUT, house-rules line",
          "Bottom tab bar: RUN / RIFF RADAR / MORE",
          "Giant NEXT button bottom-right (thumb reach)",
          "Riff Radar private results before reveal"
        ],
        "top_bar": {
          "left": "Phase + Q# chip",
          "center": "Countdown big numerals",
          "right": "Teams chip + BLACKOUT button + EN/VI toggle",
          "house_rules_line": "single-line ticker under bar (truncate)"
        },
        "next_button_recipe": "fixed bottom-20 right-4 w-[min(220px,45vw)] min-h-[72px] bg-[var(--hh-yellow)] text-black font-extrabold border-2 border-black shadow-[4px_4px_0_#000] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none",
        "tabs": {
          "run": "Current question + controls",
          "riff_radar": "Bars per option + team names (private)",
          "more": "Pause, End game, Export, Settings"
        },
        "testids": [
          "host-next-button",
          "host-blackout-button",
          "host-tabs",
          "host-riff-radar-bars",
          "host-reveal-button"
        ]
      },

      "/screen/CODE": {
        "purpose": "Big screen 16:9 display readable from 10m",
        "states": {
          "lobby": [
            "Giant QR + 120px room code",
            "Team tile grid (8 columns max on large screens)",
            "Bottom ticker: bilingual jokes / house rules"
          ],
          "question": [
            "Question text >=56px",
            "Options >=36px with shape+color blocks",
            "Countdown bar top or ring right"
          ],
          "locked": ["Full-screen lock overlay + 'Answers locked'"],
          "reveal": [
            "Bars grow up from baseline (per option)",
            "Correct option pulses lime outline",
            "Then scoreboard top 5 with animated reorder"
          ],
          "paused": ["Blackout overlay with subtle neon outline + 'PAUSED'"],
          "fullscreen": ["Tap-to-fullscreen hint bottom-right"]
        },
        "tv_layout_recipe": "w-screen h-screen bg-[var(--hh-bg)] text-[var(--hh-text)] px-16 py-12",
        "testids": ["screen-room-code","screen-qr","screen-question","screen-options","screen-scoreboard"]
      },

      "/join/CODE": {
        "purpose": "Team join flow",
        "fields": [
          "Team name input + dice button",
          "24 emoji picker (grid)",
          "Fun fact (optional)",
          "Roast level: OFF / MILD / SPICY as 3 big square cards",
          "Mic-ready toggle",
          "Big JOIN button"
        ],
        "emoji_rule": "Emoji are content; keep UI chrome brutalist.",
        "testids": [
          "join-team-name-input",
          "join-random-name-button",
          "join-emoji-picker",
          "join-roast-level-off",
          "join-roast-level-mild",
          "join-roast-level-spicy",
          "join-mic-ready-toggle",
          "join-submit-button"
        ]
      },

      "/play/CODE": {
        "purpose": "Player answering + feedback",
        "states": {
          "lobby_wait": ["Team tile + emoji + waiting copy"],
          "answering": [
            "4 quadrant answer buttons fill screen",
            "Shrinking countdown bar (progress component)"
          ],
          "locked_in": ["Full-screen 'LOCKED IN' with team emoji stamp"],
          "reveal_correct": ["Full-screen lime panel + points/streak/rank"],
          "reveal_wrong": ["Full-screen red panel + correct answer shown"],
          "scoreboard": ["Rank list with reorder animation"]
        },
        "quadrants": {
          "layout": "2x2 grid; each quadrant uses its answer color + shape badge; text bottom-left",
          "min_height": "each >= 56px tap target; realistically half-screen"
        },
        "testids": [
          "play-answer-a",
          "play-answer-b",
          "play-answer-c",
          "play-answer-d",
          "play-countdown",
          "play-locked-in",
          "play-result-points",
          "play-rank"
        ]
      },

      "wrong_code": {
        "purpose": "Error state",
        "ui": "Big blunt message + retry input + scan QR again",
        "copy": {
          "en": "That code’s deader than my last callback.",
          "vi": "Mã này ‘tạch’ rồi — như cú joke vừa nãy."
        },
        "testids": ["wrong-code-message","wrong-code-retry-input","wrong-code-retry-button"]
      }
    }
  },

  "motion": {
    "principles": [
      "Everything feels like physical cards being slapped onto a table.",
      "150–250ms only; use ease-out; no floaty easing.",
      "Prefer translate/scale + opacity; avoid blur-heavy effects.",
      "Respect prefers-reduced-motion: disable bounce/confetti/reorder animations."
    ],
    "framer_motion_recipes": {
      "slide_in": "initial={{y:12, opacity:0}} animate={{y:0, opacity:1}} transition={{duration:0.2, ease:[0.2,0.8,0.2,1]}}",
      "tap_bounce": "whileTap={{scale:0.98}}",
      "bar_grow": "initial={{scaleY:0}} animate={{scaleY:1}} style={{originY:1}} transition={{duration:0.25}}",
      "correct_pulse": "animate={{boxShadow:[\"0 0 0 0 rgba(163,230,53,0)\",\"0 0 0 6px rgba(163,230,53,0.35)\",\"0 0 0 0 rgba(163,230,53,0)\"]}} transition={{duration:0.8, repeat:2}}"
    },
    "confetti": {
      "library": "canvas-confetti",
      "install": "npm i canvas-confetti",
      "usage": "Trigger only on big-screen reveal + player correct; keep burst short (<=900ms). Gate behind reduced motion."
    }
  },

  "data_testid_conventions": {
    "rules": [
      "kebab-case",
      "describe role not appearance",
      "apply to: buttons, links, inputs, toggles, tabs, key numbers (room code, countdown, score, rank), error messages"
    ],
    "examples": [
      "data-testid=\"host-next-button\"",
      "data-testid=\"screen-room-code\"",
      "data-testid=\"play-answer-a\"",
      "data-testid=\"language-toggle\""
    ]
  },

  "image_urls": {
    "rule": "No stock photos. Use emoji scenes + simple SVG patterns.",
    "assets": [
      {
        "category": "background-pattern",
        "description": "Inline SVG pattern: neon dots + ticket perforation (generate locally; no external URL).",
        "url": "data:svg (generate)"
      },
      {
        "category": "emoji-scenes",
        "description": "Use Unicode emoji as content: 🍻🎤😂🛵🌃🍜🎟️ (sparingly, as scene stamps).",
        "url": "n/a"
      }
    ]
  },

  "accessibility": {
    "wcag": [
      "AA contrast: text #F5F5F7 on #0B0B12/#16161F is OK; ensure muted text not used for critical info.",
      "Focus visible: use cyan ring token; never remove outlines without replacement.",
      "Touch: >=56px targets; avoid tiny icon-only buttons (add label or tooltip).",
      "Reduced motion: wrap framer-motion + confetti behind prefers-reduced-motion check."
    ]
  },

  "instructions_to_main_agent": [
    "Replace default shadcn light tokens in index.css with the provided --hh-* tokens; set --radius to 0.",
    "Update shadcn Button variants to enforce 2px border + hard offset shadow + pressed translation (no rounded corners).",
    "Build three shells: Player (mobile), Host console (mobile), Screen (16:9). Do NOT reuse the same layout across all.",
    "Implement answer quadrants as 2x2 grid with fixed shape badge + color mapping; never swap shapes/colors.",
    "Add EN/VI toggle component in top bar for every route; persist choice (localStorage).",
    "Ensure every interactive/key info element includes data-testid per conventions.",
    "Avoid gradients/glassmorphism/rounded SaaS cards. Use borders, hard shadows, neon outlines sparingly."
  ]
}

---

<General UI UX Design Guidelines>  
    - You must **not** apply universal transition. Eg: `transition: all`. This results in breaking transforms. Always add transitions for specific interactive elements like button, input excluding transforms
    - You must **not** center align the app container, ie do not add `.App { text-align: center; }` in the css file. This disrupts the human natural reading flow of text
   - NEVER: use AI assistant Emoji characters like`🤖🧠💭💡🔮🎯📚🎭🎬🎪🎉🎊🎁🎀🎂🍰🎈🎨🎰💰💵💳🏦💎🪙💸🤑📊📈📉💹🔢🏆🥇 etc for icons. Always use **FontAwesome cdn** or **lucid-react** library already installed in the package.json

 **GRADIENT RESTRICTION RULE**
NEVER use dark/saturated gradient combos (e.g., purple/pink) on any UI element.  Prohibited gradients: blue-500 to purple 600, purple 500 to pink-500, green-500 to blue-500, red to pink etc
NEVER use dark gradients for logo, testimonial, footer etc
NEVER let gradients cover more than 20% of the viewport.
NEVER apply gradients to text-heavy content or reading areas.
NEVER use gradients on small UI elements (<100px width).
NEVER stack multiple gradient layers in the same viewport.

**ENFORCEMENT RULE:**
    • Id gradient area exceeds 20% of viewport OR affects readability, **THEN** use solid colors

**How and where to use:**
   • Section backgrounds (not content backgrounds)
   • Hero section header content. Eg: dark to light to dark color
   • Decorative overlays and accent elements only
   • Hero section with 2-3 mild color
   • Gradients creation can be done for any angle say horizontal, vertical or diagonal

- For AI chat, voice application, **do not use purple color. Use color like light green, ocean blue, peach orange etc**

</Font Guidelines>

- Every interaction needs micro-animations - hover states, transitions, parallax effects, and entrance animations. Static = dead. 
   
- Use 2-3x more spacing than feels comfortable. Cramped designs look cheap.

- Subtle grain textures, noise overlays, custom cursors, selection states, and loading animations: separates good from extraordinary.
   
- Before generating UI, infer the visual style from the problem statement (palette, contrast, mood, motion) and immediately instantiate it by setting global design tokens (primary, secondary/accent, background, foreground, ring, state colors), rather than relying on any library defaults. Don't make the background dark as a default step, always understand problem first and define colors accordingly
    Eg: - if it implies playful/energetic, choose a colorful scheme
           - if it implies monochrome/minimal, choose a black–white/neutral scheme

**Component Reuse:**
	- Prioritize using pre-existing components from src/components/ui when applicable
	- Create new components that match the style and conventions of existing components when needed
	- Examine existing components to understand the project's component patterns before creating new ones

**IMPORTANT**: Do not use HTML based component like dropdown, calendar, toast etc. You **MUST** always use `/app/frontend/src/components/ui/ ` only as a primary components as these are modern and stylish component

**Best Practices:**
	- Use Shadcn/UI as the primary component library for consistency and accessibility
	- Import path: ./components/[component-name]

**Export Conventions:**
	- Components MUST use named exports (export const ComponentName = ...)
	- Pages MUST use default exports (export default function PageName() {...})

**Toasts:**
  - Use `sonner` for toasts"
  - Sonner component are located in `/app/src/components/ui/sonner.tsx`

Use 2–4 color gradients, subtle textures/noise overlays, or CSS-based noise to avoid flat visuals.
</General UI UX Design Guidelines>
