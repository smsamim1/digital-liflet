/**
 * SquareMedtrustQR.jsx  — v4 (compact, barrier-free, category sound design)
 * Mobile-first interactive digital QR brochure for SQUARE MEDTECH & SQUARE MEDTRUST.
 *
 * Requirements in the host project:
 *   - React 18+
 *   - Tailwind CSS (v3 or v4)
 *   - lucide-react  (npm i lucide-react)
 *
 * Everything else (keyframes, glassmorphism, particle canvas, Web Audio synth)
 * is self-contained in this file. No external audio or image assets.
 *
 * Usage (React Router):  <Route path="/medtrust" element={<SquareMedtrustQR />} />
 */

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Activity,
  ArrowRight,
  Atom,
  Award,
  Baby,
  Bone,
  BookOpen,
  Brain,
  Building2,
  Check,
  ChevronDown,
  ClipboardList,
  Crown,
  Dna,
  Droplets,
  Ear,
  Eye,
  FileText,
  FlaskConical,
  Globe,
  GraduationCap,
  HeartPulse,
  Hospital,
  Languages,
  Mail,
  MapPin,
  MessageCircle,
  Package,
  Phone,
  Plane,
  Radiation,
  ScanLine,
  Send,
  ShieldCheck,
  Smile,
  Sparkles,
  Stethoscope,
  Syringe,
  Users,
  Volume2,
  VolumeX,
  Wind,
  Zap,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  CONFIG                                                             */
/* ------------------------------------------------------------------ */

const LEGAL_NAME = "SQUARE MEDICAL TECHNOLOGY (SHENZHEN) CO., LTD";
const WHATSAPP_NUMBER = "8619811976744"; // international format, no "+"
const WHATSAPP_DISPLAY = "+86 19811976744";
const EMAIL = "info@squaremedtech.com";
const SITES = [
  { url: "https://www.squaremedtech.com", label: "www.squaremedtech.com" },
  { url: "https://www.squaremedtrust.com", label: "www.squaremedtrust.com" },
];
const HQ_ADDRESS =
  "436, Building D, No. 48 Gaofu Center, Gonghe Industrial Road, Xixiang Street, Bao'an District, Shenzhen, Guangdong, China";
const HQ_ZIP = "518000";

// Brand palette (synced with live site)
const C = {
  navy: "#0B1E3F",
  navyDeep: "#06142E",
  void: "#040D21",
  cobalt: "#2563EB",
  cyan: "#00D2FF",
  emerald: "#10B981",
  crimson: "#EF4444",
  gold: "#F59E0B",
};

const waLink = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

const scrollToId = (id) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

/* ------------------------------------------------------------------ */
/*  CONTENT                                                            */
/* ------------------------------------------------------------------ */

const METRICS = [
  { value: "48", unit: "hrs", label: "Fast Chinese Specialist Report Evaluation" },
  { value: "20", unit: "+", label: "Advanced Clinical & Surgical Specialties" },
  { value: "100", unit: "%", label: "Direct Hospital & Scientist-Led Care" },
];

const PILLARS = [
  {
    id: "care",
    title: "International Patients & Doctors Care",
    short: "Patient & Doctor Care",
    icon: HeartPulse,
    primary: true,
    summary:
      "Cross-border medical treatment, 48-hour second medical opinions, and certified physician fellowships in China via SQUARE MEDTRUST.",
  },
  {
    id: "rnd",
    title: "Professional R&D & CRO Advisory",
    short: "R&D & CRO",
    icon: FlaskConical,
    summary:
      "Clinical trials, pre-clinical validation, medical device QMS/regulatory registration, and PMCF solutions for Pharma & MedTech industries.",
  },
  {
    id: "journal",
    title: "International Multidisciplinary Journal",
    short: "Journal",
    icon: BookOpen,
    summary: "Peer-reviewed global medical & scientific publications connecting researchers and clinicians.",
  },
  {
    id: "sourcing",
    title: "Medical Product Sourcing",
    short: "Product Sourcing",
    icon: Package,
    summary:
      "Quality-assured sourcing and regulatory verification of medical devices and hospital equipment from China.",
  },
  {
    id: "education",
    title: "International Education Consultation",
    short: "Education",
    icon: GraduationCap,
    summary: "Medical university admissions, academic research assistance, and international scholarship guidance.",
  },
];

const SERVICES = [
  {
    title: "International Patient Care",
    icon: Plane,
    tags: ["Medical visa", "Transfers & stay", "24/7 interpreters"],
    desc: "End-to-end medical travel coordination to China, including medical visa assistance, airport transfers, accommodation, and 24/7 bilingual interpreters.",
  },
  {
    title: "Second Medical Opinion",
    icon: Stethoscope,
    tags: ["Specialist panel", "Before you travel"],
    desc: "Evidence-based clinical report analysis by our Chinese specialist panel before you travel, ensuring accurate diagnosis and hospital selection.",
  },
  {
    title: "Exclusive Medical Treatment",
    icon: Hospital,
    tags: ["Top-tier hospitals", "Cardio · Onco · IVF"],
    desc: "Direct access to top-tier Chinese hospitals for Cardiology, Oncology, Neurosurgery, Orthopedics, Stem Cell Therapy, and IVF.",
  },
  {
    title: "Medical Documentation Support",
    icon: Languages,
    tags: ["Translation", "Hospital invitation"],
    desc: "Clinical history organization, professional medical translation (Bangla/English to Chinese), and official hospital invitation processing.",
  },
];

const SPECIALTY_FILTERS = [
  { id: "all", label: "All 20" },
  { id: "surgical", label: "Surgical" },
  { id: "onco", label: "Oncology & Stem Cell" },
  { id: "internal", label: "Internal Medicine" },
  { id: "diag", label: "Diagnostics" },
];

// cats: which filter chips a department appears under
const SPECIALTIES = [
  { name: "Cardiology & Cardiac Surgery", detail: "Cath-Lab · PTCA · Pacemaker", icon: HeartPulse, cats: ["surgical", "internal"] },
  { name: "Oncology & Radiation Therapy", detail: "Gamma Knife · Tomotherapy · IMRT", icon: Radiation, cats: ["onco"] },
  { name: "Hematology & Stem Cell Therapy", detail: "Stem Cell · CAR-T · TIL Immunotherapy", icon: Dna, cats: ["onco", "internal"] },
  { name: "Neurology & Neurosurgery", detail: "Brain · Spine · Nervous System", icon: Brain, cats: ["surgical", "internal"] },
  { name: "Interventional Radiology & Vascular Surgery", detail: "Minimally invasive vascular procedures", icon: Activity, cats: ["surgical", "diag"] },
  { name: "Orthopedics & Sports Medicine", detail: "Joints · Spine · Sports injuries", icon: Bone, cats: ["surgical"] },
  { name: "Gastroenterology & Hepatology", detail: "Digestive system · Liver", icon: Stethoscope, cats: ["internal"] },
  { name: "Nephrology & Urology", detail: "Kidney · Urinary tract", icon: Droplets, cats: ["internal", "surgical"] },
  { name: "Pulmonology & Respiratory Therapy", detail: "Lungs · Airways", icon: Wind, cats: ["internal"] },
  { name: "Endocrinology", detail: "Diabetes · Thyroid · Hormones", icon: FlaskConical, cats: ["internal"] },
  { name: "Obstetrics, Gynecology & IVF", detail: "Women's health · Fertility · IVF", icon: Baby, cats: ["surgical"] },
  { name: "Pediatrics & Neonatology", detail: "Children · Newborn care", icon: Baby, cats: ["internal"] },
  { name: "Ophthalmology", detail: "Eye care & eye surgery", icon: Eye, cats: ["surgical"] },
  { name: "ENT / Otolaryngology", detail: "Ear · Nose · Throat", icon: Ear, cats: ["surgical"] },
  { name: "Stomatology (Dental & Maxillofacial)", detail: "Dental · Oral & maxillofacial", icon: Smile, cats: ["surgical"] },
  { name: "Dermatology & Burn Care", detail: "Skin · Burn treatment", icon: Sparkles, cats: ["internal", "surgical"] },
  { name: "Nuclear Medicine", detail: "Nuclear diagnostics & therapy", icon: Atom, cats: ["diag", "onco"] },
  { name: "Anesthesiology & Pain Management", detail: "Anesthesia · Pain clinics", icon: Syringe, cats: ["surgical"] },
  { name: "Psychiatry & Mental Health", detail: "Mental health care", icon: Brain, cats: ["internal"] },
  { name: "Radiology & Imaging", detail: "CT · MRI · Diagnostic imaging", icon: ScanLine, cats: ["diag"] },
];

const TRAINING_TRACKS = [
  { duration: "7–14 Days", title: "Short Clinical Observership", note: "7-Day & 14-Day" },
  { duration: "1–3 Months", title: "Basic Training", note: "1-Month & 3-Month" },
  { duration: "6 Months", title: "Intermediate Fellowship", note: "6-Month" },
  { duration: "1 Year+", title: "Advanced Specialist Training", note: "In China" },
];

const STEPS = [
  { n: "01", title: "Clinical Report Submission", icon: FileText, desc: "Share your diagnostic reports securely via our digital portal or WhatsApp." },
  { n: "02", title: "Specialist Panel Evaluation", icon: Users, desc: "Our Chinese specialists review your case and recommend the optimal hospital and treatment plan." },
  { n: "03", title: "Transparent Cost & Visa Plan", icon: ClipboardList, desc: "Receive an itemized procedure cost estimate (zero hidden fees) and complete medical visa support." },
  { n: "04", title: "24/7 Care in China & Follow-Up", icon: HeartPulse, desc: "Dedicated bilingual coordinator in China and post-return telemedicine follow-up." },
];

