import { useEffect, useRef, useState } from "react";

const WA = "https://wa.me/8619811976744";
const wa = (t) => `${WA}?text=${encodeURIComponent(t)}`;

/* ---------- Multi-Language UI Copy (EN, BN, ZH, ID, HI) ---------- */
const LANGUAGES = [
  { code: "EN", label: "English", short: "EN" },
  { code: "BN", label: "বাংলা", short: "বাংলা" },
  { code: "ZH", label: "中文 (简体)", short: "中文" },
  { code: "ID", label: "Indonesia", short: "ID" },
  { code: "HI", label: "हिन्दी", short: "हिन्दी" },
];

const UI_COPY = {
  EN: {
    heroTitle: "Advancing Medical Innovation & Global Healthcare Excellence",
    heroSub:
      "Uniting multidisciplinary clinicians, biomedical engineers, and premier clinical institutions to deliver trusted patient care and medical research.",
    teamBadge: "OUR MULTIDISCIPLINARY TEAM",
    teamTitle: "Clinical & Engineering Foundation",
    ecoBadge: "MEDICAL ECOSYSTEM",
    ecoTitle: "Multidisciplinary Medical Ecosystem",
    wingsBadge: "DEDICATED CLINICAL SUBSIDIARY OF SQUARE MEDTECH",
    wingsTitle: "Two Specialized Wings for Patients & Physicians",
    careBadge: "13 SPECIALIZED PATIENT SERVICES",
    careTitle: "International Patients Care Services",
    careSub:
      "Comprehensive clinical guidance, specialist consultations, and end-to-end hospital coordination tailored for international patients.",
  },
  BN: {
    heroTitle: "আধুনিক মেডিকেল উদ্ভাবন ও বিশ্বমানের চিকিৎসাসেবায় আস্থার প্রতীক",
    heroSub:
      "অভিজ্ঞ চিকিৎসক, বায়োমেডিকেল ইঞ্জিনিয়ার এবং শীর্ষস্থানীয় হাসপাতালের সমন্বয়ে নির্ভরযোগ্য চিকিৎসাসেবা ও ক্লিনিক্যাল গবেষণা।",
    teamBadge: "আমাদের মাল্টিডিসিপ্লিনারি টিম",
    teamTitle: "ক্লিনিক্যাল ও ইঞ্জিনিয়ারিং ফাউন্ডেশন",
    ecoBadge: "মেডিকেল ইকোসিস্টেম",
    ecoTitle: "মাল্টিডিসিপ্লিনারি মেডিকেল ইকোসিস্টেম",
    wingsBadge: "স্কয়ার মেডটেকের বিশেষায়িত ক্লিনিক্যাল শাখা",
    wingsTitle: "রোগী ও চিকিৎসকদের জন্য দুটি বিশেষায়িত উইং",
    careBadge: "১৩টি বিশেষায়িত রোগী সেবা",
    careTitle: "ইন্টারন্যাশনাল পেশেন্টস কেয়ার সার্ভিসেস",
    careSub:
      "আন্তর্জাতিক রোগীদের জন্য বিশেষজ্ঞ চিকিৎসকের পরামর্শ, রিপোর্ট মূল্যায়ন এবং সম্পূর্ণ হাসপাতাল সমন্বয় সেবা।",
  },
  ZH: {
    heroTitle: "推动医疗科技创新，赋能全球卓越临床诊疗",
    heroSub:
      "汇聚多学科临床专家、生物医学工程师与顶尖医疗机构，提供值得信赖的国际患者诊疗与医学研究服务。",
    teamBadge: "多学科专业团队",
    teamTitle: "临床医学与工程研发基石",
    ecoBadge: "医疗生态系统",
    ecoTitle: "多学科综合医疗生态系统",
    wingsBadge: "SQUARE MEDTECH 旗下核心临床机构",
    wingsTitle: "面向国际患者与医生的两大核心板块",
    careBadge: "13项国际患者专属医疗服务",
    careTitle: "国际患者医疗护理服务",
    careSub:
      "为国际患者量身定制的专家会诊、远程医疗咨询及全流程医院转诊协调服务。",
  },
  ID: {
    heroTitle: "Memajukan Inovasi Medis & Keunggulan Layanan Kesehatan Global",
    heroSub:
      "Menyatukan dokter spesialis multidisiplin, insinyur biomedis, dan rumah sakit terkemuka untuk perawatan pasien yang terpercaya.",
    teamBadge: "TIM MULTIDISIPLIN KAMI",
    teamTitle: "Fondasi Klinis & Rekayasa Medis",
    ecoBadge: "EKOSISTEM MEDIS",
    ecoTitle: "Ekosistem Medis Multidisiplin",
    wingsBadge: "ANAK PERUSAHAAN KLINIS SQUARE MEDTECH",
    wingsTitle: "Dua Pilar Khusus untuk Pasien & Dokter",
    careBadge: "13 LAYANAN KHUSUS PASIEN INTERNASIONAL",
    careTitle: "Layanan Perawatan Pasien Internasional",
    careSub:
      "Panduan klinis komprehensif, konsultasi dokter spesialis, dan koordinasi rumah sakit menyeluruh bagi pasien internasional.",
  },
  HI: {
    heroTitle: "चिकित्सा नवाचार और वैश्विक स्वास्थ्य सेवा उत्कृष्टता को आगे बढ़ाना",
    heroSub:
      "विश्वसनीय रोगी देखभाल और नैदानिक अनुसंधान प्रदान करने के लिए बहु-विषयक डॉक्टरों, इंजीनियरों और प्रमुख अस्पतालों का संगम।",
    teamBadge: "हमारी बहु-विषयक टीम",
    teamTitle: "क्लिनिकल और इंजीनियरिंग फाउंडेशन",
    ecoBadge: "मेडिकल इकोसिस्टम",
    ecoTitle: "बहु-विषयक चिकित्सा पारिस्थितिकी तंत्र",
    wingsBadge: "SQUARE MEDTECH की समर्पित क्लिनिकल शाखा",
    wingsTitle: "रोगियों और चिकित्सकों के लिए दो विशेष विंग",
    careBadge: "13 विशेष रोगी सेवाएं",
    careTitle: "अंतर्राष्ट्रीय रोगी देखभाल सेवाएं",
    careSub:
      "अंतर्राष्ट्रीय रोगियों के लिए व्यापक नैदानिक मार्गदर्शन, विशेषज्ञ परामर्श और संपूर्ण अस्पताल समन्वय सेवाएं।",
  },
};

