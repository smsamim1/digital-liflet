import { useCallback, useEffect, useRef, useState } from "react";

const C = { navy: "#0B2249", cobalt: "#1D5BD6", burg: "#6E143B", wa: "#25D366" };
const WA = "https://wa.me/8619811976744";
const wa = (t) => `${WA}?text=${encodeURIComponent(t)}`;

/* ---------- official data ---------- */
const TEAM = [
  {
    name: "Cardiovascular Medicine",
    sub: "Cath-Lab specialty",
    accent: "#1D5BD6",
    soft: "#EFF6FF",
    type: "pulse",
    d: "M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10zM6 12h3l1.5-2.5 3 5 1.5-2.5h3",
  },
  {
    name: "Ultra-sonography",
    sub: "Diagnostic imaging",
    accent: "#0D9488",
    soft: "#F0FDFA",
    type: "radar",
    d: "M4 9a8 8 0 0 1 16 0M7 12a5 5 0 0 1 10 0M10 15a2 2 0 0 1 4 0M12 18v3",
  },
  {
    name: "Dentistry",
    sub: "Oral & dental care",
    accent: "#6D28D9",
    soft: "#F5F3FF",
    type: "float",
    d: "M8 3C5.5 3 4 5 4 7.5c0 3 1.5 4 2 7 .4 2.5 1 6 2.5 6 1.4 0 1-4 3.5-4s2.1 4 3.5 4c1.5 0 2.1-3.5 2.5-6 .5-3 2-4 2-7C20 5 18.5 3 16 3c-1.6 0-2.5 1-4 1S9.6 3 8 3z",
  },
  {
    name: "Orthopedic Surgery",
    sub: "Bone & joint",
    accent: "#6E143B",
    soft: "#FDF2F8",
    type: "pulse",
    d: "M6.5 17.5l11-11M4.5 16a2 2 0 1 0 3.5 3.5M16 4.5a2 2 0 1 1 3.5 3.5M4.5 16A2 2 0 1 1 8 19.5M16 4.5A2 2 0 1 1 19.5 8",
  },
  {
    name: "General Practitioners",
    sub: "First-line care",
    accent: "#1D5BD6",
    soft: "#EFF6FF",
    type: "float",
    d: "M6 3v6a4 4 0 0 0 8 0V3M10 13v2a5 5 0 0 0 10 0v-2M20 9.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z",
  },
  {
    name: "Engineering professionals",
    sub: "Device & systems",
    accent: "#0B2249",
    soft: "#F1F5F9",
    type: "orbit",
    d: "M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1",
  },
];

const BRANDS = [
  { id: "medtech", src: "/logos/square-medtech.png", name: "SQUARE MEDTECH", role: "Core MedTech & R&D Hub", desc: "Parent organization uniting clinicians, researchers, and biomedical engineers to drive medical technology and clinical innovation." },
  { id: "medtrust", src: "/logos/square-medtrust.png", name: "SQUARE MEDTRUST", role: "International Patients & Doctors Care", desc: "Dedicated clinical subsidiary connecting international patients to premier hospitals in China and training visiting doctors.", primary: true },
  { id: "advisory", src: "/logos/square-advisory.png", name: "SQUARE ADVISORY", role: "Professional R & D Advisory", desc: "Specialized scientific guidance for clinical study protocols, regulatory compliance, and medical data management.", crop: true },
  { id: "jismt", src: "/logos/jismt.png", name: "JOURNAL OF INTERNATIONAL SQUARE MEDTECH", role: "International Multidisciplinary Journal", desc: "Peer-reviewed multidisciplinary journal advancing medical technology and clinical discoveries globally (www.jnlsmt.org)." },
  { id: "great", src: "/logos/great-square.png", name: "GREAT SQUARE", role: "Medical Product Sourcing", desc: "Reliable sourcing and branding of certified medical devices, diagnostic equipment, and hospital technologies." },
  { id: "edu", src: "/logos/square-edutrust.png", name: "SQUARE EDUTRUST", role: "International Education Consultation", desc: "Academic advisory and international education pathways for medical students and healthcare professionals.", crop: true },
];

const PHASES = [
  {
    title: "Clinical Evaluation",
    subtitle: "Expert case assessment before travel",
    hex: "#1D5BD6",
    lightHex: "#EFF6FF",
    borderTint: "#BFDBFE",
  },
  {
    title: "Treatment & Logistics Plan",
    subtitle: "Tailored protocols & coordination",
    hex: "#6D28D9",
    lightHex: "#F5F3FF",
    borderTint: "#DDD6FE",
  },
  {
    title: "Travel & On-Ground Care",
    subtitle: "Hospital & translation support in China",
    hex: "#0D9488",
    lightHex: "#F0FDFA",
    borderTint: "#99F6E4",
  },
];

const SERVICES = [
  // Stage 0: Clinical Evaluation (4)
  {
    phase: 0,
    name: "Second Medical Opinion",
    benefit: "Independent specialist review of your diagnosis and treatment options before making critical decisions.",
    icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4",
  },
  {
    phase: 0,
    name: "Multidisciplinary Team (MDT) Coordination",
    benefit: "Cross-specialty Chinese medical boards collaborate to design one unified, comprehensive care strategy.",
    icon: "M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 7a4 4 0 100 8 4 4 0 000-8zm14 14v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75",
  },
  {
    phase: 0,
    name: "International Physician Online Consultation",
    benefit: "Direct video consultation with leading Chinese consultants from the comfort of your home.",
    icon: "M23 7l-7 5 7 5V7zM14 5H3a2 2 0 00-2 2v10a2 2 0 002 2h11a2 2 0 002-2V7a2 2 0 00-2-2z",
  },
  {
    phase: 0,
    name: "MedTrust Team Quick Evaluation",
    benefit: "Rapid 48-hour preliminary clinical screening of your medical reports by our Shenzhen medical team.",
    icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
  },

  // Stage 1: Treatment & Logistics Plan (5)
  {
    phase: 1,
    name: "Treatment Customization",
    benefit: "Personalized clinical pathways tailored precisely to your medical history, condition, and recovery goals.",
    icon: "M4 21v-7m0-4V3m8 18v-9m0-4V3m8 18v-5m0-4V3M1 14h6m2-6h6m2 8h6",
  },
  {
    phase: 1,
    name: "Exclusive Treatment",
    benefit: "Priority access to advanced therapies, minimally invasive procedures, and specialized clinical centers.",
    icon: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
  },
  {
    phase: 1,
    name: "Hospital Referral & Treatment Coordination",
    benefit: "Direct placement with top-tier accredited hospitals and seamless admission scheduling.",
    icon: "M3 21h18M5 21V7l8-4v18M19 21V11l-6-4M9 9v.01M9 12v.01M9 15v.01M9 18v.01",
  },
  {
    phase: 1,
    name: "International Doctors Training Program",
    benefit: "Structured clinical observerships and specialist fellowships in China for your local treating physicians.",
    icon: "M22 10v6M2 10l10-5 10 5-10 5zM6 12v5c3 3 9 3 12 0v-5",
  },
  {
    phase: 1,
    name: "Medical Documentation & Administrative",
    benefit: "Complete handling of medical dossiers, hospital invitation letters, and clinical record organization.",
    icon: "M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8",
  },

  // Stage 2: Travel & On-Ground Care (4)
  {
    phase: 2,
    name: "International Medical Tourism",
    benefit: "Coordinated medical travel, accommodation, and hospital transfers designed around patient comfort.",
    icon: "M21 16v-2l-8-5V3.5a1.5 1.5 0 00-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z",
  },
  {
    phase: 2,
    name: "Patient Care Coordination In China",
    benefit: "Dedicated bilingual on-site coordinators accompanying you through diagnostics, procedures, and discharge.",
    icon: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z",
  },
  {
    phase: 2,
    name: "Emergency Medical Assistance",
    benefit: "24/7 rapid-response clinical support and urgent hospital escalation during your stay in China.",
    icon: "M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0zM12 9v4M12 17h.01",
  },
  {
    phase: 2,
    name: "Medical Language Translation Services",
    benefit: "Certified medical interpreters ensuring crystal-clear communication between you and your specialists.",
    icon: "M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2zM8 9h8M8 13h5",
  },
];