const SERVICE_OPTIONS = [
  "Second Medical Opinion",
  "Treatment in China",
  "Corporate B2B Health Partnership",
  "Doctors Training Fellowship",
];

const COLLABS = [
  { name: "Sena Kalyan Sangstha", sub: "Bangladesh Army", icon: ShieldCheck, desc: "Collaborative Medical Camps & Health Advisory Programs" },
  { name: "Rotary Club", sub: "Community Partner", icon: Users, desc: "Community Healthcare Screening & Specialist Awareness Seminars" },
  { name: "BIFPCL", sub: "Bangladesh-India Friendship Power Co. Ltd.", icon: Zap, desc: "Corporate Health Checkup & Scientific Medical Seminars" },
];

const HUB_TABS = [
  { id: "care", label: "Patient Care", sub: "4 Core Services", icon: HeartPulse },
  { id: "spec", label: "Medical Specialties", sub: "20 Departments", icon: Stethoscope },
  { id: "train", label: "Doctors Training", sub: "In China", icon: GraduationCap },
];

/* ------------------------------------------------------------------ */
/*  STYLES (self-contained)                                            */
/* ------------------------------------------------------------------ */

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Roboto:wght@400;500;700&display=swap');

.smq-root{font-family:Inter,Roboto,system-ui,-apple-system,sans-serif;-webkit-tap-highlight-color:transparent;-webkit-font-smoothing:antialiased}
.smq-root ::selection{background:rgba(0,210,255,.3);color:#fff}
.smq-noscroll{scrollbar-width:none}.smq-noscroll::-webkit-scrollbar{display:none}

/* Reveal-from-void */
.smq-reveal{opacity:0;transform:translateY(40px) scale(.95);transition:opacity .9s cubic-bezier(.16,1,.3,1),transform .9s cubic-bezier(.16,1,.3,1);will-change:opacity,transform}
.smq-reveal.is-in{opacity:1;transform:none}

/* Hero entrance (runs on mount) */
.smq-hero-item{opacity:0;transform:translateY(22px);filter:blur(6px);transition:opacity 1s cubic-bezier(.16,1,.3,1),transform 1s cubic-bezier(.16,1,.3,1),filter 1s cubic-bezier(.16,1,.3,1)}
.smq-entered .smq-hero-item{opacity:1;transform:none;filter:none}

/* Glass */
.smq-glass{background:rgba(13,30,64,.65);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid rgba(56,189,248,.25)}
.smq-glass-hover{transition:box-shadow .4s ease,border-color .4s ease,transform .4s cubic-bezier(.16,1,.3,1)}
.smq-glass-hover:hover{box-shadow:inset 0 0 24px rgba(0,210,255,.10),0 12px 36px -16px rgba(0,210,255,.45);border-color:rgba(56,189,248,.55)}
.smq-glass-hover:active{transform:scale(.985)}

/* Gradient text */
.smq-grad-text{background:linear-gradient(100deg,#ffffff 0%,#bae6fd 25%,#00d2ff 50%,#10b981 75%,#ffffff 100%);background-size:200% auto;-webkit-background-clip:text;background-clip:text;color:transparent;animation:smqShine 9s linear infinite}
.smq-grad-emerald{background:linear-gradient(100deg,#ffffff 0%,#6ee7b7 40%,#10b981 60%,#00d2ff 100%);background-size:200% auto;-webkit-background-clip:text;background-clip:text;color:transparent;animation:smqShine 9s linear infinite}
@keyframes smqShine{to{background-position:200% center}}

/* Pulses */
.smq-ring{position:absolute;inset:0;border-radius:9999px;border:1px solid rgba(0,210,255,.55);animation:smqRing 3s cubic-bezier(.16,1,.3,1) infinite}
.smq-ring.d2{animation-delay:1.5s}
@keyframes smqRing{0%{transform:scale(1);opacity:.7}100%{transform:scale(1.8);opacity:0}}
.smq-dot{animation:smqDot 1.8s ease-in-out infinite}
@keyframes smqDot{0%,100%{box-shadow:0 0 0 0 rgba(16,185,129,.7)}50%{box-shadow:0 0 0 7px rgba(16,185,129,0)}}
.smq-core{animation:smqCore 4s ease-in-out infinite}
@keyframes smqCore{0%,100%{box-shadow:0 0 34px -6px rgba(0,210,255,.55),inset 0 0 26px rgba(0,210,255,.15)}50%{box-shadow:0 0 60px -4px rgba(0,210,255,.8),inset 0 0 36px rgba(0,210,255,.25)}}

/* SVG energy beams */
.smq-beam{stroke-dasharray:1.2 2.4;animation:smqDash 1.4s linear infinite}
@keyframes smqDash{to{stroke-dashoffset:-7.2}}

/* Content swap + pills */
.smq-swap{animation:smqSwap .5s cubic-bezier(.16,1,.3,1)}
@keyframes smqSwap{from{opacity:0;transform:translateY(10px) scale(.985)}to{opacity:1;transform:none}}
.smq-pill{animation:smqPillIn .5s cubic-bezier(.16,1,.3,1) both}
.smq-pill:hover{border-color:rgba(0,210,255,.6)!important;color:#fff!important}
@keyframes smqPillIn{from{opacity:0;transform:translateY(8px) scale(.94)}to{opacity:1;transform:none}}

/* Gold privilege frame + shimmer sweep */
.smq-gold-frame{position:relative;border-radius:24px;padding:1.5px;overflow:hidden;background:linear-gradient(135deg,rgba(245,158,11,.95),rgba(16,185,129,.75) 50%,rgba(251,191,36,.95))}
.smq-gold-frame::before{content:"";position:absolute;inset:-60%;background:linear-gradient(115deg,transparent 42%,rgba(255,255,255,.85) 50%,transparent 58%);animation:smqSweep 5s ease-in-out infinite}
@keyframes smqSweep{0%{transform:translateX(-55%)}55%,100%{transform:translateX(55%)}}
.smq-gold-inner{position:relative;z-index:1;border-radius:22.5px;background:linear-gradient(160deg,rgba(10,24,52,.97),rgba(6,20,46,.97))}

/* CTA pulse */
.smq-cta{animation:smqCta 2.4s ease-in-out infinite}
@keyframes smqCta{0%,100%{box-shadow:0 0 0 0 rgba(16,185,129,.55),0 10px 30px -10px rgba(16,185,129,.7)}50%{box-shadow:0 0 0 10px rgba(16,185,129,0),0 10px 36px -8px rgba(16,185,129,.9)}}

.smq-input{background:rgba(4,13,33,.7);border:1px solid rgba(56,189,248,.22);transition:border-color .3s,box-shadow .3s}
.smq-input:focus{outline:none;border-color:rgba(16,185,129,.7);box-shadow:0 0 0 3px rgba(16,185,129,.18)}
.smq-input option{background:#06142E;color:#F8FAFC}

@media (prefers-reduced-motion: reduce){
  .smq-root *,.smq-root *::before,.smq-root *::after{animation-duration:.001ms!important;animation-iteration-count:1!important;transition-duration:.001ms!important}
  .smq-reveal,.smq-hero-item{opacity:1;transform:none;filter:none}
}
`;

/* ------------------------------------------------------------------ */
/*  WEB AUDIO — CATEGORY-WISE PREMIUM SOUND ENGINE                     */
/*                                                                     */
/*  voices ─┬─► dry bus ───────────────────────────────┐               */
/*          └─► reverb send ─► Convolver (stereo IR) ─► HPF ─┤         */
/*  ambient pad ─► LFO-swept lowpass ─► breath ─► pad gain ─┤          */
/*                                                          ▼          */
/*                               master ─► compressor ─► speakers      */
/*                                                                     */
/*  Silent-first: nothing plays until the visitor's first natural      */
/*  tap / key press anywhere; scrolling is always silent.              */
/* ------------------------------------------------------------------ */

const PAD_LEVEL = 0.035; // barely-there lounge warmth
const PAD_FADE_IN = 3; // seconds

const D2 = 73.42, A2 = 110, E3 = 164.81, Fs3 = 185, Cs4 = 277.18;
const B1 = 61.74, Fs2 = 92.5, D3 = 146.83, A3 = 220;
// Two warm chord layers that slowly cross-fade (Dmaj9 ↔ Bm11 colour)
const PAD_LAYER_A = [[D2, 0.3], [A2, 0.24], [E3, 0.16], [Fs3, 0.14], [Cs4, 0.07]];
const PAD_LAYER_B = [[B1, 0.28], [Fs2, 0.24], [D3, 0.17], [A3, 0.14], [Cs4, 0.06]];

/** Algorithmic stereo impulse response: decorrelated, darkening noise tail */
function buildImpulse(ctx, seconds = 2.6, decay = 3.2) {
  const rate = ctx.sampleRate;
  const len = Math.floor(rate * seconds);
  const ir = ctx.createBuffer(2, len, rate);
  const pre = Math.floor(rate * 0.015);
  for (let ch = 0; ch < 2; ch++) {
    const d = ir.getChannelData(ch);
    let lp = 0;
    for (let i = 0; i < len; i++) {
      const t = i / len;
      const white = Math.random() * 2 - 1;
      lp += (white - lp) * (0.2 + 0.6 * (1 - t));
      d[i] = lp * Math.pow(1 - t, decay) * (i < pre ? i / pre : 1) * 0.85;
    }
  }
  return ir;
}

/** One enveloped oscillator partial */
function partial(ctx, dest, { freq, t, peak, decay, type = "sine", attack = 0.004, detune = 0, glideTo }) {
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (glideTo) o.frequency.exponentialRampToValueAtTime(glideTo, t + attack + decay);
  o.detune.value = detune;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
  o.connect(g);
  g.connect(dest);
  o.start(t);
  o.stop(t + attack + decay + 0.05);
}

function rampTo(param, value, seconds, ctx) {
  const t = ctx.currentTime;
  param.cancelScheduledValues(t);
  param.setValueAtTime(param.value, t);
  param.linearRampToValueAtTime(value, t + seconds);
}

function useSoundEngine() {
  const ctxRef = useRef(null);
  const busRef = useRef(null);
  const padRef = useRef(null);
  const suspendTimer = useRef(0);
  const [enabled, setEnabled] = useState(true);
  const enabledRef = useRef(true);

  /* pause when the tab is hidden; close on unmount */
  useEffect(() => {
    const onVis = () => {
      const ctx = ctxRef.current;
      if (!ctx || ctx.state === "closed") return;
      if (document.hidden) ctx.suspend();
      else if (enabledRef.current) ctx.resume();
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      clearTimeout(suspendTimer.current);
      if (ctxRef.current && ctxRef.current.state !== "closed") ctxRef.current.close();
    };
  }, []);

  /** Build the bus graph on first gesture. Returns a promise that settles after resume. */
  const unlock = useCallback(() => {
    if (typeof window === "undefined") return Promise.resolve();
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return Promise.resolve();
    if (!ctxRef.current) {
      const ctx = new AC({ latencyHint: "interactive" });
      const master = ctx.createGain();
      master.gain.value = 0.9;
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -20;
      comp.knee.value = 18;
      comp.ratio.value = 3.5;
      comp.attack.value = 0.006;
      comp.release.value = 0.25;
      master.connect(comp);
      comp.connect(ctx.destination);

      const dry = ctx.createGain();
      dry.connect(master);

      const reverbSend = ctx.createGain();
      const convolver = ctx.createConvolver();
      convolver.buffer = buildImpulse(ctx);
      const hp = ctx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.value = 160;
      const ret = ctx.createGain();
      ret.gain.value = 0.8;
      reverbSend.connect(convolver);
      convolver.connect(hp);
      hp.connect(ret);
      ret.connect(master);

      ctxRef.current = ctx;
      busRef.current = { master, dry, reverbSend };
    }
    const ctx = ctxRef.current;
    if (ctx.state === "suspended" && enabledRef.current) return ctx.resume().catch(() => {});
    return Promise.resolve();
  }, []);

  const isRunning = useCallback(() => ctxRef.current?.state === "running", []);

  const getCtx = () => {
    const ctx = ctxRef.current;
    if (!enabledRef.current || !ctx || ctx.state === "closed" || document.hidden) return null;
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  };

  /** Spatial voice: optional lowpass, stereo pan, dry + reverb sends. Auto-disconnects. */
  const makeVoice = (ctx, { dry = 0.85, verb = 0.4, pan = 0, life = 2, lowpass } = {}) => {
    const bus = busRef.current;
    const input = ctx.createGain();
    let head = input;
    let filter = null;
    if (lowpass) {
      filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = lowpass;
      filter.Q.value = 0.5;
      head.connect(filter);
      head = filter;
    }
    if (ctx.createStereoPanner) {
      const p = ctx.createStereoPanner();
      p.pan.value = Math.max(-1, Math.min(1, pan));
      head.connect(p);
      head = p;
    }
    const sends = [
      [bus.dry, dry],
      [bus.reverbSend, verb],
    ].map(([dest, amt]) => {
      const g = ctx.createGain();
      g.gain.value = amt;
      head.connect(g);
      g.connect(dest);
      return g;
    });
    setTimeout(() => {
      try {
        input.disconnect();
        filter && filter.disconnect();
        sends.forEach((g) => g.disconnect());
      } catch (e) {
        /* already gone */
      }
    }, life * 1000);
    return { input, filter };
  };

  /* ---------- ambient pad (3.5% gain) ---------- */
  const startAmbient = useCallback(() => {
    const ctx = ctxRef.current;
    if (!ctx || !enabledRef.current) return;
    if (padRef.current) {
      rampTo(padRef.current.gain.gain, PAD_LEVEL, PAD_FADE_IN, ctx);
      return;
    }
    const bus = busRef.current;
    const t = ctx.currentTime;

    const padGain = ctx.createGain();
    padGain.gain.setValueAtTime(0, t);
    padGain.gain.linearRampToValueAtTime(PAD_LEVEL, t + PAD_FADE_IN);

    const breath = ctx.createGain();
    breath.gain.value = 0.85;
    const breathLfo = ctx.createOscillator();
    breathLfo.frequency.value = 0.09;
    const breathDepth = ctx.createGain();
    breathDepth.gain.value = 0.13;
    breathLfo.connect(breathDepth);
    breathDepth.connect(breath.gain);

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 540;
    filter.Q.value = 0.9;
    const sweepLfo = ctx.createOscillator();
    sweepLfo.frequency.value = 0.045;
    const sweepDepth = ctx.createGain();
    sweepDepth.gain.value = 280;
    sweepLfo.connect(sweepDepth);
    sweepDepth.connect(filter.frequency);

    const layerA = ctx.createGain();
    const layerB = ctx.createGain();
    layerA.gain.value = 0.5;
    layerB.gain.value = 0.5;
    const morph = ctx.createOscillator();
    morph.frequency.value = 0.028;
    const morphA = ctx.createGain();
    const morphB = ctx.createGain();
    morphA.gain.value = 0.5;
    morphB.gain.value = -0.5;
    morph.connect(morphA);
    morph.connect(morphB);
    morphA.connect(layerA.gain);
    morphB.connect(layerB.gain);
    layerA.connect(filter);
    layerB.connect(filter);

    const addLayer = (notes, dest) => {
      notes.forEach(([f, w], i) => {
        const noteGain = ctx.createGain();
        noteGain.gain.value = w;
        if (ctx.createStereoPanner) {
          const p = ctx.createStereoPanner();
          p.pan.value = (i % 2 ? 1 : -1) * (0.15 + 0.1 * i);
          noteGain.connect(p);
          p.connect(dest);
        } else noteGain.connect(dest);
        [
          ["sine", -7, 1],
          ["triangle", 6, 0.35],
        ].forEach(([type, cents, amt]) => {
          const o = ctx.createOscillator();
          o.type = type;
          o.frequency.value = f;
          o.detune.value = cents;
          const g = ctx.createGain();
          g.gain.value = amt;
          o.connect(g);
          g.connect(noteGain);
          o.start(t);
        });
      });
    };
    addLayer(PAD_LAYER_A, layerA);
    addLayer(PAD_LAYER_B, layerB);

    filter.connect(breath);
    breath.connect(padGain);
    padGain.connect(bus.dry);
    const padVerb = ctx.createGain();
    padVerb.gain.value = 0.5;
    padGain.connect(padVerb);
    padVerb.connect(bus.reverbSend);
    [breathLfo, sweepLfo, morph].forEach((o) => o.start(t));
    padRef.current = { gain: padGain };
  }, []);

  /* ---------- 1. Ecosystem pillar nodes: deep medical sonar chord (~140ms) ---------- */
  const playEcosystemPulse = useCallback((index = 0) => {
    const ctx = getCtx();
    if (!ctx) return;
    const t = ctx.currentTime + 0.005;
    const root = [196, 220, 246.94, 261.63, 293.66][index % 5];
    const { input } = makeVoice(ctx, { dry: 0.8, verb: 0.42, pan: -0.4 + (index % 5) * 0.2, life: 0.8, lowpass: 3200 });
    partial(ctx, input, { freq: root, t, peak: 0.075, decay: 0.14, detune: -9 });
    partial(ctx, input, { freq: root, t, peak: 0.075, decay: 0.14, detune: 9 });
    partial(ctx, input, { freq: root * 1.5, t, peak: 0.038, decay: 0.12, attack: 0.008 }); // soft fifth
    partial(ctx, input, { freq: root / 2, t, peak: 0.035, decay: 0.11, attack: 0.006 }); // warm sub
    partial(ctx, input, { freq: root * 8, t: t + 0.01, peak: 0.007, decay: 0.12, glideTo: root * 7.6 }); // sonar ping
  }, []);

  /* ---------- 2. Clinical specialties & tabs: crystal marimba (987 → 1318 Hz) ---------- */
  const playClinicalChime = useCallback((index = 0) => {
    const ctx = getCtx();
    if (!ctx) return;
    const t = ctx.currentTime + 0.005;
    const steps = [0, 2, 3, 5, 1, 4]; // stays within B5 (987Hz) → E6 (1318Hz)
    const f = 987.77 * Math.pow(2, steps[Math.abs(index) % steps.length] / 12);
    const { input } = makeVoice(ctx, { dry: 0.8, verb: 0.45, pan: ((index % 5) - 2) * 0.12, life: 0.9 });
    partial(ctx, input, { freq: f, t, peak: 0.06, decay: 0.3, attack: 0.002 });
    partial(ctx, input, { freq: f * 1.3348, t, peak: 0.016, decay: 0.18, attack: 0.002 }); // fourth harmonic colour (≈1318)
    partial(ctx, input, { freq: f * 3.93, t, peak: 0.009, decay: 0.045, attack: 0.001 }); // mallet strike
  }, []);

  /* ---------- 3. Doctors training & academic wing: resonant piano/bell pluck ---------- */
  const playAcademicTone = useCallback(() => {
    const ctx = getCtx();
    if (!ctx) return;
    const t = ctx.currentTime + 0.005;
    const { input, filter } = makeVoice(ctx, { dry: 0.8, verb: 0.5, life: 1.6, lowpass: 4200 });
    filter.frequency.setValueAtTime(4200, t);
    filter.frequency.exponentialRampToValueAtTime(1100, t + 0.6);
    partial(ctx, input, { freq: 440, t, peak: 0.05, decay: 1.0, type: "triangle", attack: 0.003 });
    partial(ctx, input, { freq: 440, t, peak: 0.03, decay: 1.1, detune: 4, attack: 0.003 });
    partial(ctx, input, { freq: 659.25, t, peak: 0.03, decay: 0.8, attack: 0.003 });
    partial(ctx, input, { freq: 880, t, peak: 0.015, decay: 0.5, attack: 0.003 });
    partial(ctx, input, { freq: 1318.51, t, peak: 0.006, decay: 0.25, attack: 0.002 }); // bell shimmer
    partial(ctx, input, { freq: 220, t, peak: 0.02, decay: 0.6, attack: 0.004 });
  }, []);

  /* ---------- 4. WhatsApp / privilege CTA: ascending harp-bell arpeggio ---------- */
  const playSuccessChord = useCallback(() => {
    const ctx = getCtx();
    if (!ctx) return;
    const t0 = ctx.currentTime + 0.005;
    [523.25, 659.25, 987.77].forEach((f, i) => {
      const t = t0 + i * 0.09;
      const { input } = makeVoice(ctx, { dry: 0.8, verb: 0.55, pan: -0.3 + i * 0.3, life: 1.8, lowpass: 5200 });
      partial(ctx, input, { freq: f, t, peak: 0.06, decay: 1.2, attack: 0.003 });
      partial(ctx, input, { freq: f * 2, t, peak: 0.012, decay: 0.4, type: "triangle", attack: 0.002 });
      partial(ctx, input, { freq: f * 3, t, peak: 0.006, decay: 0.22, attack: 0.002 });
    });
    const { input } = makeVoice(ctx, { dry: 0.5, verb: 0.8, life: 1.6 });
    partial(ctx, input, { freq: 1318.51, t: t0 + 0.27, peak: 0.014, decay: 0.9, attack: 0.01 }); // sparkle
  }, []);

  /* ---------- Sound ON / OFF ---------- */
  const toggle = useCallback(() => {
    const next = !enabledRef.current;
    enabledRef.current = next;
    setEnabled(next);
    unlock();
    const ctx = ctxRef.current;
    if (!ctx) return;
    clearTimeout(suspendTimer.current);
    if (next) {
      ctx.resume();
      if (padRef.current) rampTo(padRef.current.gain.gain, PAD_LEVEL, 1.5, ctx);
      else startAmbient();
    } else {
      if (padRef.current) rampTo(padRef.current.gain.gain, 0, 0.8, ctx);
      suspendTimer.current = setTimeout(() => {
        if (!enabledRef.current && ctx.state === "running") ctx.suspend(); // save battery
      }, 1000);
    }
  }, [unlock, startAmbient]);

  return {
    enabled,
    toggle,
    unlock,
    isRunning,
    startAmbient,
    playEcosystemPulse,
    playClinicalChime,
    playAcademicTone,
    playSuccessChord,
  };
}

/* ------------------------------------------------------------------ */
/*  HELPERS                                                            */
/* ------------------------------------------------------------------ */

function useInView({ threshold = 0.15, rootMargin = "0px 0px -6% 0px" } = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold, rootMargin]);
  return [ref, inView];
}

function Reveal({ children, delay = 0, className = "", as: Tag = "div", ...rest }) {
  const [ref, inView] = useInView();
  return (
    <Tag
      ref={ref}
      className={`smq-reveal ${inView ? "is-in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Sleek 1px glowing section divider */
function Divider() {
  return (
    <div className="mx-auto max-w-5xl px-6" aria-hidden="true">
      <div
        className="h-px w-full"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(0,210,255,.5), rgba(16,185,129,.5), transparent)",
          boxShadow: "0 0 10px rgba(0,210,255,.35)",
        }}
      />
    </div>
  );
}

function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <Reveal className="text-center">
      {eyebrow && (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-400/5 px-2.5 py-0.5 text-[9.5px] sm:text-[10.5px] font-semibold tracking-[0.2em] text-cyan-300 uppercase">
          <Sparkles className="h-3 w-3" />
          {eyebrow}
        </span>
      )}
      <h2 className="mt-2.5 text-[21px] leading-[1.2] sm:text-3xl font-bold tracking-tight text-slate-50">{title}</h2>
      {subtitle && <p className="mt-1.5 text-[12.5px] sm:text-sm text-slate-400 max-w-xl mx-auto">{subtitle}</p>}
    </Reveal>
  );
}

function BrandMark({ size = 36 }) {
  return (
    <div
      className="relative grid place-items-center rounded-xl shrink-0"
      style={{
        width: size,
        height: size,
        background: `linear-gradient(135deg, ${C.cobalt}, ${C.navy} 70%)`,
        border: "1px solid rgba(0,210,255,.45)",
        boxShadow: "0 0 18px -4px rgba(37,99,235,.8)",
      }}
    >
      <Activity className="text-cyan-300" style={{ width: size * 0.5, height: size * 0.5 }} strokeWidth={2.4} />
    </div>
  );
}

/** Wordmark with the signature crimson accent dot */
function Wordmark({ name = "SQUARE MEDTECH", className = "", dotSize = 6 }) {
  return (
    <span className={`inline-flex items-start ${className}`}>
      <span>{name}</span>
      <span
        aria-hidden="true"
        className="ml-[3px] shrink-0 rounded-full"
        style={{ width: dotSize, height: dotSize, marginTop: "0.12em", background: C.crimson, boxShadow: `0 0 8px ${C.crimson}` }}
      />
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  BACKGROUND: MOLECULAR / NEURAL NODE CANVAS                         */
/* ------------------------------------------------------------------ */

function NeuralCanvas() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, raf = 0, nodes = [], lastW = 0;
    const MAX_D = 130;

    const seed = () => {
      const count = Math.round(Math.min(72, Math.max(26, (w * h) / 15000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r: Math.random() * 1.5 + 0.6,
        c: Math.random() < 0.22 ? "16,185,129" : "0,210,255",
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (w !== lastW) {
        seed();
        lastW = w;
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < -10) n.x = w + 10;
        if (n.x > w + 10) n.x = -10;
        if (n.y < -10) n.y = h + 10;
        if (n.y > h + 10) n.y = -10;
      }
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < MAX_D * MAX_D) {
            ctx.strokeStyle = `rgba(56,189,248,${(1 - Math.sqrt(d2) / MAX_D) * 0.16})`;
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      for (const n of nodes) {
        ctx.beginPath();
        ctx.fillStyle = `rgba(${n.c},0.75)`;
        ctx.shadowColor = `rgba(${n.c},0.9)`;
        ctx.shadowBlur = 6;
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;
      if (!reduce) raf = requestAnimationFrame(draw);
    };

    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) raf = requestAnimationFrame(draw);
    };

    resize();
    raf = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={ref} className="fixed inset-0 z-0 pointer-events-none opacity-80" aria-hidden="true" />;
}

/* ------------------------------------------------------------------ */
/*  NAV + HERO                                                         */
/* ------------------------------------------------------------------ */

function NavBar({ sound }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled ? "py-1.5" : "py-2.5"}`}>
      <div className="mx-auto max-w-6xl px-3 sm:px-6">
        <div
          className={`flex items-center justify-between gap-2 rounded-2xl px-2.5 py-1.5 transition-all duration-500 ${
            scrolled ? "smq-glass shadow-[0_10px_40px_-15px_rgba(0,0,0,.8)]" : "border border-transparent"
          }`}
        >
          <a href="#top" className="flex items-center gap-2.5 min-w-0" onClick={() => sound.playEcosystemPulse(0)}>
            <BrandMark size={32} />
            <div className="min-w-0 leading-tight">
              <p className="text-[12.5px] sm:text-sm font-bold tracking-[0.14em] text-slate-50 whitespace-nowrap">
                <Wordmark dotSize={5} />
              </p>
              <p className="text-[8px] sm:text-[9px] font-medium tracking-[0.24em] text-cyan-300/80 truncate">
                PRECISION IN EVERY PULSE
              </p>
            </div>
          </a>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                const wasOn = sound.enabled;
                sound.toggle();
                if (!wasOn) setTimeout(() => sound.playEcosystemPulse(2), 40);
              }}
              aria-pressed={sound.enabled}
              aria-label={sound.enabled ? "Turn sound off" : "Turn sound on"}
              className="smq-glass flex items-center gap-1.5 rounded-full px-2.5 sm:px-3 py-1.5 text-[11px] font-semibold text-slate-200 hover:text-white transition"
            >
              {sound.enabled ? <Volume2 className="h-3.5 w-3.5 text-cyan-300" /> : <VolumeX className="h-3.5 w-3.5 text-slate-500" />}
              <span className="tabular-nums">{sound.enabled ? "ON" : "OFF"}</span>
            </button>
            <a
              href={waLink("Hello SQUARE MEDTRUST, I scanned your digital profile and would like to know more.")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sound.playSuccessChord()}
              className="flex items-center gap-1.5 rounded-full bg-emerald-500 px-2.5 sm:px-3.5 py-1.5 text-[11px] font-semibold text-white shadow-[0_6px_20px_-6px_rgba(16,185,129,.8)] hover:bg-emerald-400 transition"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span className="hidden min-[390px]:inline">WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative px-5 pt-20 sm:pt-28 pb-10 sm:pb-14 text-center">
      <div
        className="pointer-events-none absolute left-1/2 top-[45%] -translate-x-1/2 -translate-y-1/2 h-[380px] w-[380px] rounded-full blur-3xl opacity-40"
        style={{ background: "radial-gradient(circle, rgba(0,210,255,.35), rgba(16,185,129,.15) 50%, transparent 70%)" }}
        aria-hidden="true"
      />
      <span className="smq-hero-item relative inline-flex items-center gap-2 rounded-full smq-glass px-3 py-1 text-[9px] sm:text-[11px] font-semibold tracking-[0.2em] text-cyan-200">
        <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_10px_#00d2ff]" />
        SHENZHEN HQ • GLOBAL MEDICAL INNOVATION
      </span>

      <h1
        className="smq-hero-item relative mt-4 text-[40px] leading-[1.02] min-[400px]:text-[46px] sm:text-7xl lg:text-8xl font-extrabold tracking-tight smq-grad-text"
        style={{ transitionDelay: "100ms" }}
      >
        SQUARE
        <br className="sm:hidden" /> MEDTECH
      </h1>

      <p
        className="smq-hero-item relative mt-3 text-[16px] sm:text-xl font-medium leading-snug text-slate-100 max-w-2xl mx-auto"
        style={{ transitionDelay: "200ms" }}
      >
        Bridging Global Medical Innovation with Personalized Patient Care
      </p>

      <p
        className="smq-hero-item relative mt-2.5 text-[13px] sm:text-[15px] leading-relaxed text-slate-400 max-w-xl mx-auto"
        style={{ transitionDelay: "300ms" }}
      >
        A Shenzhen-based Medical Technology & Clinical Research company led by medical scientists and
        specialists—delivering end-to-end healthcare advisory, R&D, and international medical tourism.
      </p>

      {/* Trust metrics strip */}
      <div
        className="smq-hero-item relative mx-auto mt-6 w-full max-w-2xl smq-glass rounded-2xl grid grid-cols-3 divide-x divide-white/10 overflow-hidden"
        style={{ transitionDelay: "400ms" }}
      >
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-px"
          style={{ background: `linear-gradient(90deg, transparent, ${C.cyan}, ${C.emerald}, transparent)` }}
          aria-hidden="true"
        />
        {METRICS.map((m) => (
          <div key={m.label} className="px-2 py-3.5 sm:px-5 sm:py-5">
            <p className="text-[25px] min-[400px]:text-[28px] sm:text-4xl font-extrabold leading-none tracking-tight text-white tabular-nums">
              {m.value}
              <span className="ml-0.5 text-[13px] sm:text-lg font-bold text-cyan-300">{m.unit}</span>
            </p>
            <p className="mt-1.5 text-[9.5px] min-[400px]:text-[10.5px] sm:text-xs leading-snug text-slate-400">{m.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  ECOSYSTEM — RADIAL ORBIT + DETAIL CARD                             */
/* ------------------------------------------------------------------ */

function Ecosystem({ sound, openHub }) {
  const [active, setActive] = useState(0);
  const R = 36;
  const positions = PILLARS.map((_, i) => {
    const a = (-90 + i * 72) * (Math.PI / 180);
    return { x: 50 + R * Math.cos(a), y: 50 + R * Math.sin(a) };
  });

  const select = (i) => {
    setActive(i);
    sound.playEcosystemPulse(i);
  };

  const p = PILLARS[active];
  const ActiveIcon = p.icon;

  return (
    <section id="ecosystem" className="relative scroll-mt-16 px-4 sm:px-6 py-10 sm:py-14">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="SQUARE MEDTECH ECOSYSTEM"
          title="Providing a Multidisciplinary Global Medical Ecosystem"
          subtitle="Tap any pillar to explore our integrated medical capabilities."
        />

        <div className="mt-4 grid md:grid-cols-2 md:items-center gap-3 md:gap-8">
          <Reveal delay={100}>
            <div className="relative mx-auto w-full max-w-[360px] px-1 py-2">
              <div className="relative aspect-square w-full">
                <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
                  <defs>
                    <radialGradient id="smqCoreGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#00D2FF" stopOpacity=".35" />
                      <stop offset="100%" stopColor="#00D2FF" stopOpacity="0" />
                    </radialGradient>
                    <filter id="smqBlur" x="-50%" y="-50%" width="200%" height="200%">
                      <feGaussianBlur stdDeviation="0.8" />
                    </filter>
                  </defs>
                  <circle cx="50" cy="50" r="24" fill="url(#smqCoreGlow)" />
                  <circle cx="50" cy="50" r={R} fill="none" stroke="rgba(56,189,248,.12)" strokeWidth=".3" strokeDasharray=".6 1.4" />
                  {positions.map((pos, i) => {
                    const on = i === active;
                    const color = PILLARS[i].primary ? C.emerald : C.cyan;
                    return (
                      <g key={i}>
                        <line x1="50" y1="50" x2={pos.x} y2={pos.y} stroke="rgba(56,189,248,.16)" strokeWidth=".35" />
                        {on && <line x1="50" y1="50" x2={pos.x} y2={pos.y} stroke={color} strokeWidth="1.4" opacity=".55" filter="url(#smqBlur)" />}
                        <line
                          x1="50"
                          y1="50"
                          x2={pos.x}
                          y2={pos.y}
                          className="smq-beam"
                          stroke={on ? color : "rgba(0,210,255,.35)"}
                          strokeWidth={on ? 0.7 : 0.35}
                          strokeLinecap="round"
                          style={{ transition: "stroke .4s, stroke-width .4s" }}
                        />
                      </g>
                    );
                  })}
                </svg>

                {/* Core */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="relative h-[82px] w-[82px] sm:h-[96px] sm:w-[96px]">
                    <span className="smq-ring" />
                    <span className="smq-ring d2" />
                    <div
                      className="smq-core relative h-full w-full rounded-full grid place-items-center text-center"
                      style={{
                        background: "radial-gradient(circle at 35% 30%, rgba(0,210,255,.35), rgba(13,30,64,.95) 70%)",
                        border: "1px solid rgba(0,210,255,.55)",
                      }}
                    >
                      <div>
                        <Activity className="mx-auto h-4 w-4 sm:h-5 sm:w-5 text-cyan-300" />
                        <p className="mt-0.5 text-[8.5px] sm:text-[10px] font-bold tracking-[0.12em] text-white leading-tight">
                          SQUARE
                          <br />
                          MEDTECH
                        </p>
                        <p className="text-[7px] sm:text-[8px] tracking-[0.16em] text-cyan-300/80">SHENZHEN HQ</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Nodes */}
                {PILLARS.map((pl, i) => {
                  const Icon = pl.icon;
                  const on = i === active;
                  const pos = positions[i];
                  return (
                    <button
                      key={pl.id}
                      type="button"
                      onClick={() => select(i)}
                      aria-pressed={on}
                      aria-label={pl.title}
                      className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center focus:outline-none group"
                      style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                    >
                      {pl.primary && (
                        <span className="absolute -top-5 whitespace-nowrap rounded-full bg-emerald-500/15 border border-emerald-400/50 px-1.5 py-px text-[7.5px] font-bold tracking-[0.14em] text-emerald-300">
                          PRIMARY FOCUS
                        </span>
                      )}
                      <span
                        className={`relative grid place-items-center h-11 w-11 sm:h-12 sm:w-12 rounded-2xl transition-all duration-500 ${
                          on ? "scale-110" : "group-hover:scale-105"
                        }`}
                        style={{
                          background: on
                            ? pl.primary
                              ? "linear-gradient(145deg, rgba(16,185,129,.35), rgba(13,30,64,.9))"
                              : "linear-gradient(145deg, rgba(0,210,255,.3), rgba(13,30,64,.9))"
                            : "rgba(13,30,64,.8)",
                          border: `1px solid ${pl.primary ? "rgba(16,185,129,.75)" : on ? "rgba(0,210,255,.8)" : "rgba(56,189,248,.3)"}`,
                          boxShadow: on
                            ? `0 0 24px -2px ${pl.primary ? "rgba(16,185,129,.75)" : "rgba(0,210,255,.7)"}`
                            : pl.primary
                            ? "0 0 14px -4px rgba(16,185,129,.6)"
                            : "none",
                          backdropFilter: "blur(10px)",
                          WebkitBackdropFilter: "blur(10px)",
                        }}
                      >
                        <Icon className={`h-5 w-5 ${pl.primary ? "text-emerald-300" : "text-cyan-300"}`} />
                        {pl.primary && (
                          <span className="smq-dot absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-emerald-400 border border-[#06142E]" />
                        )}
                      </span>
                      <span
                        className={`absolute top-full mt-1 w-[84px] sm:w-[100px] text-center text-[9.5px] sm:text-[10.5px] font-medium leading-tight transition-colors ${
                          on ? "text-white" : "text-slate-400"
                        }`}
                      >
                        {pl.short}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>

          {/* Detail card with quick-tap pillar pills */}
          <Reveal delay={200}>
            <div
              className="smq-glass rounded-3xl p-3 sm:p-4"
              style={p.primary ? { borderColor: "rgba(16,185,129,.5)", boxShadow: "inset 0 0 30px rgba(16,185,129,.08)" } : undefined}
            >
              <div className="-mx-3 sm:-mx-4 overflow-x-auto smq-noscroll">
                <div className="flex gap-1.5 px-3 sm:px-4 w-max" role="tablist" aria-label="Ecosystem pillars">
                  {PILLARS.map((pl, i) => {
                    const on = i === active;
                    const Icon = pl.icon;
                    return (
                      <button
                        key={pl.id}
                        type="button"
                        role="tab"
                        aria-selected={on}
                        onClick={() => select(i)}
                        className={`flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold transition-all duration-300 ${
                          on ? "text-white" : "text-slate-400 border border-white/10 bg-white/[0.03]"
                        }`}
                        style={
                          on
                            ? {
                                background: pl.primary
                                  ? `linear-gradient(120deg, ${C.emerald}, #059669)`
                                  : `linear-gradient(120deg, ${C.cobalt}, ${C.cyan})`,
                              }
                            : undefined
                        }
                      >
                        <Icon className="h-3 w-3" /> {pl.short}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div key={p.id} className="smq-swap mt-3 flex items-start gap-3 px-0.5" aria-live="polite">
                <div
                  className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${
                    p.primary ? "bg-emerald-500/15 text-emerald-300" : "bg-cyan-400/10 text-cyan-300"
                  }`}
                >
                  <ActiveIcon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[9.5px] font-semibold tracking-[0.2em] text-slate-500">
                    PILLAR {String(active + 1).padStart(2, "0")} / 05
                  </p>
                  <h3 className="mt-0.5 text-[15px] sm:text-base font-semibold leading-snug text-slate-50">{p.title}</h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-slate-400">{p.summary}</p>
                  {p.primary && (
                    <button
                      type="button"
                      onClick={() => {
                        sound.playClinicalChime(0);
                        openHub("care");
                      }}
                      className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/50 px-3 py-1.5 text-[12px] font-semibold text-emerald-200 hover:bg-emerald-500/25 transition"
                    >
                      Explore SQUARE MEDTRUST Care <ChevronDown className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  SQUARE MEDTRUST — UNIFIED HUB WITH 3 SUB-TABS                      */
/* ------------------------------------------------------------------ */

function MedTrustHub({ sound, tab, setTab }) {
  const pickTab = (id, i) => {
    setTab(id);
    if (id === "train") sound.playAcademicTone();
    else sound.playClinicalChime(i);
  };

  return (
    <section id="medtrust" className="relative scroll-mt-16 px-4 sm:px-6 py-10 sm:py-14">
      <div className="mx-auto max-w-5xl">
        <Reveal className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/10 px-2.5 py-0.5 text-[9px] sm:text-[10.5px] font-semibold tracking-[0.16em] text-emerald-300">
            <HeartPulse className="h-3 w-3" />
            DEDICATED PATIENT & DOCTOR-CENTRIC SUBSIDIARY
          </span>
          <h2 className="mt-3 text-[34px] leading-none min-[400px]:text-[40px] sm:text-5xl font-extrabold tracking-tight smq-grad-emerald">
            SQUARE MEDTRUST
            <span
              aria-hidden="true"
              className="inline-block rounded-full align-top ml-1 h-2 w-2 sm:h-2.5 sm:w-2.5"
              style={{ marginTop: "0.12em", background: C.crimson, boxShadow: `0 0 10px ${C.crimson}` }}
            />
          </h2>
          <p className="mt-2 text-[10px] sm:text-xs font-semibold tracking-[0.28em] text-cyan-300/90">PRECISION IN EVERY STEP OF CARE</p>
          <p className="mx-auto mt-3 inline-flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-500/[0.07] px-3 py-2 text-[12.5px] sm:text-sm font-semibold leading-snug text-slate-100">
            <Award className="h-4 w-4 shrink-0 text-emerald-300" />
            <span>
              “Guided by Medical Scientists & Specialists — <span className="text-emerald-300">Not Travel Agents.</span>”
            </span>
          </p>
        </Reveal>

        <Reveal delay={120} className="mt-5">
          <div className="smq-glass rounded-3xl p-2 sm:p-3">
            {/* Sub-tabs (also act as summary badges) */}
            <div className="grid grid-cols-3 gap-1 rounded-2xl bg-black/25 p-1" role="tablist" aria-label="SQUARE MEDTRUST services">
              {HUB_TABS.map((t, i) => {
                const on = t.id === tab;
                const Icon = t.icon;
                const academic = t.id === "train";
                return (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => pickTab(t.id, i)}
                    className={`rounded-xl px-1.5 py-2 sm:py-2.5 text-center transition-all duration-300 ${on ? "text-white" : "text-slate-400 hover:text-slate-200"}`}
                    style={
                      on
                        ? {
                            background: academic
                              ? `linear-gradient(140deg, rgba(37,99,235,.55), rgba(0,210,255,.25))`
                              : `linear-gradient(140deg, rgba(16,185,129,.45), rgba(0,210,255,.2))`,
                            boxShadow: `inset 0 0 0 1px ${academic ? "rgba(37,99,235,.7)" : "rgba(16,185,129,.6)"}`,
                          }
                        : undefined
                    }
                  >
                    <Icon className={`mx-auto h-4 w-4 ${on ? (academic ? "text-sky-300" : "text-emerald-300") : "text-slate-500"}`} />
                    <span className="mt-1 block text-[11px] sm:text-[13px] font-semibold leading-tight">{t.label}</span>
                    <span className="block text-[9px] sm:text-[10.5px] text-slate-400 leading-tight">{t.sub}</span>
                  </button>
                );
              })}
            </div>

            <div key={tab} className="smq-swap p-1.5 pt-3 sm:p-2 sm:pt-4">
              {tab === "care" && <CarePanel sound={sound} />}
              {tab === "spec" && <SpecialtiesPanel sound={sound} />}
              {tab === "train" && <TrainingPanel sound={sound} />}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function CarePanel({ sound }) {
  const [sel, setSel] = useState(0);
  const s = SERVICES[sel];
  const SelIcon = s.icon;
  return (
    <div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
        {SERVICES.map((svc, i) => {
          const Icon = svc.icon;
          const on = i === sel;
          return (
            <button
              key={svc.title}
              type="button"
              onClick={() => {
                setSel(i);
                sound.playClinicalChime(i);
              }}
              aria-pressed={on}
              className="smq-glass-hover rounded-2xl p-3 text-left transition-all duration-300"
              style={{
                background: on ? "rgba(16,185,129,.12)" : "rgba(4,13,33,.5)",
                border: `1px solid ${on ? "rgba(16,185,129,.7)" : "rgba(56,189,248,.18)"}`,
                boxShadow: on ? "0 0 22px -8px rgba(16,185,129,.8)" : undefined,
              }}
            >
              <div className="flex items-center justify-between">
                <span className={`grid h-8 w-8 place-items-center rounded-lg ${on ? "bg-emerald-500/20 text-emerald-300" : "bg-white/5 text-cyan-300/80"}`}>
                  <Icon className="h-4 w-4" />
                </span>
                <span className="text-[9.5px] font-semibold tracking-[0.18em] text-slate-600">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <p className="mt-2 text-[12.5px] sm:text-sm font-semibold leading-tight text-slate-50">{svc.title}</p>
              <p className="mt-1 text-[10.5px] leading-snug text-slate-500">{svc.tags[0]}</p>
            </button>
          );
        })}
      </div>
      <div
        key={sel}
        className="smq-swap mt-2 rounded-2xl p-3 sm:p-4"
        style={{ background: "rgba(16,185,129,.07)", border: "1px solid rgba(16,185,129,.3)" }}
        aria-live="polite"
      >
        <div className="flex items-center gap-2">
          <SelIcon className="h-4 w-4 text-emerald-300" />
          <h4 className="text-[14px] font-semibold text-slate-50">{s.title}</h4>
        </div>
        <p className="mt-1.5 text-[13px] leading-relaxed text-slate-300">{s.desc}</p>
        <div className="mt-2 flex flex-wrap gap-1">
          {s.tags.map((t) => (
            <span key={t} className="rounded-md bg-white/5 px-1.5 py-0.5 text-[10.5px] text-cyan-200">
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function SpecialtiesPanel({ sound }) {
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(null);
  const list = filter === "all" ? SPECIALTIES : SPECIALTIES.filter((s) => s.cats.includes(filter));
  const sel = selected != null ? SPECIALTIES[selected] : null;
  const SelIcon = sel?.icon;

  return (
    <div>
      <div className="flex items-center justify-between gap-2">
        <div className="-ml-1.5 sm:ml-0 overflow-x-auto smq-noscroll">
          <div className="flex gap-1.5 px-1.5 sm:px-0 w-max" role="tablist" aria-label="Filter specialties">
            {SPECIALTY_FILTERS.map((f, i) => {
              const on = f.id === filter;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => {
                    setFilter(f.id);
                    setSelected(null);
                    sound.playClinicalChime(i);
                  }}
                  className={`whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold transition-all duration-300 ${
                    on ? "text-white" : "text-slate-400 border border-white/10 bg-white/[0.03] hover:text-slate-200"
                  }`}
                  style={on ? { background: `linear-gradient(120deg, ${C.cobalt}, ${C.cyan})`, boxShadow: "0 6px 18px -8px rgba(0,210,255,.8)" } : undefined}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>
        <span className="hidden sm:block shrink-0 text-[11px] text-slate-500 tabular-nums">{list.length} shown</span>
      </div>

      <div key={filter} className="mt-3 flex flex-wrap gap-1.5">
        {list.map((s, i) => {
          const idx = SPECIALTIES.indexOf(s);
          const on = idx === selected;
          const Icon = s.icon;
          return (
            <button
              key={s.name}
              type="button"
              onClick={() => {
                setSelected(on ? null : idx);
                sound.playClinicalChime(idx);
              }}
              aria-pressed={on}
              className="smq-pill flex items-center gap-1 rounded-full px-2.5 py-1.5 text-left text-[11.5px] sm:text-[12.5px] font-medium leading-tight transition-all duration-300"
              style={{
                animationDelay: `${i * 25}ms`,
                color: on ? "#fff" : "#CBD5E1",
                background: on ? "rgba(16,185,129,.18)" : "rgba(4,13,33,.55)",
                border: `1px solid ${on ? "rgba(16,185,129,.8)" : "rgba(56,189,248,.22)"}`,
                boxShadow: on ? "0 0 16px -4px rgba(16,185,129,.8)" : "0 0 10px -7px rgba(0,210,255,.6)",
              }}
            >
              <Icon className={`h-3 w-3 shrink-0 ${on ? "text-emerald-300" : "text-cyan-300/80"}`} />
              {s.name}
            </button>
          );
        })}
      </div>

      {/* Persistent inline preview (no layout jump) */}
      <div
        className="mt-3 min-h-[64px] rounded-2xl px-3 py-2.5 sm:px-4"
        style={{
          background: sel ? "rgba(16,185,129,.08)" : "rgba(255,255,255,.02)",
          border: `1px ${sel ? "solid rgba(16,185,129,.4)" : "dashed rgba(148,163,184,.2)"}`,
        }}
        aria-live="polite"
      >
        {sel ? (
          <div key={sel.name} className="smq-swap flex items-start gap-2.5">
            <SelIcon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
            <div className="min-w-0 flex-1">
              <p className="text-[13.5px] font-semibold leading-snug text-slate-50">{sel.name}</p>
              <div className="mt-1.5 flex flex-wrap gap-1">
                {sel.detail.split(" · ").map((d) => (
                  <span key={d} className="rounded-md bg-white/5 px-1.5 py-0.5 text-[11px] text-cyan-200">
                    {d}
                  </span>
                ))}
              </div>
              <a
                href={waLink(
                  `Hello SQUARE MEDTRUST Specialist Desk,\n\nI would like to ask about treatment in China for: ${sel.name}.\n\nI scanned your digital profile.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sound.playSuccessChord()}
                className="mt-2 inline-flex items-center gap-1 text-[12px] font-semibold text-emerald-300 hover:text-emerald-200"
              >
                <MessageCircle className="h-3.5 w-3.5" /> Ask a specialist about this <ArrowRight className="h-3 w-3" />
              </a>
            </div>
          </div>
        ) : (
          <p className="flex h-full min-h-[44px] items-center gap-2 text-[12px] text-slate-500">
            <Sparkles className="h-3.5 w-3.5 text-cyan-300/60" /> Tap any department to preview key treatments.
          </p>
        )}
      </div>
    </div>
  );
}