/* ---------- Official Data ---------- */
/* 2 Columns × 3 Specialties Each */
const SPECIALTY_GROUPS = [
  [
    "Cardiovascular Medicine",
    "Ultra-sonography",
    "Dentistry",
  ],
  [
    "Orthopedic Surgery",
    "General Practitioners",
    "Engineering Professionals",
  ],
];

const SUBSIDIARIES = [
  {
    num: "01",
    id: "medtrust",
    logo: "/logos/square-medtrust.png",
    name: "SQUARE MEDTRUST",
    desc: "International Patients Care & Doctors Training",
    color: "#8B1E9B",
    badgeBg: "#F3E1F7",
    cardBg: "linear-gradient(90deg, #FFFFFF 0%, #FAF0FC 62%, #F3D9F9 100%)",
    borderColor: "#D89CE6",
  },
  {
    num: "02",
    id: "advisory",
    logo: "/logos/square-advisory.png",
    name: "SQUARE ADVISORY",
    desc: "Professional R&D & Regulatory Advisory",
    color: "#5246D8",
    badgeBg: "#E9E7FC",
    cardBg: "linear-gradient(90deg, #FFFFFF 0%, #F1F0FE 62%, #E2DFFD 100%)",
    borderColor: "#B3ACF2",
    crop: true,
  },
  {
    num: "03",
    id: "jismt",
    logo: "/logos/jismt.png",
    name: "JOURNAL OF INTERNATIONAL SQUARE MEDTECH",
    desc: "International Peer-Reviewed Journal (jnlsmt.org)",
    color: "#0A84C6",
    badgeBg: "#E1F2FB",
    cardBg: "linear-gradient(90deg, #FFFFFF 0%, #ECF7FD 62%, #D7EEFA 100%)",
    borderColor: "#8CCDF0",
  },
  {
    num: "04",
    id: "great",
    logo: "/logos/great-square.png",
    name: "GREAT SQUARE",
    desc: "Medical Product Sourcing & Equipment",
    color: "#D9820B",
    badgeBg: "#FDF1DF",
    cardBg: "linear-gradient(90deg, #FFFFFF 0%, #FEF7EC 62%, #FBE9CE 100%)",
    borderColor: "#F2C685",
  },
  {
    num: "05",
    id: "edutrust",
    logo: "/logos/square-edutrust.png",
    name: "SQUARE EDUTRUST",
    desc: "International Education Consultation",
    color: "#62A614",
    badgeBg: "#ECF7DF",
    cardBg: "linear-gradient(90deg, #FFFFFF 0%, #F4FAEC 62%, #E5F4D4 100%)",
    borderColor: "#B2DC82",
    crop: true,
  },
];
/* 5 + 5 + 3 Distribution */
const SERVICE_COLUMNS = [
  [
    {
      code: "A",
      name: "Second Medical Opinion",
      bullets: [
        "Independent specialist review of your diagnosis and reports within 7 days before surgery.",
        "Compare multiple expert opinions so you can choose the safest treatment path.",
      ],
    },
    {
      code: "B",
      name: "Multidisciplinary Team (MDT) Coordination",
      bullets: [
        "Specialists across different departments review complex cases together.",
        "Delivers one unified, agreed-upon clinical treatment plan.",
      ],
    },
    {
      code: "C",
      name: "International Physician Online Consultation",
      bullets: [
        "Direct 1:1 online video consultation with experienced physicians in China.",
        "Review reports and get clear guidance without traveling until you feel ready.",
      ],
    },
    {
      code: "D",
      name: "Treatment Customization",
      bullets: [
        "360° comparison of suitable specialists, hospitals, and treatment costs.",
        "Tailored pathways that make both clinical and financial sense.",
      ],
    },
    {
      code: "E",
      name: "Exclusive Treatment",
      bullets: [
        "Access to specialized therapies and advanced procedures not easily found locally.",
        "Direct coordination with leading specialty clinical centers in China.",
      ],
    },
  ],
  [
    {
      code: "F",
      name: "International Medical Tourism",
      bullets: [
        "End-to-end medical travel planning across 5+ countries and 14+ specialties.",
        "Covers hospital admission, travel logistics, and post-treatment follow-up.",
      ],
    },
    {
      code: "G",
      name: "MedTrust Team Quick Evaluation",
      bullets: [
        "Fast specialist review of your uploaded medical reports within 48–72 hours.",
        "Clear outline of feasible treatment options before taking your next step.",
      ],
    },
    {
      code: "H",
      name: "International Doctors Training Program",
      bullets: [
        "Hands-on clinical learning and specialist mentorship across 27+ specialties.",
        "Structured 6-step application process with an official Certificate of Completion.",
      ],
    },
    {
      code: "I",
      name: "Patient Care Coordination In China",
      bullets: [
        "One dedicated coordinator managing hospital appointments, translation, and logistics.",
        "Continuous 24/7 patient support from arrival in China until you return home.",
      ],
    },
    {
      code: "J",
      name: "Hospital Referral & Treatment Coordination",
      bullets: [
        "Independent hospital and specialist matching tailored strictly to your medical case.",
        "Guided through an organized 8-step clinical referral process.",
      ],
    },
  ],
  [
    {
      code: "K",
      name: "Emergency Medical Assistance",
      bullets: [
        "24/7 rapid crisis intervention for urgent medical cases requiring immediate care.",
        "Coordinates emergency hospital admission, specialist response, and evacuation.",
      ],
    },
    {
      code: "L",
      name: "Medical Language Translation Services",
      bullets: [
        "Certified medical linguists translating clinical records accurately across 4+ languages.",
        "On-site medical interpreters ensuring nothing is lost between you and your doctors.",
      ],
    },
    {
      code: "M",
      name: "Medical Documentation & Administrative",
      bullets: [
        "7-step documentation checklist preparing your complete hospital dossier.",
        "Handled by a dedicated case manager so treatment begins without delay.",
      ],
    },
  ],
];
/* ---------- Helpers ---------- */
function useInView(ref, threshold = 0.12) {
  const [v, setV] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setV(true);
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

/* Preserves Original Burgundy/Red Plus Icon on "H" while Converting Dark Navy Text to Pure White */
function SquareMedtechNavbarLogo({ className = "h-8 w-auto sm:h-9" }) {
  const [processedSrc, setProcessedSrc] = useState("/logos/square-medtech.png");

  useEffect(() => {
    const img = new Image();
    img.src = "/logos/square-medtech.png";
    img.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = img.naturalWidth || img.width;
        canvas.height = img.naturalHeight || img.height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0);

        const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const d = imgData.data;

        for (let i = 0; i < d.length; i += 4) {
          const r = d[i];
          const g = d[i + 1];
          const b = d[i + 2];
          const a = d[i + 3];
          if (a === 0) continue;

          const isBurgundyAccent = r - g > 35 && r > b;
          if (!isBurgundyAccent) {
            d[i] = 255;
            d[i + 1] = 255;
            d[i + 2] = 255;
          }
        }
        ctx.putImageData(imgData, 0, 0);
        setProcessedSrc(canvas.toDataURL("image/png"));
      } catch {
        // Fallback to original if canvas is blocked
      }
    };
  }, []);

  return <img src={processedSrc} alt="SQUARE MEDTECH" className={`${className} object-contain`} />;
}