/* ---------- Procedural Acoustic Sound Engine (No Ocean Waves — Tactile Card Drops, Kalimba Bells & Harp Intervals) ---------- */
function useSoundEngine() {
  const [on, setOn] = useState(true);
  const ctxRef = useRef(null);
  const onRef = useRef(true);
  const heroPlayedRef = useRef(false);
  onRef.current = on;

  const ensureCtx = useCallback(() => {
    if (!ctxRef.current) {
      try {
        ctxRef.current = new (window.AudioContext || window.webkitAudioContext)();
      } catch {
        return null;
      }
    }
    if (ctxRef.current.state === "suspended") {
      ctxRef.current.resume().catch(() => {});
    }
    return ctxRef.current;
  }, []);

  /* 1. Mild Tactile Card-Landing Sound (Soft Paper Thud + Warm Marimba Note) */
  const playCardLand = useCallback(
    (idx = 0) => {
      if (!onRef.current) return;
      const c = ensureCtx();
      if (!c || c.state !== "running") return;

      const t = c.currentTime;
      const notes = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5]; // C5 Major Pentatonic
      const freq = notes[idx % notes.length];

      // Soft tactile card-on-surface thud
      const thud = c.createOscillator();
      const thudGain = c.createGain();
      thud.type = "sine";
      thud.frequency.setValueAtTime(175, t);
      thud.frequency.exponentialRampToValueAtTime(72, t + 0.055);
      thudGain.gain.setValueAtTime(0.0001, t);
      thudGain.gain.exponentialRampToValueAtTime(0.036, t + 0.008);
      thudGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.075);
      thud.connect(thudGain).connect(c.destination);
      thud.start(t);
      thud.stop(t + 0.085);

      // Warm marimba harmonic pluck
      const tone = c.createOscillator();
      const toneGain = c.createGain();
      tone.type = "triangle";
      tone.frequency.setValueAtTime(freq, t + 0.01);
      toneGain.gain.setValueAtTime(0.0001, t + 0.01);
      toneGain.gain.exponentialRampToValueAtTime(0.026, t + 0.022);
      toneGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.21);
      tone.connect(toneGain).connect(c.destination);
      tone.start(t + 0.01);
      tone.stop(t + 0.23);
    },
    [ensureCtx]
  );

  /* 2. Ascending Crystalline Bell Chime for 6 Subsidiary Logos */
  const playLogoReveal = useCallback(
    (idx = 0) => {
      if (!onRef.current) return;
      const c = ensureCtx();
      if (!c || c.state !== "running") return;

      const t = c.currentTime;
      const scale = [659.25, 739.99, 830.61, 987.77, 1108.73, 1318.51]; // E5 Major Pentatonic
      const f = scale[idx % scale.length];

      const osc1 = c.createOscillator();
      const osc2 = c.createOscillator();
      const g = c.createGain();

      osc1.type = "sine";
      osc1.frequency.setValueAtTime(f, t);

      osc2.type = "sine";
      osc2.frequency.setValueAtTime(f * 2, t); // Gentle octave shimmer

      const g2 = c.createGain();
      g2.gain.value = 0.18;

      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.032, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.34);

      osc1.connect(g);
      osc2.connect(g2).connect(g);
      g.connect(c.destination);

      osc1.start(t);
      osc2.start(t);
      osc1.stop(t + 0.36);
      osc2.stop(t + 0.36);
    },
    [ensureCtx]
  );

  /* 3. Refined Two-Note Harp/Celesta Section Transition Tone */
  const playSectionTransition = useCallback(
    (variant = 0) => {
      if (!onRef.current) return;
      const c = ensureCtx();
      if (!c || c.state !== "running") return;

      const t = c.currentTime;
      const intervals = [
        [392.0, 587.33],  // G4 -> D5
        [440.0, 659.25],  // A4 -> E5
        [523.25, 783.99], // C5 -> G5
        [392.0, 493.88],  // G4 -> B4
      ];
      const [f1, f2] = intervals[variant % intervals.length];

      [f1, f2].forEach((freq, i) => {
        const start = t + i * 0.075;
        const osc = c.createOscillator();
        const g = c.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, start);
        g.gain.setValueAtTime(0.0001, start);
        g.gain.exponentialRampToValueAtTime(0.025, start + 0.025);
        g.gain.exponentialRampToValueAtTime(0.0001, start + 0.46);
        osc.connect(g).connect(c.destination);
        osc.start(start);
        osc.stop(start + 0.48);
      });
    },
    [ensureCtx]
  );

  /* 4. Crisp Tactile Tap for Buttons & Service Cards */
  const playTap = useCallback(
    (pitchOffset = 0) => {
      if (!onRef.current) return;
      const c = ensureCtx();
      if (!c || c.state !== "running") return;

      const t = c.currentTime;
      const osc = c.createOscillator();
      const g = c.createGain();
      osc.type = "sine";
      const base = 740 + pitchOffset * 70;
      osc.frequency.setValueAtTime(base, t);
      osc.frequency.exponentialRampToValueAtTime(base * 1.25, t + 0.055);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.032, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
      osc.connect(g).connect(c.destination);
      osc.start(t);
      osc.stop(t + 0.18);
    },
    [ensureCtx]
  );

  /* Play initial 6-card landing cascade as soon as AudioContext is unlocked */
  const triggerInitialCascade = useCallback(() => {
    if (heroPlayedRef.current || !onRef.current) return;
    const c = ensureCtx();
    if (!c || c.state !== "running") return;
    heroPlayedRef.current = true;
    TEAM.forEach((_, idx) => {
      setTimeout(() => playCardLand(idx), 90 + idx * 125);
    });
  }, [ensureCtx, playCardLand]);

  useEffect(() => {
    // Attempt immediate playback if browser already allows audio
    ensureCtx();
    const initTimer = setTimeout(() => {
      if (ctxRef.current?.state === "running") {
        triggerInitialCascade();
      }
    }, 140);

    // Unlock audio on very first user touch/click/key and play the 6-card cascade
    const unlock = (e) => {
      const c = ensureCtx();
      if (!c) return;
      c.resume().then(() => {
        if (!heroPlayedRef.current) {
          triggerInitialCascade();
        } else if (e.target?.closest?.("button,a")) {
          playTap(0);
        }
      });
    };

    window.addEventListener("pointerdown", unlock);
    window.addEventListener("keydown", unlock);
    return () => {
      clearTimeout(initTimer);
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, [ensureCtx, triggerInitialCascade, playTap]);

  const toggleSound = () => {
    const next = !on;
    setOn(next);
    onRef.current = next;
    if (next) {
      const c = ensureCtx();
      if (c) {
        c.resume().then(() => {
          heroPlayedRef.current = true;
          TEAM.forEach((_, idx) => {
            setTimeout(() => playCardLand(idx), idx * 110);
          });
        });
      }
    }
  };

  return {
    soundOn: on,
    toggleSound,
    playCardLand,
    playLogoReveal,
    playSectionTransition,
    playTap,
  };
}

/* ---------- helpers & high-end vector graphics ---------- */
const Icon = ({ d, size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

function useInView(ref, threshold = 0.14, onEnter) {
  const [v, setV] = useState(false);
  const cbRef = useRef(onEnter);
  cbRef.current = onEnter;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setV(true);
          cbRef.current?.();
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, threshold]);
  return v;
}

function Logo({ b, className = "" }) {
  return b.crop ? (
    <div className={`relative h-9 sm:h-10 w-full overflow-hidden ${className}`}>
      <img src={b.src} alt={b.name} className="absolute left-0 top-1/2 w-full -translate-y-1/2 object-contain" />
    </div>
  ) : (
    <div className={`flex h-9 sm:h-10 w-full items-center ${className}`}>
      <img src={b.src} alt={b.name} className="max-h-full max-w-full object-contain" />
    </div>
  );
}

/* Clean Section Break ECG Divider */
function SectionPulseDivider() {
  return (
    <div className="relative flex h-8 w-full items-center justify-center bg-gradient-to-b from-white to-[#F8FAFC] overflow-hidden" aria-hidden="true">
      <svg viewBox="0 0 1000 40" preserveAspectRatio="none" className="h-full w-full">
        <line x1="0" y1="20" x2="1000" y2="20" stroke="#CBD5E1" strokeWidth="1" />
        <path
          d="M0,20 L420,20 L440,20 L452,6 L466,35 L480,4 L493,28 L504,20 L1000,20"
          fill="none"
          stroke="#1D5BD6"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="ecg-divider-pulse"
        />
      </svg>
    </div>
  );
}

/* Cross-Border Dhaka <-> Shenzhen Care Pathway Graphic */
function CrossBorderCareGraphic() {
  return (
    <svg viewBox="0 0 210 120" className="h-20 w-auto shrink-0 sm:h-24" aria-hidden="true">
      <defs>
        <linearGradient id="arcGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#25D366" />
        </linearGradient>
      </defs>
      <circle cx="105" cy="72" r="46" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
      <ellipse cx="105" cy="72" rx="22" ry="46" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
      <path d="M36 74 Q 105 14 174 74" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" strokeDasharray="3 3" />
      <path d="M36 74 Q 105 14 174 74" fill="none" stroke="url(#arcGrad)" strokeWidth="2.2" strokeLinecap="round" className="route-arc" />
      <circle cx="36" cy="74" r="5" fill="#38BDF8" />
      <circle cx="36" cy="74" r="10" fill="none" stroke="#38BDF8" strokeOpacity="0.45" className="animate-ping" />
      <rect x="10" y="86" width="52" height="18" rx="9" fill="rgba(255,255,255,0.14)" />
      <text x="36" y="98" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="800" fontFamily="Manrope, sans-serif">
        DHAKA
      </text>
      <circle cx="174" cy="74" r="5" fill="#25D366" />
      <rect x="140" y="86" width="66" height="18" rx="9" fill="rgba(37,211,102,0.22)" stroke="rgba(37,211,102,0.45)" strokeWidth="0.8" />
      <text x="173" y="98" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="800" fontFamily="Manrope, sans-serif">
        SHENZHEN
      </text>
      <circle cx="105" cy="43" r="11" fill="#0B2249" stroke="#38BDF8" strokeWidth="1.5" />
      <path d="M105 38v10M100 43h10" stroke="#25D366" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

/* Executive Clinical Fellowship & Global Medical Crest Graphic */
function FellowshipCrestGraphic() {
  return (
    <svg viewBox="0 0 180 140" className="h-22 w-auto shrink-0 sm:h-26" aria-hidden="true">
      <defs>
        <linearGradient id="crestRing" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.25" />
        </linearGradient>
      </defs>
      <circle cx="90" cy="70" r="58" fill="none" stroke="url(#crestRing)" strokeWidth="1.2" strokeDasharray="5 5" className="spin-crest" />
      <circle cx="90" cy="70" r="45" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
      <path d="M90 36l25 10v19c0 16-10.5 30-25 35-14.5-5-25-19-25-35V46l25-10z" fill="rgba(11,34,73,0.8)" stroke="#FDE68A" strokeWidth="1.6" />
      <path d="M90 54v23M78.5 65.5h23" stroke="#FFFFFF" strokeWidth="3.8" strokeLinecap="round" />
      <g className="float-gentle">
        <rect x="6" y="16" width="62" height="21" rx="10.5" fill="#FFFFFF" />
        <text x="37" y="29.5" textAnchor="middle" fill="#6E143B" fontSize="9.5" fontWeight="800" fontFamily="Manrope, sans-serif">
          7d – 1 Yr+
        </text>
      </g>
      <g className="float-gentle-delay">
        <rect x="108" y="104" width="66" height="21" rx="10.5" fill="#0B2249" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
        <text x="141" y="117.5" textAnchor="middle" fill="#FDE68A" fontSize="9" fontWeight="800" fontFamily="Manrope, sans-serif">
          CERTIFIED
        </text>
      </g>
    </svg>
  );
}

/* ---------- sections ---------- */
function Masthead({ playCardLand }) {
  const [activeTile, setActiveTile] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setActiveTile((prev) => (prev + 1) % TEAM.length);
    }, 2400);
    return () => clearInterval(t);
  }, []);

  return (
    <header className="relative overflow-hidden bg-white pb-8">
      {/* Executive Royal Navy & Cobalt Architectural Canopy (Replaces the 3-color line) */}
      <div className="relative overflow-hidden bg-gradient-to-br from-[#0B2249] via-[#102E63] to-[#1D5BD6] px-4 pb-16 pt-12 text-white sm:px-10 sm:pb-20 sm:pt-11">
        {/* Precision Geometric Medical Grid & Radar Rings */}
        <svg
          viewBox="0 0 1200 320"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
          aria-hidden="true"
        >
          <defs>
            <pattern id="medGrid" width="44" height="44" patternUnits="userSpaceOnUse">
              <path d="M 44 0 L 0 0 0 44" fill="none" stroke="#93C5FD" strokeWidth="0.7" />
            </pattern>
          </defs>
          <rect width="1200" height="320" fill="url(#medGrid)" />
          <circle cx="600" cy="145" r="170" fill="none" stroke="#38BDF8" strokeWidth="1.2" strokeDasharray="6 6" />
          <circle cx="600" cy="145" r="260" fill="none" stroke="#FFFFFF" strokeWidth="0.9" />
          <circle cx="600" cy="145" r="350" fill="none" stroke="#38BDF8" strokeWidth="0.7" strokeDasharray="3 8" />
        </svg>

        {/* Top Location & Brand Tag */}
        <div className="relative mx-auto flex max-w-4xl flex-col items-center text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-widest text-sky-200 backdrop-blur-xs sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#25D366] animate-ping" />
            Shenzhen • Dhaka • Global MedTech &amp; Healthcare
          </span>
        </div>

        {/* Smooth Curved Bottom Wave Cutout */}
        <svg
          viewBox="0 0 1200 90"
          preserveAspectRatio="none"
          className="pointer-events-none absolute bottom-0 left-0 h-10 w-full sm:h-14"
          aria-hidden="true"
        >
          <path d="M0,30 C320,95 880,95 1200,30 L1200,90 L0,90 Z" fill="#FFFFFF" />
        </svg>
      </div>

      {/* Elevated Porcelain Brand Medallion — Larger, Prominent, 100% Crisp Logo */}
      <div className="relative z-10 mx-auto -mt-12 flex max-w-3xl flex-col items-center px-4 sm:-mt-16">
        <div className="rounded-3xl border-2 border-[#DBEAFE] bg-white px-7 py-4 shadow-[0_20px_42px_-16px_rgba(11,34,73,0.3)] sm:px-10 sm:py-5">
          <img
            src="/logos/square-medtech.png"
            alt="SQUARE MEDTECH — Precision in every pulse"
            className="w-56 sm:w-72 md:w-80 object-contain"
          />
        </div>

        <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#1D5BD6]/25 bg-[#EFF6FF] px-3.5 py-1 text-[11px] font-extrabold tracking-wide text-[#1D5BD6] sm:text-xs">
          <span className="h-2 w-2 rounded-full bg-[#1D5BD6] animate-ping" />
          MULTIDISCIPLINARY MEDTECH &amp; CLINICAL TEAM
        </div>

        <p className="mx-auto mt-3.5 max-w-2xl text-center text-[15px] font-bold leading-relaxed text-[#0B2249] sm:text-lg">
          SQUARE MEDTECH team is a mixture of trained healthcare professionals with following backgrounds specialties for MedTech development:
        </p>
      </div>

      {/* 6 Specialties — Tactile Card-Landing Wave + Interactive Sound on Hover/Tap */}
      <ul className="relative mx-auto mt-6 grid max-w-4xl grid-cols-1 gap-2.5 px-4 sm:grid-cols-2 sm:gap-3 sm:px-10 lg:grid-cols-3">
        {TEAM.map((item, i) => {
          const isHighlighted = activeTile === i;
          return (
            <li
              key={item.name}
              className="card-land-drop"
              style={{ animationDelay: `${90 + i * 125}ms` }}
            >
              <button
                type="button"
                onMouseEnter={() => {
                  setActiveTile(i);
                  playCardLand(i);
                }}
                onClick={() => {
                  setActiveTile(i);
                  playCardLand(i);
                }}
                style={
                  isHighlighted
                    ? { borderColor: item.accent, boxShadow: `0 12px 24px -12px ${item.accent}55` }
                    : undefined
                }
                className={`touch-manipulation group relative flex w-full items-center gap-3 overflow-hidden rounded-2xl border border-[#CBD5E1] bg-white px-3.5 py-3 text-left transition-all duration-400 hover:-translate-y-0.5 sm:px-4 sm:py-3.5 ${
                  isHighlighted ? "-translate-y-0.5" : ""
                }`}
              >
                <div
                  style={{
                    backgroundColor: isHighlighted ? item.accent : item.soft,
                    color: isHighlighted ? "#FFFFFF" : item.accent,
                  }}
                  className="relative grid h-10 w-10 shrink-0 place-items-center rounded-xl transition-colors duration-400 sm:h-11 sm:w-11"
                >
                  {item.type === "radar" && (
                    <span
                      style={{ borderColor: item.accent }}
                      className={`absolute inset-0 rounded-xl border-2 ${isHighlighted ? "animate-ping opacity-45" : "opacity-0"}`}
                    />
                  )}
                  {item.type === "orbit" && (
                    <span
                      style={{ borderColor: isHighlighted ? "#FFFFFF" : item.accent }}
                      className="spin-center absolute inset-1.5 rounded-lg border border-dashed opacity-50"
                    />
                  )}
                  <Icon d={item.d} size={19} />
                </div>

                <div className="min-w-0 flex-1">
                  <span className="block text-sm font-extrabold leading-snug text-[#0B2249] sm:text-[15px]">
                    {item.name}
                  </span>
                  <div className="mt-0.5 flex items-center gap-1.5">
                    <span
                      style={{ backgroundColor: item.accent }}
                      className="h-1.5 w-1.5 rounded-full"
                    />
                    <span className="text-xs font-semibold text-[#334155]">{item.sub}</span>
                  </div>
                </div>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="relative mx-auto mt-6 max-w-3xl px-4 sm:px-10">
        <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC]/90 px-4 py-3.5 text-center sm:px-5 sm:py-4">
          <p className="text-xs font-medium leading-relaxed text-[#1E293B] sm:text-[15px]">
            Our team of experienced professionals brings together a wealth of knowledge and expertise in clinical research, regulatory affairs, data management, and patient care. We are committed to continuous learning and improvement, staying abreast of the latest advancements in medical research and technology.
          </p>
        </div>
      </div>
    </header>
  );
}

function MedicalEcosystem({ playLogoReveal, playSectionTransition, playTap }) {
  const ref = useRef(null);
  const seen = useInView(ref, 0.16, () => playSectionTransition(0));
  const [n, setN] = useState(0);
  const [sel, setSel] = useState(1);

  useEffect(() => {
    if (!seen) return;
    const t = setInterval(() => {
      setN((x) => {
        if (x >= 6) {
          clearInterval(t);
          return x;
        }
        playLogoReveal(x); // Play ascending crystalline bell for each subsidiary logo
        return x + 1;
      });
    }, 620);
    return () => clearInterval(t);
  }, [seen, playLogoReveal]);

  const b = BRANDS[sel];

  return (
    <section ref={ref} className="border-b border-[#CBD5E1]/70 bg-[#F8FAFC] px-4 py-9 sm:px-10 sm:py-11">
      <h2 className="mx-auto max-w-2xl text-center text-lg font-extrabold leading-snug text-[#0B2249] sm:text-2xl">
        SQUARE MEDTECH Provide Multidisciplinary Medical Ecosystem Service through its dedicated subsidiaries:
      </h2>

      <div className="mx-auto mt-6 flex max-w-5xl flex-col items-center gap-5 sm:mt-8 sm:gap-6 md:flex-row md:items-center">
        {/* Clockwise Medical Precision Pulse Dial */}
        <button
          onClick={() => {
            const next = n >= 6 ? 1 : n + 1;
            setN(next);
            playLogoReveal(next - 1);
          }}
          aria-label="Advance ecosystem dial"
          className="touch-manipulation group relative flex shrink-0 flex-col items-center focus-visible:outline-none"
        >
          <div className="relative grid h-28 w-28 place-items-center rounded-full bg-white shadow-[0_12px_30px_-12px_rgba(11,34,73,0.28)] ring-1 ring-[#CBD5E1] sm:h-36 sm:w-36">
            <svg viewBox="0 0 120 120" className="h-full w-full">
              <circle cx="60" cy="60" r="52" fill="none" stroke="#E2E8F0" strokeWidth="3.5" />
              <circle
                cx="60"
                cy="60"
                r="52"
                fill="none"
                stroke={C.cobalt}
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeDasharray="327"
                strokeDashoffset={327 - (327 * n) / 6}
                transform="rotate(-90 60 60)"
                style={{ transition: "stroke-dashoffset 600ms cubic-bezier(.22,1,.36,1)" }}
              />
              <g
                style={{
                  transform: `rotate(${n * 60}deg)`,
                  transformOrigin: "60px 60px",
                  transition: "transform 600ms cubic-bezier(.34,1.4,.64,1)",
                }}
              >
                {[0, 60, 120, 180, 240, 300].map((deg, idx) => (
                  <circle
                    key={deg}
                    cx={60 + 42 * Math.cos((deg * Math.PI) / 180)}
                    cy={60 + 42 * Math.sin((deg * Math.PI) / 180)}
                    r={idx === 0 ? "4.5" : "2.5"}
                    fill={idx === 0 ? C.burg : "#64748B"}
                  />
                ))}
                <polygon points="60,11 56,19 64,19" fill={C.burg} />
              </g>
              <circle cx="60" cy="60" r="24" fill={C.navy} />
              <path d="M60 49v22M49 60h22" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" opacity="0.22" />
              <path
                d="M44 60h7l3-7 5 14 4-7h13"
                fill="none"
                stroke="#38BDF8"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <span className="mt-2 text-xs font-extrabold text-[#1D5BD6] group-hover:underline">
            {n >= 6 ? "Replay Ecosystem" : `Step ${n}/6 • Tap to advance`}
          </span>
        </button>

        {/* 6 Subsidiary Brand Cards */}
        <div className="w-full flex-1">
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3 lg:grid-cols-3">
            {BRANDS.map((x, i) => {
              const shown = i < n;
              const active = sel === i;
              return (
                <button
                  key={x.id}
                  onClick={() => {
                    setSel(i);
                    playLogoReveal(i);
                  }}
                  aria-pressed={active}
                  className={`touch-manipulation relative flex flex-col justify-between rounded-2xl border bg-white p-3 text-left transition-all duration-300 sm:p-3.5 ${
                    active
                      ? "border-[#1D5BD6] ring-2 ring-[#1D5BD6]/25 shadow-[0_10px_24px_-12px_rgba(29,91,214,0.4)]"
                      : "border-[#CBD5E1] hover:border-[#1D5BD6]"
                  }`}
                  style={{
                    opacity: shown ? 1 : 0,
                    transform: shown ? "translateX(0) scale(1)" : "translateX(-18px) scale(0.95)",
                    pointerEvents: shown ? "auto" : "none",
                    transition: "opacity 500ms ease, transform 600ms cubic-bezier(.22,1.25,.36,1), border-color 250ms, box-shadow 250ms",
                  }}
                >
                  <Logo b={x} />
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#1E293B]">{x.role}</span>
                    {x.primary && (
                      <span className="shrink-0 rounded-full bg-[#6E143B] px-2 py-0.5 text-[10px] font-bold text-white">
                        Clinical Wing
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          <div key={b.id} className="wave-card-enter mt-3.5 flex flex-col justify-between gap-2 rounded-2xl bg-[#0B2249] px-4 py-3.5 text-white sm:mt-4 sm:flex-row sm:items-center sm:px-5 sm:py-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-sm font-extrabold tracking-wide text-white sm:text-base">{b.name}</h3>
                <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-bold text-sky-200">{b.role}</span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-100 sm:text-sm">{b.desc}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Medtrust({ onCare, playSectionTransition, playTap }) {
  const ref = useRef(null);
  useInView(ref, 0.16, () => playSectionTransition(1));
  const [open, setOpen] = useState(false);

  return (
    <section ref={ref} className="px-4 py-9 sm:px-10 sm:py-11">
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-col items-center text-center">
          <img
            src="/logos/square-medtrust.png"
            alt="SQUARE MEDTRUST — Precision in every step of care"
            className="w-44 sm:w-56 object-contain"
          />
          <p className="mt-3.5 max-w-xl text-[15px] font-extrabold leading-snug text-[#0B2249] sm:text-lg">
            SQUARE MEDTRUST — A Patients &amp; Doctors Centric Dedicated Subsidiary Of SQUARE MEDTECH For:
          </p>
        </div>

        <div className="mt-6 grid gap-4 sm:mt-7 md:grid-cols-2">
          {/* Card 01: International Patients Care */}
          <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-[#0B2249] via-[#102E63] to-[#1D5BD6] p-5 text-white shadow-[0_18px_38px_-16px_rgba(11,34,73,0.45)] transition-transform duration-300 hover:-translate-y-1 sm:p-7">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-sky-200">
                <span className="h-1.5 w-1.5 rounded-full bg-[#25D366] animate-ping" />
                01 • Primary Clinical Focus
              </span>
              <h3 className="mt-2.5 text-lg font-extrabold sm:mt-3 sm:text-2xl">International Patients Care</h3>

              <div className="mt-2.5 flex flex-col items-center justify-between gap-3 sm:mt-3 sm:flex-row">
                <p className="text-xs leading-relaxed text-slate-100 sm:text-sm">
                  Thirteen integrated medical services guiding patients seamlessly from initial second opinion to hospital treatment and recovery in China.
                </p>
                <CrossBorderCareGraphic />
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between gap-3 pt-1 sm:mt-5 sm:pt-2">
              <button
                onClick={() => {
                  playTap(2);
                  onCare();
                }}
                className="touch-manipulation inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-extrabold text-[#0B2249] shadow-md transition hover:bg-sky-50 sm:w-auto sm:text-sm"
              >
                Explore 13 Care Services
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M12 5v14M5 12l7 7 7-7" />
                </svg>
              </button>
            </div>
          </div>

          {/* Card 02: International Doctors Training */}
          <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-[#4A0D27] via-[#6E143B] to-[#8F1D4E] p-5 text-white shadow-[0_18px_38px_-16px_rgba(110,20,59,0.45)] transition-transform duration-300 hover:-translate-y-1 sm:p-7">
            <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center sm:gap-4">
              <div className="flex-1">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-amber-200">
                  02 • Clinical Fellowship
                </span>
                <h3 className="mt-2.5 text-lg font-extrabold sm:mt-3 sm:text-2xl">International Doctors Training</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-100 sm:mt-2 sm:text-sm">
                  Hands-on hospital observerships &amp; specialty fellowships in China for physicians.
                </p>
              </div>
              <div className="shrink-0 self-center">
                <FellowshipCrestGraphic />
              </div>
            </div>

            <div className="mt-4">
              <button
                onClick={() => {
                  playTap(1);
                  setOpen(!open);
                }}
                aria-expanded={open}
                className="touch-manipulation inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/40 bg-white/15 px-4 py-2 text-xs font-extrabold text-white transition hover:bg-white hover:text-[#6E143B] sm:w-auto"
              >
                {open ? "Hide program overview" : "View program overview"}
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  style={{ transform: open ? "rotate(180deg)" : "none", transition: "transform 300ms" }}
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>

              <div className="grid transition-[grid-template-rows] duration-500" style={{ gridTemplateRows: open ? "1fr" : "0fr" }}>
                <div className="overflow-hidden">
                  <p className="mt-3 border-t border-white/20 pt-2.5 text-xs leading-relaxed text-white sm:mt-3.5 sm:pt-3 sm:text-sm">
                    Structured short-term observerships (7–14 days) and advanced specialist fellowships (1 month to 1+ year) at leading Chinese hospitals, complete with official clinical certification for home-country practice.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CareShowcase({ innerRef, playSectionTransition, playTap }) {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, 0.1, () => playSectionTransition(2));
  const [activeIdx, setActiveIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!inView || !autoPlay) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % SERVICES.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [inView, autoPlay]);

  const currentService = SERVICES[activeIdx];
  const currentPhaseIdx = currentService.phase;
  const activeTheme = PHASES[currentPhaseIdx];

  const handleSelectService = (idx) => {
    setActiveIdx(idx);
    setAutoPlay(false);
    playTap(SERVICES[idx].phase);
  };

  const handleSelectPhase = (pIdx) => {
    const firstInPhase = SERVICES.findIndex((s) => s.phase === pIdx);
    if (firstInPhase !== -1) {
      setActiveIdx(firstInPhase);
      setAutoPlay(false);
      playTap(pIdx);
    }
  };

  return (
    <section
      ref={(el) => {
        sectionRef.current = el;
        if (innerRef) innerRef.current = el;
      }}
      className="relative border-t border-[#CBD5E1]/70 bg-gradient-to-b from-[#F8FAFC] via-white to-[#F1F5F9] px-3.5 py-6 sm:px-8 sm:py-7"
      style={{ scrollMarginTop: 8 }}
    >
      <div className="mx-auto max-w-5xl">
        {/* Compact Flagship Section Header */}
        <div className="flex flex-col items-center text-center">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0B2249]/15 bg-white px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-widest text-[#0B2249] shadow-2xs">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1D5BD6]" />
              Core Clinical Pathway • 13 Specialized Services
            </span>
            <button
              onClick={() => {
                setAutoPlay(!autoPlay);
                playTap(1);
              }}
              className="touch-manipulation inline-flex items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white px-2.5 py-0.5 text-[10px] font-extrabold text-[#0B2249] shadow-2xs transition hover:border-[#1D5BD6]"
            >
              <span className={`h-1.5 w-1.5 rounded-full ${autoPlay ? "bg-[#25D366] animate-pulse" : "bg-slate-400"}`} />
              {autoPlay ? "Auto-Flow Active" : "Resume Auto-Flow"}
            </button>
          </div>

          <h2 className="mt-1.5 bg-gradient-to-r from-[#0B2249] via-[#1D5BD6] to-[#0D9488] bg-clip-text text-xl font-extrabold tracking-tight text-transparent sm:text-3xl">
            International Patients Care
          </h2>

          <div className="mt-1.5 flex items-center gap-1.5" aria-hidden="true">
            <span className="h-1 w-7 rounded-full bg-[#1D5BD6]" />
            <span className="h-1 w-7 rounded-full bg-[#6D28D9]" />
            <span className="h-1 w-7 rounded-full bg-[#0D9488]" />
          </div>
        </div>

        {/* Ultra-Slim Sticky Spotlight Card */}
        <div
          style={{ borderColor: activeTheme.borderTint }}
          className="sticky top-2 z-20 mt-3.5 overflow-hidden rounded-2xl border-2 bg-white/98 shadow-[0_12px_28px_-14px_rgba(11,34,73,0.22)] backdrop-blur-md lg:static"
        >
          <div
            style={{ backgroundColor: activeTheme.hex }}
            className="absolute inset-y-0 left-0 w-1.5 transition-colors duration-400"
          />

          <div
            key={currentService.name}
            className="relative flex flex-col justify-between gap-2.5 px-3.5 py-2.5 sm:flex-row sm:items-center sm:gap-4 sm:px-5 sm:py-3"
          >
            <div className="flex items-start gap-3 sm:items-center">
              <div
                style={{ backgroundColor: activeTheme.hex }}
                className="wave-step-1 relative mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl text-white shadow-sm sm:mt-0 sm:h-10 sm:w-10"
              >
                <span className="water-ripple-ring" style={{ borderColor: activeTheme.hex }} />
                <Icon d={currentService.icon} size={18} />
              </div>

              <div className="min-w-0 flex-1">
                <div className="wave-step-1 flex flex-wrap items-center gap-1.5">
                  <span
                    style={{
                      backgroundColor: activeTheme.lightHex,
                      color: activeTheme.hex,
                      borderColor: activeTheme.borderTint,
                    }}
                    className="rounded-md border px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide"
                  >
                    Stage 0{currentPhaseIdx + 1} • {activeTheme.title}
                  </span>
                  <span className="text-[11px] font-extrabold text-[#334155]">
                    {String(activeIdx + 1).padStart(2, "0")}/13
                  </span>
                </div>

                <h3 className="wave-step-2 mt-0.5 text-sm font-extrabold leading-snug text-[#0B2249] sm:text-[15px]">
                  {currentService.name}
                </h3>

                <p className="wave-step-3 mt-0.5 line-clamp-2 text-xs font-medium leading-snug text-[#1E293B] sm:line-clamp-none">
                  {currentService.benefit}
                </p>
              </div>
            </div>

            <div className="wave-step-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-2 sm:border-none sm:pt-0">
              <div className="flex items-center gap-1 lg:hidden">
                {PHASES.map((p, idx) => (
                  <button
                    key={p.title}
                    onClick={() => handleSelectPhase(idx)}
                    style={
                      currentPhaseIdx === idx
                        ? { backgroundColor: p.hex, color: "#FFFFFF" }
                        : { backgroundColor: p.lightHex, color: p.hex }
                    }
                    className="touch-manipulation rounded-full px-2 py-0.5 text-[10px] font-extrabold transition"
                  >
                    S0{idx + 1}
                  </button>
                ))}
              </div>

              <a
                href={wa(`Hello SQUARE MEDTRUST, I would like to inquire about: ${currentService.name}.`)}
                target="_blank"
                rel="noreferrer"
                style={{ backgroundColor: activeTheme.hex }}
                className="touch-manipulation ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-extrabold text-white shadow-xs transition hover:brightness-110"
              >
                Inquire
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>

          <div className="relative h-1.5 w-full overflow-hidden bg-[#F8FAFC]" aria-hidden="true">
            <svg viewBox="0 0 1200 24" preserveAspectRatio="none" className="h-full w-full">
              <path
                d="M0,12 C300,24 600,0 900,14 C1050,20 1140,10 1200,8 L1200,24 L0,24 Z"
                fill={activeTheme.hex}
                fillOpacity="0.3"
                className="wave-layer-1"
              />
            </svg>
          </div>
        </div>

        {/* 3 Stage Columns */}
        <div className="mt-3.5 grid grid-cols-1 gap-3 lg:grid-cols-3">
          {PHASES.map((phase, pIdx) => {
            const isStageActive = currentPhaseIdx === pIdx;
            const stageServices = SERVICES.map((s, globalIdx) => ({ ...s, globalIdx })).filter(
              (s) => s.phase === pIdx
            );

            return (
              <div
                key={phase.title}
                style={{
                  borderColor: isStageActive ? phase.hex : phase.borderTint,
                  backgroundColor: isStageActive ? phase.lightHex : "#FFFFFF",
                }}
                className={`flex flex-col rounded-2xl border p-2.5 transition-all duration-500 ${
                  isStageActive ? "shadow-[0_10px_24px_-14px_rgba(11,34,73,0.2)]" : ""
                }`}
              >
                <button
                  onClick={() => handleSelectPhase(pIdx)}
                  style={
                    isStageActive
                      ? { backgroundColor: phase.hex, borderColor: phase.hex }
                      : { backgroundColor: phase.lightHex, borderColor: phase.borderTint }
                  }
                  className={`touch-manipulation w-full rounded-xl border px-3 py-2 text-left transition-all duration-400 ${
                    isStageActive ? "text-white shadow-xs" : "text-[#0B2249] hover:brightness-97"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: isStageActive ? "#FFFFFF" : phase.hex }}
                      />
                      <span style={{ color: isStageActive ? "#FFFFFF" : phase.hex }}>
                        Stage 0{pIdx + 1}
                      </span>
                    </span>
                    {isStageActive && <span className="h-1.5 w-1.5 rounded-full bg-white animate-ping" />}
                  </div>
                  <div className="mt-0.5 text-[13px] font-extrabold leading-tight sm:text-sm">{phase.title}</div>
                  <div className={`text-[11px] font-medium leading-tight ${isStageActive ? "text-white/95" : "text-[#334155]"}`}>
                    {phase.subtitle}
                  </div>
                </button>

                <div className="mt-2 flex flex-col gap-1.5">
                  {stageServices.map((srv, localIdx) => {
                    const isSelected = activeIdx === srv.globalIdx;
                    const dropletDelay = pIdx * 120 + localIdx * 95;

                    return (
                      <button
                        key={srv.name}
                        onClick={() => handleSelectService(srv.globalIdx)}
                        style={{
                          animationDelay: inView ? `${dropletDelay}ms` : "0ms",
                          ...(isSelected
                            ? {
                                backgroundColor: phase.hex,
                                borderColor: phase.hex,
                                boxShadow: `0 6px 14px -6px ${phase.hex}AA`,
                              }
                            : { borderColor: "#CBD5E1" }),
                        }}
                        className={`${inView ? "droplet-cascade" : "opacity-0"} touch-manipulation group relative flex min-h-[42px] items-center gap-2.5 overflow-hidden rounded-xl border bg-white px-2.5 py-1.5 text-left transition-all duration-300 ${
                          isSelected
                            ? "text-white"
                            : "text-[#0B2249] hover:border-[#0B2249]/40 hover:shadow-2xs"
                        }`}
                      >
                        <span
                          style={
                            isSelected
                              ? { backgroundColor: "rgba(255,255,255,0.22)", color: "#FFFFFF" }
                              : { backgroundColor: phase.lightHex, color: phase.hex }
                          }
                          className="relative grid h-7 w-7 shrink-0 place-items-center rounded-lg transition-colors"
                        >
                          <Icon d={srv.icon} size={15} />
                        </span>
                        <span
                          className={`text-xs font-extrabold leading-snug ${
                            isSelected ? "text-white" : "text-[#0B2249]"
                          }`}
                        >
                          {srv.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function WaGlyph({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.6.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.4.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z" />
    </svg>
  );
}

function Footer({ playSectionTransition }) {
  const ref = useRef(null);
  const seen = useInView(ref, 0.12, () => playSectionTransition(3));

  return (
    <footer ref={ref} className="relative overflow-hidden bg-[#0B2249] px-5 pb-20 pt-10 text-white sm:px-10 sm:py-11">
      <svg
        viewBox="0 0 1200 320"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-15"
        aria-hidden="true"
      >
        <path d="M0,160 C320,260 580,40 1200,180 L1200,320 L0,320 Z" fill="#1D5BD6" />
        <path d="M0,220 C420,100 780,290 1200,140 L1200,320 L0,320 Z" fill="#38BDF8" opacity="0.5" />
      </svg>

      <div className="relative mx-auto max-w-5xl">
        <div className="grid gap-6 sm:gap-8 md:grid-cols-[1fr_1.1fr_1.1fr]">
          <div className={seen ? "wave-up" : "opacity-0"} style={{ animationDelay: "0ms" }}>
            <p className="text-xs font-extrabold uppercase tracking-wider text-sky-300">
              SQUARE MEDICAL TECHNOLOGY (SHENZHEN) CO., LTD
            </p>
            <p className="mt-2 text-xs font-medium leading-relaxed text-slate-100 sm:mt-2.5 sm:text-sm">
              Bridging global medical innovation, clinical research, and personalized international patient care between China and Bangladesh.
            </p>
          </div>

          <address
            className={`not-italic ${seen ? "wave-up" : "opacity-0"}`}
            style={{ animationDelay: "140ms" }}
          >
            <h3 className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-sky-300">
              <span className="h-2 w-2 rounded-full bg-[#25D366]" />
              China Headquarters
            </h3>
            <p className="mt-2 text-xs font-medium leading-relaxed text-white sm:mt-2.5 sm:text-sm">
              436, Building D, No. 48 Gaofu Center, Gonghe Industrial Road, Bao'an, Shenzhen, Guangdong, China. ZIP Code: 518000.
            </p>
          </address>

          <address
            className={`not-italic ${seen ? "wave-up" : "opacity-0"}`}
            style={{ animationDelay: "280ms" }}
          >
            <h3 className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-sky-300">
              <span className="h-2 w-2 rounded-full bg-[#25D366]" />
              Dhaka Office
            </h3>
            <p className="mt-2 text-xs font-medium leading-relaxed text-white sm:mt-2.5 sm:text-sm">
              Room No: 4, Level 11, Medona Tower, 28 Mohakhali C/A, Dhaka, Bangladesh, Postal Code: 1213.
            </p>
          </address>
        </div>

        <div
          className={`mt-7 flex flex-col justify-between gap-3.5 border-t border-white/20 pt-5 text-xs text-white sm:mt-8 sm:flex-row sm:items-center sm:gap-4 sm:pt-6 ${
            seen ? "wave-up" : "opacity-0"
          }`}
          style={{ animationDelay: "400ms" }}
        >
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>
              Phone:{" "}
              <a href="tel:+8619811976744" className="font-extrabold text-white hover:text-sky-300">
                +86 19811976744
              </a>
            </span>
            <span>
              E-mail:{" "}
              <a href="mailto:product@squaremedtech.com" className="font-extrabold text-white hover:text-sky-300">
                product@squaremedtech.com
              </a>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 sm:gap-x-3">
            {[
              ["www.squaremedtech.com", "https://www.squaremedtech.com"],
              ["www.squaremedtrust.com", "https://www.squaremedtrust.com"],
              ["www.jnlsmt.org", "https://www.jnlsmt.org"],
            ].map(([label, href], i) => (
              <span key={label} className="flex items-center gap-2.5 sm:gap-3">
                {i > 0 && <span className="text-white/35">|</span>}
                <a href={href} target="_blank" rel="noreferrer" className="font-bold text-sky-200 hover:text-white hover:underline">
                  {label}
                </a>
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ---------- main leaflet ---------- */
export default function SquareMedtrustQR() {
  const {
    soundOn,
    toggleSound,
    playCardLand,
    playLogoReveal,
    playSectionTransition,
    playTap,
  } = useSoundEngine();
  const careRef = useRef(null);

  return (
    <div
      className="min-h-screen overflow-x-hidden bg-[#EEF3F9] px-0 py-0 text-[#0B2249] sm:px-5 sm:py-8"
      style={{ fontFamily: "'Manrope', system-ui, sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap');
        
        /* Tactile Card-Landing Drop on First Page */
        @keyframes cardLandDrop {
          0% {
            opacity: 0;
            transform: translateY(-22px) scale(1.04);
          }
          65% {
            opacity: 1;
            transform: translateY(3px) scale(0.99);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .card-land-drop {
          opacity: 0;
          animation: cardLandDrop 580ms cubic-bezier(0.22, 1.35, 0.36, 1) forwards;
        }

        @keyframes dropletCascade {
          0% {
            opacity: 0;
            transform: translateY(-18px) scale(0.9, 1.08);
          }
          55% {
            opacity: 1;
            transform: translateY(3px) scale(1.02, 0.98);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1, 1);
          }
        }
        .droplet-cascade {
          opacity: 0;
          animation: dropletCascade 680ms cubic-bezier(0.22, 1.25, 0.36, 1) forwards;
        }

        @keyframes rollingWaveItem {
          0% {
            opacity: 0;
            transform: translateY(12px) translateX(-6px);
          }
          65% {
            opacity: 1;
            transform: translateY(-1px) translateX(1px);
          }
          100% {
            opacity: 1;
            transform: translateY(0) translateX(0);
          }
        }
        .wave-step-1 { opacity: 0; animation: rollingWaveItem 480ms cubic-bezier(0.22, 1.25, 0.36, 1) 0ms forwards; }
        .wave-step-2 { opacity: 0; animation: rollingWaveItem 480ms cubic-bezier(0.22, 1.25, 0.36, 1) 65ms forwards; }
        .wave-step-3 { opacity: 0; animation: rollingWaveItem 480ms cubic-bezier(0.22, 1.25, 0.36, 1) 130ms forwards; }
        .wave-step-4 { opacity: 0; animation: rollingWaveItem 480ms cubic-bezier(0.22, 1.25, 0.36, 1) 195ms forwards; }

        @keyframes waveLayerFlow {
          0%, 100% { transform: translateX(0px) scaleY(1); }
          50% { transform: translateX(-16px) scaleY(1.12); }
        }
        .wave-layer-1 { animation: waveLayerFlow 4.5s ease-in-out infinite; }

        @keyframes rippleExpand {
          0% { transform: scale(0.9); opacity: 0.65; }
          100% { transform: scale(1.65); opacity: 0; }
        }
        .water-ripple-ring {
          position: absolute;
          inset: 0;
          border-radius: 0.75rem;
          border: 2px solid #1D5BD6;
          animation: rippleExpand 1.4s cubic-bezier(0.16, 1, 0.3, 1) infinite;
        }

        @keyframes ecgDivider {
          0% { stroke-dashoffset: 1000; }
          100% { stroke-dashoffset: 0; }
        }
        .ecg-divider-pulse {
          stroke-dasharray: 180 820;
          animation: ecgDivider 3.5s linear infinite;
        }

        @keyframes routeArcFlow {
          0% { stroke-dashoffset: 180; }
          100% { stroke-dashoffset: 0; }
        }
        .route-arc {
          stroke-dasharray: 180;
          animation: routeArcFlow 2.8s ease-in-out infinite;
        }

        @keyframes waveUp {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .wave-up {
          opacity: 0;
          animation: waveUp 700ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        @keyframes waveCardEnter {
          from { opacity: 0; transform: translateX(-12px); }
          to { opacity: 1; transform: translateX(0); }
        }
        .wave-card-enter {
          animation: waveCardEnter 420ms cubic-bezier(0.22, 1.25, 0.36, 1) forwards;
        }

        @keyframes spinCrest { to { transform: rotate(360deg); } }
        .spin-crest { transform-origin: 90px 70px; animation: spinCrest 26s linear infinite; }

        @keyframes spinCenter { to { transform: rotate(360deg); } }
        .spin-center { transform-origin: center; animation: spinCenter 14s linear infinite; }

        @keyframes floatGentle {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-4px); }
        }
        .float-gentle { animation: floatGentle 3.4s ease-in-out infinite; }
        .float-gentle-delay { animation: floatGentle 3.4s ease-in-out 1.4s infinite; }
      `}</style>

      {/* Mobile-Safe Sound Toggle Pill */}
      <button
        onClick={toggleSound}
        aria-pressed={soundOn}
        className="touch-manipulation fixed right-3 top-3 z-30 inline-flex items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white/95 px-3 py-1.5 text-[11px] font-extrabold text-[#0B2249] shadow-md backdrop-blur transition hover:border-[#1D5BD6] sm:right-5 sm:top-5 sm:px-3.5 sm:text-xs"
      >
        <span className={`h-2 w-2 rounded-full ${soundOn ? "bg-[#25D366] animate-pulse" : "bg-slate-400"}`} />
        Sound {soundOn ? "ON" : "OFF"}
      </button>

      <main className="mx-auto max-w-5xl bg-white sm:overflow-hidden sm:rounded-3xl sm:shadow-[0_28px_60px_-28px_rgba(11,34,73,0.3)]">
        <Masthead playCardLand={playCardLand} />
        <SectionPulseDivider />
        <MedicalEcosystem
          playLogoReveal={playLogoReveal}
          playSectionTransition={playSectionTransition}
          playTap={playTap}
        />
        <Medtrust
          onCare={() => careRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })}
          playSectionTransition={playSectionTransition}
          playTap={playTap}
        />
        <CareShowcase
          innerRef={careRef}
          playSectionTransition={playSectionTransition}
          playTap={playTap}
        />
        <Footer playSectionTransition={playSectionTransition} />
      </main>

      <a
        href={WA}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="touch-manipulation fixed bottom-4 right-4 z-30 grid h-12 w-12 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_25px_-5px_rgba(37,211,102,0.65)] transition hover:scale-105 sm:bottom-5 sm:right-5 sm:h-14 sm:w-14"
      >
        <WaGlyph />
      </a>
    </div>
  );
}