function TrainingPanel({ sound }) {
  return (
    <div>
      <div className="flex items-start gap-2.5">
        <span className="rounded-full border border-blue-500/50 bg-blue-600/15 px-2 py-0.5 text-[9px] font-bold tracking-[0.16em] text-sky-300 whitespace-nowrap">
          PHYSICIAN & ACADEMIC WING
        </span>
      </div>
      <p className="mt-2 text-[13px] leading-relaxed text-slate-300">
        Structured clinical training in China for Bangladeshi physicians—from short observerships to advanced specialist programs.
      </p>

      <ol className="mt-3 grid grid-cols-2 lg:grid-cols-4 gap-2">
        {TRAINING_TRACKS.map((t, i) => (
          <li key={t.title}>
            <button
              type="button"
              onClick={() => sound.playAcademicTone()}
              className="relative h-full w-full rounded-2xl p-3 text-left transition-all duration-300 hover:-translate-y-0.5 active:scale-[.98]"
              style={{ background: "rgba(4,13,33,.55)", border: "1px solid rgba(37,99,235,.45)" }}
            >
              <span className="absolute right-2.5 top-2.5 text-[8.5px] font-bold tracking-[0.14em] text-slate-600">L{i + 1}</span>
              <p className="text-[15px] sm:text-base font-bold text-white">{t.duration}</p>
              <p className="mt-0.5 text-[11.5px] leading-snug text-sky-200/85">{t.title}</p>
              <div className="mt-2 h-1 rounded-full bg-white/5 overflow-hidden">
                <div className="h-full rounded-full" style={{ width: `${(i + 1) * 25}%`, background: `linear-gradient(90deg, ${C.cobalt}, ${C.cyan})` }} />
              </div>
            </button>
          </li>
        ))}
      </ol>

      <div className="mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <p className="flex items-start gap-1.5 text-[11.5px] leading-snug text-slate-400">
          <Award className="mt-px h-3.5 w-3.5 shrink-0 text-amber-300/80" />
          Official completion certificate & clinical documentation for local practice.
        </p>
        <a
          href={waLink(
            "Hello SQUARE MEDTRUST Specialist Desk,\n\nI am a physician interested in the International Doctors Training program in China. Please share the available tracks and next intake.\n\nI scanned your digital profile."
          )}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => sound.playSuccessChord()}
          className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full px-4 py-2 text-[12.5px] font-semibold text-white transition hover:brightness-110"
          style={{ background: C.cobalt, boxShadow: "0 8px 24px -10px rgba(37,99,235,.9)" }}
        >
          <MessageCircle className="h-3.5 w-3.5" /> Enquire on WhatsApp <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  4-STEP JOURNEY — COMPACT STEPPER                                   */
/* ------------------------------------------------------------------ */

function Journey({ sound }) {
  return (
    <section id="journey" className="relative scroll-mt-16 px-4 sm:px-6 py-10 sm:py-14">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="PATIENT JOURNEY" title="Your Seamless Medical Journey in 4 Steps" />

        <ol className="relative mt-5 grid gap-3 lg:grid-cols-4">
          {/* connector: vertical on mobile, horizontal on desktop */}
          <span
            className="lg:hidden absolute left-[19px] top-5 bottom-5 w-px"
            style={{ background: `linear-gradient(to bottom, ${C.cyan}, ${C.emerald})`, boxShadow: "0 0 8px rgba(0,210,255,.5)" }}
            aria-hidden="true"
          />
          <span
            className="hidden lg:block absolute top-5 left-[12%] right-[12%] h-px"
            style={{ background: `linear-gradient(90deg, ${C.cyan}, ${C.emerald})`, boxShadow: "0 0 8px rgba(0,210,255,.5)" }}
            aria-hidden="true"
          />
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal as="li" key={s.n} delay={i * 100} className="relative flex lg:flex-col lg:items-center gap-3">
                <button
                  type="button"
                  onClick={() => sound.playClinicalChime(i)}
                  aria-label={`Step ${s.n}`}
                  className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full text-[13px] font-bold text-white tabular-nums"
                  style={{
                    background: `linear-gradient(145deg, ${C.navyDeep}, ${C.navy})`,
                    border: "1px solid rgba(0,210,255,.75)",
                    boxShadow: "0 0 18px -4px rgba(0,210,255,.75)",
                  }}
                >
                  {s.n}
                </button>
                <div className="smq-glass smq-glass-hover flex-1 w-full rounded-2xl p-3 sm:p-3.5">
                  <div className="flex items-center gap-2">
                    <Icon className="h-4 w-4 shrink-0 text-emerald-300" />
                    <h3 className="text-[13.5px] sm:text-sm font-semibold leading-snug text-slate-50">{s.title}</h3>
                  </div>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-slate-400">{s.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  PRIVILEGE + WHATSAPP LEAD GENERATOR                                */
/* ------------------------------------------------------------------ */

function Privilege({ sound }) {
  const [name, setName] = useState("");
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    const who = name.trim().replace(/\s+/g, " ").slice(0, 80) || "a guest";
    const msg =
      `Hello SQUARE MEDTRUST Specialist Desk,\n\n` +
      `I am ${who}, interested in: ${service}.\n\n` +
      `I scanned your digital profile and would like to consult.`;
    sound.playSuccessChord();
    setSent(true);
    window.open(waLink(msg), "_blank", "noopener,noreferrer");
    setTimeout(() => setSent(false), 3200);
  };

  return (
    <section id="privilege" className="relative scroll-mt-16 px-4 sm:px-6 py-10 sm:py-14">
      <div className="mx-auto max-w-2xl">
        <Reveal>
          <div className="smq-gold-frame shadow-[0_30px_80px_-30px_rgba(245,158,11,.45)]">
            <div className="smq-gold-inner p-4 sm:p-7">
              <div
                className="pointer-events-none absolute -top-20 -right-16 h-52 w-52 rounded-full blur-3xl opacity-30"
                style={{ background: "radial-gradient(circle, #F59E0B, transparent 70%)" }}
                aria-hidden="true"
              />
              <span className="relative inline-flex items-center gap-1.5 rounded-full border border-amber-400/50 bg-amber-500/10 px-2.5 py-0.5 text-[9px] sm:text-[10.5px] font-bold tracking-[0.16em] text-amber-300">
                <Crown className="h-3 w-3" />
                EXCLUSIVE CORPORATE & EVENT PRIVILEGE
              </span>
              <h2 className="relative mt-3 text-[21px] sm:text-3xl font-bold leading-tight text-slate-50">
                Complimentary / Discounted{" "}
                <span className="bg-gradient-to-r from-amber-300 via-amber-200 to-emerald-300 bg-clip-text text-transparent">
                  Second Medical Opinion
                </span>
              </h2>
              <p className="relative mt-2 text-[13px] sm:text-[15px] leading-relaxed text-slate-400">
                Receive a comprehensive clinical history analysis & specialist evaluation from our Chinese medical panel—available for
                corporate executives, event guests, and their family members.
              </p>

              <form onSubmit={submit} className="relative mt-4 space-y-2.5">
                <div className="grid gap-2.5 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1 block text-[10px] font-semibold tracking-[0.12em] text-slate-400">YOUR NAME / ORGANIZATION</span>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Dr. Rahman / ABC Group"
                      autoComplete="name"
                      maxLength={80}
                      className="smq-input w-full rounded-xl px-3.5 py-3 text-[15px] text-slate-50 placeholder:text-slate-600"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-[10px] font-semibold tracking-[0.12em] text-slate-400">SELECT SERVICE INTEREST</span>
                    <div className="relative">
                      <select
                        value={service}
                        onChange={(e) => {
                          setService(e.target.value);
                          sound.playClinicalChime(SERVICE_OPTIONS.indexOf(e.target.value));
                        }}
                        className="smq-input w-full appearance-none rounded-xl px-3.5 py-3 pr-9 text-[15px] text-slate-50"
                      >
                        {SERVICE_OPTIONS.map((o) => (
                          <option key={o} value={o}>
                            {o}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    </div>
                  </label>
                </div>
                <button
                  type="submit"
                  className="smq-cta flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-400 px-4 py-3.5 text-[14px] sm:text-base font-semibold text-white hover:from-emerald-400 hover:to-emerald-300 active:scale-[.98] transition"
                >
                  {sent ? (
                    <>
                      <Check className="h-5 w-5" /> Opening WhatsApp…
                    </>
                  ) : (
                    <>
                      <Send className="h-[17px] w-[17px]" /> Connect with Specialist Desk on WhatsApp
                      <ArrowRight className="h-[17px] w-[17px]" />
                    </>
                  )}
                </button>
                <p className="flex items-center justify-center gap-1.5 text-center text-[10.5px] text-slate-500">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-400/70" />
                  Confidential · Reply from a medical specialist, not a sales agent
                </p>
              </form>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  CREDIBILITY + FOOTER                                               */
/* ------------------------------------------------------------------ */

function Credibility({ sound }) {
  const contacts = [
    {
      href: waLink("Hello SQUARE MEDTRUST, I scanned your digital profile and would like to consult."),
      icon: MessageCircle,
      label: "WhatsApp",
      value: WHATSAPP_DISPLAY,
      ext: true,
      accent: "text-emerald-300",
      cta: true,
    },
    { href: `tel:+${WHATSAPP_NUMBER}`, icon: Phone, label: "Hotline", value: WHATSAPP_DISPLAY, accent: "text-cyan-300" },
    { href: `mailto:${EMAIL}`, icon: Mail, label: "Email", value: EMAIL, accent: "text-cyan-300" },
    ...SITES.map((s) => ({ href: s.url, icon: Globe, label: "Website", value: s.label, ext: true, accent: "text-sky-300" })),
  ];

  return (
    <footer id="credibility" className="relative scroll-mt-16 px-4 sm:px-6 pt-10 sm:pt-14 pb-8">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="TRUSTED BY INSTITUTIONS" title="Proven Track Record & Institutional Collaborations" />

        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-2.5">
          {COLLABS.map((c, i) => {
            const Icon = c.icon;
            return (
              <Reveal key={c.name} delay={(i + 1) * 100}>
                <div
                  onClick={() => sound.playAcademicTone()}
                  className="smq-glass smq-glass-hover h-full rounded-2xl p-3.5 flex items-start gap-3 cursor-pointer"
                >
                  <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-cyan-400/10 border border-cyan-400/30 text-cyan-300">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-[14px] font-semibold leading-tight text-slate-50">{c.name}</h3>
                    <p className="text-[10px] font-medium tracking-wide text-cyan-300/70">{c.sub}</p>
                    <p className="mt-1 text-[12.5px] leading-snug text-slate-400">{c.desc}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <Reveal delay={100}>
            <div className="smq-glass rounded-2xl p-4 h-full">
              <div className="flex items-center gap-2 text-cyan-300">
                <Building2 className="h-4 w-4" />
                <p className="text-[10px] font-bold tracking-[0.2em]">CHINA HEADQUARTERS</p>
              </div>
              <p className="mt-1 text-[10.5px] font-semibold tracking-wide text-slate-400">{LEGAL_NAME}</p>
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(`${HQ_ADDRESS} ${HQ_ZIP}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sound.playClinicalChime(1)}
                className="mt-2 flex items-start gap-2 text-[13px] leading-relaxed text-slate-200 hover:text-cyan-200 transition"
              >
                <MapPin className="mt-1 h-3.5 w-3.5 shrink-0 text-slate-500" />
                <span>
                  {HQ_ADDRESS}. <span className="whitespace-nowrap text-slate-400">Zip Code: {HQ_ZIP}</span>
                </span>
              </a>
            </div>
          </Reveal>
          <Reveal delay={200}>
            <div className="smq-glass rounded-2xl p-4 h-full" style={{ borderColor: "rgba(16,185,129,.35)" }}>
              <div className="flex items-center gap-2 text-emerald-300">
                <Building2 className="h-4 w-4" />
                <p className="text-[10px] font-bold tracking-[0.2em]">BANGLADESH OFFICE</p>
              </div>
              <p className="mt-1 text-[10.5px] font-semibold tracking-wide text-slate-400">SQUARE MEDTRUST — Patient & Doctor Desk</p>
              <p className="mt-2 flex items-start gap-2 text-[13px] text-slate-200">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-500" />
                Dhaka, Bangladesh
              </p>
            </div>
          </Reveal>
        </div>

        {/* Contact rail */}
        <Reveal delay={150} className="mt-2.5">
          <div className="smq-glass rounded-2xl p-1.5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0.5">
            {contacts.map((c, i) => {
              const Icon = c.icon;
              return (
                <a
                  key={c.value + c.label}
                  href={c.href}
                  {...(c.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  onClick={() => (c.cta ? sound.playSuccessChord() : sound.playClinicalChime(i))}
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 hover:bg-white/[0.04] transition"
                >
                  <Icon className={`h-[17px] w-[17px] shrink-0 ${c.accent}`} />
                  <span className="min-w-0">
                    <span className="block text-[9px] font-semibold tracking-[0.18em] text-slate-500 uppercase">{c.label}</span>
                    <span className="block truncate text-[13.5px] font-medium text-slate-100 tabular-nums">{c.value}</span>
                  </span>
                </a>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-8 flex flex-col items-center gap-2.5 border-t border-white/5 pt-6 text-center">
          <div className="flex items-center gap-2.5">
            <BrandMark size={26} />
            <span className="flex items-center gap-2 text-[11px] sm:text-[12px] font-bold tracking-[0.14em] text-slate-300">
              <Wordmark dotSize={4} /> <span className="text-slate-600">×</span> <Wordmark name="SQUARE MEDTRUST" dotSize={4} />
            </span>
          </div>
          <p className="max-w-md text-[10.5px] leading-relaxed text-slate-600">
            © 2026 {LEGAL_NAME}. SQUARE MEDTECH & SQUARE MEDTRUST. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/*  ROOT                                                               */
/* ------------------------------------------------------------------ */

export default function SquareMedtrustQR() {
  const sound = useSoundEngine();
  const soundRef = useRef(sound);
  soundRef.current = sound;
  const [entered, setEntered] = useState(false);
  const [hubTab, setHubTab] = useState("care");

  // Hero entrance plays immediately on mount (no gate)
  useEffect(() => {
    const id = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(id);
  }, []);

  // Silent-first audio: unlock + fade in the pad on the first natural interaction.
  // (Browsers only allow audio after a real tap/click/key; scrolling alone can't unlock it.)
  useEffect(() => {
    const events = ["pointerdown", "touchstart", "touchend", "click", "keydown"];
    let done = false;
    const remove = () => events.forEach((e) => window.removeEventListener(e, handler, true));
    function handler() {
      if (done) return;
      soundRef.current.unlock().then(() => {
        if (done || !soundRef.current.isRunning()) return; // retry on the next gesture
        done = true;
        soundRef.current.startAmbient();
        remove();
      });
    }
    events.forEach((e) => window.addEventListener(e, handler, { capture: true, passive: true }));
    return () => {
      done = true;
      remove();
    };
  }, []);

  const openHub = useCallback((tab) => {
    setHubTab(tab);
    scrollToId("medtrust");
  }, []);

  return (
    <div
      className={`smq-root relative min-h-screen text-slate-400 ${entered ? "smq-entered" : ""}`}
      style={{ backgroundColor: C.void, overflowX: "clip" }}
    >
      <style>{STYLES}</style>

      {/* Background layers */}
      <div
        className="fixed inset-0 z-0 pointer-events-none"
        style={{ background: `radial-gradient(ellipse 120% 80% at 50% 0%, ${C.navy} 0%, ${C.navyDeep} 45%, ${C.void} 80%)` }}
        aria-hidden="true"
      />
      <NeuralCanvas />
      <div
        className="fixed inset-x-0 bottom-0 h-1/2 z-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 80% 60% at 50% 100%, rgba(16,185,129,.07), transparent 70%)" }}
        aria-hidden="true"
      />

      <NavBar sound={sound} />

      <main className="relative z-10">
        <Hero />
        <Divider />
        <Ecosystem sound={sound} openHub={openHub} />
        <Divider />
        <MedTrustHub sound={sound} tab={hubTab} setTab={setHubTab} />
        <Divider />
        <Journey sound={sound} />
        <Divider />
        <Privilege sound={sound} />
        <Divider />
        <Credibility sound={sound} />
      </main>
    </div>
  );
}