/* Double-Beat Heartbeat ECG Section Divider (2 Distinct Cardiac Pulses) */
function HeartbeatDivider({ bg = "bg-white" }) {
  return (
    <div className={`relative flex h-9 w-full items-center justify-center overflow-hidden ${bg}`} aria-hidden="true">
      <svg viewBox="0 0 1200 44" preserveAspectRatio="none" className="h-full w-full">
        <line x1="0" y1="22" x2="1200" y2="22" stroke="#CBD5E1" strokeWidth="1" />
        <path
          d="M0,22 L420,22 L434,15 L442,22 L450,5 L462,39 L474,3 L485,30 L495,22 L640,22 L654,15 L662,22 L670,5 L682,39 L694,3 L705,30 L715,22 L1200,22"
          fill="none"
          stroke="#1557C0"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="ecg-double-pulse"
        />
      </svg>
    </div>
  );
}

function SubsidiaryLogo({ item }) {
  if (item.crop) {
    return (
      <div className="relative h-10 w-44 shrink-0 overflow-hidden sm:h-11 sm:w-52">
        <img
          src={item.logo}
          alt={item.name}
          className="absolute left-0 top-1/2 w-full -translate-y-1/2 object-contain"
        />
      </div>
    );
  }
  return (
    <div className="flex h-10 w-44 shrink-0 items-center sm:h-11 sm:w-52">
      <img src={item.logo} alt={item.name} className="max-h-full max-w-full object-contain" />
    </div>
  );
}

function WaGlyph({ size = 30 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.6.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.4.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z" />
    </svg>
  );
}
/* ---------- 1. Official Website Navbar (Compact Single-Line Links + Right-Aligned Language Switcher Only) & Hero ---------- */
function NavbarAndHero({ lang, setLang, copy, onNavigate }) {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [langMenu, setLangMenu] = useState(false);

  const navItems = [
    { label: "Home", target: "top", active: true },
    { label: "About Us", target: "team" },
    { label: "Services", target: "services", dropdown: true },
    { label: "Treatments", target: "services" },
    { label: "Stories", target: "ecosystem", dropdown: true },
    { label: "Partners", target: "ecosystem", dropdown: true },
    { label: "Blogs", target: "footer" },
  ];

  const activeLangObj = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];

  return (
    <header id="top" className="relative bg-[#0B2249] text-white">
      <nav className="sticky top-0 z-40 border-b border-white/10 bg-[#0B2249]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-8">
          {/* Left: Preserved Red-Accent Logo + Compact Single-Line Menu Links */}
          <div className="flex items-center gap-6 lg:gap-8">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("top");
              }}
              className="flex shrink-0 items-center"
            >
              <SquareMedtechNavbarLogo className="h-7 w-auto sm:h-8" />
            </a>

            <ul className="hidden items-center gap-5 lg:flex">
              {navItems.map((item) => (
                <li key={item.label} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => onNavigate(item.target)}
                    className={`inline-flex items-center gap-1 whitespace-nowrap text-[13px] font-semibold tracking-wide transition ${
                      item.active ? "text-white" : "text-slate-200 hover:text-sky-300"
                    }`}
                  >
                    {item.label}
                    {item.dropdown && (
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6">
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Multi-Language Switcher Only (No "Need help?" Block) */}
          <div className="relative flex items-center gap-2.5">
            <div className="relative">
              <button
                type="button"
                onClick={() => setLangMenu(!langMenu)}
                aria-expanded={langMenu}
                className="touch-manipulation inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-bold text-white transition hover:border-sky-300 hover:bg-white/15"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
                <span>{activeLangObj.short}</span>
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  style={{ transform: langMenu ? "rotate(180deg)" : "none", transition: "transform 200ms" }}
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>

              {langMenu && (
                <div className="absolute right-0 mt-2 w-40 overflow-hidden rounded-xl border border-slate-200 bg-white py-1 text-[#0B2249] shadow-xl">
                  {LANGUAGES.map((l) => (
                    <button
                      key={l.code}
                      type="button"
                      onClick={() => {
                        setLang(l.code);
                        setLangMenu(false);
                      }}
                      className={`flex w-full items-center justify-between px-3.5 py-2 text-left text-xs font-bold transition ${
                        lang === l.code
                          ? "bg-[#EFF6FF] text-[#1557C0]"
                          : "text-[#0B2249] hover:bg-slate-50"
                      }`}
                    >
                      <span>{l.label}</span>
                      {lang === l.code && <span className="h-2 w-2 rounded-full bg-[#1557C0]" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setMobileMenu(!mobileMenu)}
              aria-label="Toggle Menu"
              className="grid h-8 w-8 place-items-center rounded-lg border border-white/15 bg-white/10 text-white lg:hidden"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                {mobileMenu ? <path d="M18 6L6 18M6 6l12 12" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>

        {mobileMenu && (
          <div className="border-t border-white/10 bg-[#081A38] px-4 py-3 lg:hidden">
            <ul className="grid grid-cols-2 gap-2">
              {navItems.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate(item.target);
                      setMobileMenu(false);
                    }}
                    className="w-full rounded-lg px-3 py-1.5 text-left text-xs font-bold text-slate-100 hover:bg-white/10"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>

      {/* Clean Solid Website Navy Hero Banner */}
      <div className="bg-[#0B2249] px-4 py-6 sm:px-8 sm:py-8">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-[40px]">
            {copy.heroTitle}
          </h1>
          <p className="mx-auto mt-2.5 max-w-2xl text-xs font-medium leading-relaxed text-slate-200 sm:text-sm">
            {copy.heroSub}
          </p>
        </div>
      </div>
    </header>
  );
}

/* ---------- 2. Clinical & Engineering Foundation (2 Columns × 3 Specialties + Right Clinical Photo) ---------- */
function TeamFoundationSection({ copy }) {
  const ref = useRef(null);
  const inView = useInView(ref, 0.12);
  const [imgSrc, setImgSrc] = useState("/logos/img3.png");

  const handleImgFallback = () => {
    if (imgSrc === "/logos/img3.png") setImgSrc("/logos/img3.jpg");
    else if (imgSrc === "/logos/img3.jpg") setImgSrc("/logos/img3.jpeg");
  };

  return (
    <section id="team" ref={ref} className="bg-white px-4 py-8 sm:px-8 sm:py-10">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[1.35fr_0.95fr] lg:gap-8">
          <div>
            <span className="inline-block rounded-md bg-[#EFF6FF] px-2.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#1557C0]">
              {copy.teamBadge}
            </span>
            <h2 className="mt-2 text-xl font-extrabold tracking-tight text-[#0B2249] sm:text-3xl">
              {copy.teamTitle}
            </h2>
            <p className="mt-2 text-sm font-medium leading-relaxed text-[#334155] sm:text-[15px]">
              SQUARE MEDTECH is built by a team of trained healthcare professionals and engineers working together to advance practical MedTech development and clinical care:
            </p>

            {/* 2 Columns × 3 Specialties Each */}
            <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {SPECIALTY_GROUPS.map((group, colIdx) => (
                <div
                  key={colIdx}
                  style={{ animationDelay: `${colIdx * 120}ms` }}
                  className={`${
                    inView ? "soft-slide-up" : "opacity-0"
                  } rounded-2xl bg-[#F1F5FB] px-5 py-3 transition-all duration-300 hover:shadow-[0_10px_24px_-14px_rgba(11,34,73,0.2)]`}
                >
                  {group.map((spec, rowIdx) => (
                    <div
                      key={spec}
                      className={`flex items-center gap-2.5 py-2.5 ${
                        rowIdx < group.length - 1 ? "border-b border-white" : ""
                      }`}
                    >
                      <span className="h-2 w-2 shrink-0 rounded-full bg-[#1557C0]" />
                      <span className="text-sm font-extrabold leading-snug text-[#0B2249] sm:text-[15px]">
                        {spec}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>

            <p className="mt-4 text-xs font-medium leading-relaxed text-[#334155] sm:text-sm">
              Together, our team combines hands-on experience in clinical research, regulatory affairs, medical data management, and direct patient care—focusing on continuous improvement and real-world medical solutions.
            </p>
          </div>

          {/* Right Side: Clinical Team Photo (/logos/img3) */}
          <div
            style={{ animationDelay: "180ms" }}
            className={`${inView ? "soft-slide-up" : "opacity-0"} relative`}
          >
            <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] shadow-[0_18px_38px_-16px_rgba(11,34,73,0.24)]">
              <img
                src={imgSrc}
                onError={handleImgFallback}
                alt="SQUARE MEDTECH Multidisciplinary Clinical Team"
                className="h-full max-h-[370px] w-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 3. Ecosystem Radial Orbit Diagram (Exact Arc-Seated Nodes + Compact Color-Tinted Capsules) ---------- */
function EcosystemOrbitDiagram({ copy }) {
  const ref = useRef(null);
  const inView = useInView(ref, 0.14);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const timer = setInterval(() => {
      setStep((prev) => {
        if (prev >= 5) {
          clearInterval(timer);
          return prev;
        }
        return prev + 1;
      });
    }, 500);
    return () => clearInterval(timer);
  }, [inView]);

  const replayFlow = () => {
    setStep(0);
    setTimeout(() => setStep(1), 120);
    setTimeout(() => setStep(2), 620);
    setTimeout(() => setStep(3), 1120);
    setTimeout(() => setStep(4), 1620);
    setTimeout(() => setStep(5), 2120);
  };

  /* Exact True Convex Arc Geometry:
     Circle Center = (-135, 215), Radius = 215
     Arc starts at y=25 (x = -135 + sqrt(215^2 - 190^2) = -135 + 100.6 = -34.4 -> clipped cleanly at x=12, y=60)
     Let's use Center = (-125, 215), Radius = 215:
     y=25  => x = -125 + sqrt(215^2 - 190^2) = -125 + 100.6 = -24.4 (starts cleanly behind hub circle!)
     y=45  => x = -125 + sqrt(215^2 - 170^2) = -125 + 131.6 = 6.6  (use x=26 with Center=-105, R=215!)
     With Center = (-105, 215), Radius = 215:
     y=15  => x = -105 + sqrt(215^2 - 200^2) = -105 + 78.9 = -26.1
     y=45  => x = -105 + sqrt(215^2 - 170^2) = -105 + 131.6 = 26.6
     y=130 => x = -105 + sqrt(215^2 - 85^2)  = -105 + 197.5 = 92.5
     y=215 => x = -105 + 215                  = 110.0
     y=300 => x = 92.5
     y=385 => x = 26.6
     y=415 => x = -26.1
     Every single circle node sits 100% ON the curved arc line! */
  const orbitBranches = [
    { y: 45, xStart: 26.6, yEnd: 42, color: "#8B1E9B" },
    { y: 130, xStart: 92.5, yEnd: 128, color: "#5246D8" },
    { y: 215, xStart: 110.0, yEnd: 215, color: "#0A84C6" },
    { y: 300, xStart: 92.5, yEnd: 302, color: "#D9820B" },
    { y: 385, xStart: 26.6, yEnd: 388, color: "#62A614" },
  ];

  return (
    <section id="ecosystem" ref={ref} className="bg-[#F8FAFC] px-4 py-8 sm:px-8 sm:py-10">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="inline-block rounded-md bg-[#EFF6FF] px-2.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#1557C0]">
              {copy.ecoBadge}
            </span>
            <h2 className="mt-1.5 text-xl font-extrabold tracking-tight text-[#0B2249] sm:text-3xl">
              {copy.ecoTitle}
            </h2>
            <p className="mt-1 text-xs font-medium text-[#334155] sm:text-sm">
              SQUARE MEDTECH delivers specialized healthcare, research, and sourcing services through five dedicated subsidiaries:
            </p>
          </div>

          <button
            type="button"
            onClick={replayFlow}
            className="touch-manipulation inline-flex items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white px-3.5 py-1.5 text-xs font-extrabold text-[#0B2249] shadow-2xs transition hover:border-[#1557C0] hover:text-[#1557C0]"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
              <path d="M3 3v5h5" />
            </svg>
            Replay Orbit Flow
          </button>
        </div>

        <div className="mt-6 flex flex-col items-center justify-center gap-6 lg:flex-row lg:items-center lg:gap-0">
          {/* Left: Central Hub Circle + Exact Tangent Orbit Arc */}
          <div className="relative flex shrink-0 items-center justify-center">
            <div className="relative z-10 grid h-48 w-48 place-items-center rounded-full border-2 border-[#E2E8F0] bg-white p-5 shadow-[0_18px_40px_-16px_rgba(11,34,73,0.22)] sm:h-56 sm:w-56">
              <svg viewBox="0 0 220 220" className="pointer-events-none absolute -inset-3 h-[calc(100%+24px)] w-[calc(100%+24px)]">
                <circle
                  cx="110"
                  cy="110"
                  r="102"
                  fill="none"
                  stroke="#E2E8F0"
                  strokeWidth="3"
                  strokeDasharray="4 4"
                />
                <circle
                  cx="110"
                  cy="110"
                  r="102"
                  fill="none"
                  stroke="url(#orbitMultiGrad)"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeDasharray="640"
                  strokeDashoffset={640 - (640 * step) / 5}
                  transform="rotate(-90 110 110)"
                  style={{ transition: "stroke-dashoffset 600ms cubic-bezier(.22,1,.36,1)" }}
                />
                <defs>
                  <linearGradient id="orbitMultiGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#8B1E9B" />
                    <stop offset="30%" stopColor="#5246D8" />
                    <stop offset="55%" stopColor="#0A84C6" />
                    <stop offset="80%" stopColor="#D9820B" />
                    <stop offset="100%" stopColor="#62A614" />
                  </linearGradient>
                </defs>
              </svg>

              <div className="flex flex-col items-center text-center">
                <span className="mb-1.5 rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#1557C0]">
                  Parent Hub
                </span>
                <img
                  src="/logos/square-medtech.png"
                  alt="SQUARE MEDTECH"
                  className="w-36 sm:w-44 object-contain"
                />
                <span className="mt-2 text-[11px] font-semibold leading-tight text-[#475569]">
                  MedTech R&amp;D &amp; Healthcare Hub
                </span>
              </div>
            </div>

            {/* Desktop Orbit Arc & 5 Dead-Center Arc Nodes (Center=(-105, 215), R=215) */}
            <svg
              viewBox="0 0 155 430"
              className="-ml-6 hidden h-[430px] w-[155px] shrink-0 lg:block"
              aria-hidden="true"
            >
              <path
                d="M -26.1 15 A 215 215 0 0 1 -26.1 415"
                fill="none"
                stroke="#0B2249"
                strokeWidth="2.2"
                strokeDasharray="520"
                strokeDashoffset={step > 0 ? 0 : 520}
                style={{ transition: "stroke-dashoffset 850ms ease-out" }}
              />

              {orbitBranches.map((branch, idx) => {
                const active = idx < step;
                return (
                  <g key={branch.y}>
                    <line
                      x1={branch.xStart}
                      y1={branch.y}
                      x2="153"
                      y2={branch.yEnd}
                      stroke={branch.color}
                      strokeWidth="2.4"
                      strokeDasharray="140"
                      strokeDashoffset={active ? 0 : 140}
                      style={{ transition: "stroke-dashoffset 500ms ease-out" }}
                    />
                    <circle
                      cx={branch.xStart}
                      cy={branch.y}
                      r={active ? "6.5" : "0"}
                      fill="#FFFFFF"
                      stroke={branch.color}
                      strokeWidth="3.2"
                      style={{ transition: "r 350ms cubic-bezier(.34,1.5,.64,1)" }}
                    />
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Right: 5 Compact, Distinctly Color-Tinted Pill Capsules (Tight Spacing After Logo) */}
          <div className="flex w-full max-w-2xl flex-col gap-3">
            {SUBSIDIARIES.map((sub, idx) => {
              const visible = idx < step;
              return (
                <div
                  key={sub.id}
                  onClick={() => setStep(Math.max(step, idx + 1))}
                  style={{
                    opacity: visible ? 1 : 0,
                    transform: visible ? "translateX(0)" : "translateX(-22px)",
                    background: sub.cardBg,
                    borderColor: sub.borderColor,
                    borderLeftColor: sub.color,
                    transition: "opacity 480ms ease, transform 560ms cubic-bezier(.22,1.25,.36,1)",
                  }}
                  className="flex flex-col gap-2 rounded-full border border-l-[6px] px-4 py-2.5 shadow-[0_8px_20px_-14px_rgba(11,34,73,0.18)] sm:flex-row sm:items-center sm:gap-3.5 sm:px-5"
                >
                  <div className="flex items-center gap-3">
                    <span
                      style={{ backgroundColor: sub.color, color: "#FFFFFF" }}
                      className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-extrabold shadow-2xs"
                    >
                      {sub.num}
                    </span>
                    <SubsidiaryLogo item={sub} />
                  </div>

                  {/* Tightly Adjacent Single-Line Description (No Excessive Gap) */}
                  <div className="flex items-center gap-2 sm:border-l sm:border-slate-300/70 sm:pl-3.5">
                    <span
                      style={{ backgroundColor: sub.color }}
                      className="hidden h-1.5 w-1.5 shrink-0 rounded-full sm:inline-block"
                    />
                    <p className="text-xs font-extrabold text-[#0B2249] sm:whitespace-nowrap sm:text-[13px]">
                      {sub.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
/* ---------- 4. SQUARE MEDTRUST Two Core Wing Cards ---------- */
function MedtrustCoreWings({ copy, onExploreCare }) {
  return (
    <section className="bg-white px-4 py-8 sm:px-8 sm:py-10">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center text-center">
          <span className="inline-block rounded-full bg-[#EFF6FF] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#1557C0]">
            {copy.wingsBadge}
          </span>
          <h2 className="mt-2 text-xl font-extrabold tracking-tight text-[#0B2249] sm:text-3xl">
            {copy.wingsTitle}
          </h2>
          <p className="mt-1.5 max-w-2xl text-xs font-medium text-[#475569] sm:text-sm">
            SQUARE MEDTRUST operates as a patient- and doctor-centric clinical subsidiary focused on two primary pillars:
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 sm:gap-5">
          {/* Card 1: Royal Cobalt Blue */}
          <div className="flex flex-col justify-between rounded-2xl bg-[#1557C0] p-6 text-white shadow-[0_14px_30px_-14px_rgba(21,87,192,0.5)] sm:p-7">
            <div className="flex items-start gap-4">
              <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-white/50 bg-white/10">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 11c0 5.5-7 10-7 10z" />
                  <path d="M12 8v6M9 11h6" />
                </svg>
              </div>
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-200">
                  Wing 01 • Patient Care
                </span>
                <h3 className="mt-1 text-lg font-extrabold sm:text-xl">
                  International Patients Care
                </h3>
                <ul className="mt-2.5 space-y-1.5 text-xs font-medium leading-relaxed text-white/95 sm:text-sm">
                  <li>• Second Medical Opinions &amp; MDT Board Reviews</li>
                  <li>• Online Physician Consultations &amp; Treatment Customization</li>
                  <li>• End-to-End Hospital Referral &amp; Care Coordination in China</li>
                </ul>
              </div>
            </div>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={onExploreCare}
                className="touch-manipulation inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-extrabold text-[#1557C0] shadow-xs transition hover:bg-sky-50"
              >
                View 13 Care Services
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M12 5v14M5 12l7 7 7-7" />
                </svg>
              </button>
            </div>
          </div>

          {/* Card 2: Deep Teal */}
          <div className="flex flex-col justify-between rounded-2xl bg-[#0E8388] p-6 text-white shadow-[0_14px_30px_-14px_rgba(14,131,136,0.5)] sm:p-7">
            <div className="flex items-start gap-4">
              <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-white/50 bg-white/10">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                  <path d="M6 12v5c3 3 9 3 12 0v-5" />
                </svg>
              </div>
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-teal-100">
                  Wing 02 • Medical Fellowship
                </span>
                <h3 className="mt-1 text-lg font-extrabold sm:text-xl">
                  International Doctors Training
                </h3>
                <ul className="mt-2.5 space-y-1.5 text-xs font-medium leading-relaxed text-white/95 sm:text-sm">
                  <li>• Clinical Mentorship &amp; Hands-On Hospital Exposure in China</li>
                  <li>• 27+ Medical Specialties Covered with Structured 6-Step Entry</li>
                  <li>• Official Certificate of Completion for Visiting Physicians</li>
                </ul>
              </div>
            </div>

            <div className="mt-5 flex justify-end">
              <a
                href={wa("Hello SQUARE MEDTRUST, I would like to learn about the International Doctors Training Program.")}
                target="_blank"
                rel="noreferrer"
                className="touch-manipulation inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-extrabold text-[#0E8388] shadow-xs transition hover:bg-teal-50"
              >
                Inquire Training Program
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 5. International Patients Care Services (5 + 5 + 3 & 1 Double-Row Card) ---------- */
function ServicesFaqSection({ copy }) {
  const [openCode, setOpenCode] = useState("");

  const toggleItem = (code) => {
    setOpenCode((prev) => (prev === code ? "" : code));
  };

  return (
    <section id="services" className="bg-[#F8FAFC] px-4 py-8 sm:px-8 sm:py-11" style={{ scrollMarginTop: 64 }}>
      <div className="mx-auto max-w-6xl">
        {/* Main Focus Section Title */}
        <div className="mb-6 flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#1557C0]">
            <span className="h-2 w-2 rounded-full bg-[#1557C0]" />
            {copy.careBadge}
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0B2249] sm:text-3xl lg:text-[34px]">
            {copy.careTitle}
          </h2>
          <p className="mt-1.5 max-w-2xl text-xs font-medium leading-relaxed text-[#475569] sm:text-sm">
            {copy.careSub}
          </p>
        </div>

        {/* 3 Columns: Col 1 (5 Bars) | Col 2 (5 Bars) | Col 3 (3 Bars + 1 Single Card Spanning 2 Rows) */}
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-3 lg:items-start">
          {SERVICE_COLUMNS.map((colServices, colIdx) => (
            <div key={colIdx} className="flex flex-col gap-3">
              {colServices.map((srv) => {
                const isOpen = openCode === srv.code;
                return (
                  <div
                    key={srv.code}
                    className={`rounded-xl border bg-white transition-all duration-200 ${
                      isOpen
                        ? "border-[#1557C0] shadow-[0_10px_24px_-14px_rgba(21,87,192,0.35)]"
                        : "border-[#E2E8F0] hover:border-[#93C5FD]"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleItem(srv.code)}
                      aria-expanded={isOpen}
                      className="touch-manipulation flex min-h-[68px] w-full items-center justify-between gap-3 px-4 py-2.5 text-left focus:outline-none"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-[#EFF6FF] text-[11px] font-extrabold text-[#1557C0]">
                          {srv.code}
                        </span>
                        <span className="line-clamp-2 text-[13px] font-extrabold leading-snug text-[#0B2249] sm:text-sm">
                          {srv.name}
                        </span>
                      </div>

                      <span
                        className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                          isOpen
                            ? "rotate-45 border-[#1557C0] bg-[#1557C0] text-white"
                            : "border-[#93C5FD] bg-white text-[#1557C0]"
                        }`}
                      >
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <path d="M12 5v14M5 12h14" />
                        </svg>
                      </span>
                    </button>

                    <div
                      className="grid transition-[grid-template-rows] duration-300"
                      style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                    >
                      <div className="overflow-hidden">
                        <div className="border-t border-[#F1F5F9] px-4 pb-3.5 pt-2.5">
                          <ul className="space-y-1.5 text-xs font-medium leading-relaxed text-[#334155]">
                            {srv.bullets.map((b) => (
                              <li key={b} className="flex items-start gap-2">
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1557C0]" />
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2">
                            <a
                              href={wa(`Hello SQUARE MEDTRUST, I need details about: ${srv.name}.`)}
                              target="_blank"
                              rel="noreferrer"
                              className="text-[11px] font-bold text-[#475569] hover:text-[#1557C0]"
                            >
                              Ask on WhatsApp
                            </a>

                            <button
                              type="button"
                              onClick={() => {}}
                              className="inline-flex items-center gap-1 text-xs font-extrabold text-[#1557C0] hover:underline"
                            >
                              Read More
                              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                <path d="M5 12h14M12 5l7 7-7 7" />
                              </svg>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Single Double-Row Action Card in Col 3 (Exact 148px Height = 2 Service Bars + Gap) */}
              {colIdx === 2 && (
                <div className="flex min-h-[148px] flex-col justify-between rounded-xl border border-[#BFDBFE] bg-gradient-to-br from-[#EFF6FF] to-[#F0FDFA] p-4 shadow-[0_8px_20px_-14px_rgba(21,87,192,0.2)]">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0B2249]">
                        <span className="h-2 w-2 rounded-full bg-[#25D366]" />
                        Direct Case Coordination
                      </span>
                      <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-extrabold text-[#1557C0]">
                        48–72h Review
                      </span>
                    </div>
                    <p className="mt-2 text-xs font-medium leading-relaxed text-[#334155]">
                      Not sure which service fits your case? Share your medical reports with our clinical team for personalized guidance.
                    </p>
                  </div>

                  <div className="mt-3 flex items-center justify-end">
                    <a
                      href={wa("Hello SQUARE MEDTRUST, I would like to share my medical reports for case coordination.")}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#1557C0] px-4 py-1.5 text-xs font-extrabold text-white transition hover:bg-[#0B2249]"
                    >
                      Consult Coordinator
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </a>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 6. Official Website Footer (Concentric Arcs + Preserved Red-Accent White Logo) ---------- */
function OfficialFooter() {
  const [emailInput, setEmailInput] = useState("");

  return (
    <footer id="footer" className="relative overflow-hidden bg-[#0B2249] text-white">
      <svg
        viewBox="0 0 1440 460"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
        aria-hidden="true"
      >
        {[260, 340, 420, 500, 580, 660, 740, 820].map((radius) => (
          <circle
            key={radius}
            cx="1320"
            cy="520"
            r={radius}
            fill="none"
            stroke="#3B82F6"
            strokeWidth="1.15"
          />
        ))}
      </svg>

      <div className="relative mx-auto max-w-7xl px-4 py-11 sm:px-8 sm:py-14">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-[1.1fr_1.3fr_0.9fr_1.2fr]">
          <div>
            <SquareMedtechNavbarLogo className="h-9 w-auto" />
            <p className="mt-4 text-xs font-extrabold uppercase leading-relaxed tracking-wider text-slate-200">
              SQUARE MEDICAL TECHNOLOGY (SHENZHEN) CO., LTD
            </p>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">
              Advancing medical technology, clinical research, and trusted international patient care between China and Bangladesh.
            </p>
          </div>

          <div>
            <h3 className="text-base font-extrabold text-white">Our Offices</h3>
            <ul className="mt-3.5 space-y-2.5 text-xs leading-relaxed text-slate-200">
              <li className="flex items-center gap-2.5">
                <span className="text-sky-400">📞</span>
                <a href="tel:+8619811976744" className="font-bold hover:text-sky-300">
                  +86 19811976744
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="text-sky-400">✉️</span>
                <a href="mailto:product@squaremedtech.com" className="font-bold hover:text-sky-300">
                  product@squaremedtech.com
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-0.5 text-sky-400">📍</span>
                <span>
                  <strong className="text-white">China:</strong> 436, Building D, No. 48 Gaofu Center, Gonghe Industrial Road, Bao'an, Shenzhen, Guangdong, China. ZIP Code: 518000.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-0.5 text-sky-400">📍</span>
                <span>
                  <strong className="text-white">Dhaka:</strong> Room No: 4, Level 11, Medona Tower, 28 Mohakhali C/A, Dhaka, Bangladesh, Postal Code: 1213.
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-base font-extrabold text-white">Official Portals</h3>
            <ul className="mt-3.5 space-y-2.5 text-xs font-bold text-slate-200">
              <li>
                <a href="https://www.squaremedtech.com" target="_blank" rel="noreferrer" className="hover:text-sky-300 hover:underline">
                  www.squaremedtech.com
                </a>
              </li>
              <li>
                <a href="https://www.squaremedtrust.com" target="_blank" rel="noreferrer" className="hover:text-sky-300 hover:underline">
                  www.squaremedtrust.com
                </a>
              </li>
              <li>
                <a href="https://www.jnlsmt.org" target="_blank" rel="noreferrer" className="hover:text-sky-300 hover:underline">
                  www.jnlsmt.org
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-base font-extrabold text-white">Are You Ready To Start ?</h3>
            <p className="mt-3 text-xs leading-relaxed text-slate-200">
              For medical case evaluations, hospital referrals, or doctor training inquiries, connect with our team directly:
            </p>
            <div className="mt-4 flex items-center rounded-full border border-white/25 bg-white/5 p-1">
              <input
                type="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="Enter Email or Inquiry"
                className="w-full bg-transparent px-3.5 py-1.5 text-xs text-white placeholder-slate-300 focus:outline-none"
              />
              <a
                href={wa(
                  emailInput.trim()
                    ? `Hello SQUARE MEDTRUST, my contact/inquiry is: ${emailInput.trim()}`
                    : "Hello SQUARE MEDTRUST, I would like to connect with your medical team."
                )}
                target="_blank"
                rel="noreferrer"
                className="shrink-0 rounded-full bg-[#1557C0] px-4 py-2 text-xs font-extrabold text-white transition hover:bg-sky-500"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10 bg-[#081A38] px-4 py-3.5 text-xs text-slate-300 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 sm:flex-row">
          <span>Copyright © Square Med Tech | All Rights Reserved</span>
          <a href={WA} target="_blank" rel="noreferrer" className="font-bold text-sky-300 hover:underline">
            Direct WhatsApp Support
          </a>
        </div>
      </div>
    </footer>
  );
}

/* ---------- Main App ---------- */
export default function App() {
  const [lang, setLang] = useState("EN");
  const copy = UI_COPY[lang] || UI_COPY.EN;

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div
      className="min-h-screen overflow-x-hidden bg-white text-[#0B2249]"
      style={{ fontFamily: "'Manrope', system-ui, sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap');

        @keyframes softSlideUp {
          0% { opacity: 0; transform: translateY(16px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .soft-slide-up {
          opacity: 0;
          animation: softSlideUp 560ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        @keyframes ecgDoublePulse {
          0% { stroke-dashoffset: 1200; }
          100% { stroke-dashoffset: 0; }
        }
        .ecg-double-pulse {
          stroke-dasharray: 340 860;
          animation: ecgDoublePulse 3.6s linear infinite;
        }
      `}</style>

      <NavbarAndHero lang={lang} setLang={setLang} copy={copy} onNavigate={scrollToSection} />
      <TeamFoundationSection copy={copy} />
      <HeartbeatDivider bg="bg-white" />
      <EcosystemOrbitDiagram copy={copy} />
      <HeartbeatDivider bg="bg-[#F8FAFC]" />
      <MedtrustCoreWings copy={copy} onExploreCare={() => scrollToSection("services")} />
      <HeartbeatDivider bg="bg-white" />
      <ServicesFaqSection copy={copy} />
      <OfficialFooter />

      <a
        href={WA}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="touch-manipulation fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_12px_28px_-4px_rgba(37,211,102,0.75)] ring-4 ring-white transition hover:scale-105 sm:bottom-6 sm:right-6 sm:h-16 sm:w-16"
      >
        <WaGlyph size={30} />
      </a>
    </div>
  );
}