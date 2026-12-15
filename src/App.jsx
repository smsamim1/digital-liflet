import { useEffect, useRef, useState } from "react";

const WA = "https://wa.me/8619811976744";
const wa = (t) => `${WA}?text=${encodeURIComponent(t)}`;

/* ---------- Complete Top-to-Bottom Translations (EN, BN, ZH, ID, HI, RU, FR, AR) ---------- */
const LANGUAGES = [
  { code: "EN", label: "English", short: "EN" },
  { code: "BN", label: "বাংলা", short: "বাংলা" },
  { code: "ZH", label: "中文 (简体)", short: "中文" },
  { code: "ID", label: "Indonesia", short: "ID" },
  { code: "HI", label: "हिन्दी", short: "हिन्दी" },
  { code: "RU", label: "Русский", short: "RU" },
  { code: "FR", label: "Français", short: "FR" },
  { code: "AR", label: "العربية", short: "AR" },
];

const TRANSLATIONS = {
  EN: {
    nav: {
      home: "Home",
      about: "About Us",
      services: "Services",
      treatments: "Treatments",
      stories: "Stories",
      partners: "Partners",
      blogs: "Blogs",
    },
    heroTitle: "Your Global Partner for Better Medical Care",
    heroSub:
      "Uniting multidisciplinary clinicians, biomedical engineers, and premier clinical institutions to deliver trusted patient care and medical research.",
    teamBadge: "OUR MULTIDISCIPLINARY TEAM",
    teamTitle: "Clinical & Engineering Foundation",
    teamIntro:
      "SQUARE MEDTECH is built by a team of trained healthcare professionals and engineers working together to advance practical MedTech development and clinical care:",
    teamClosing:
      "Together, our team combines hands-on experience in clinical research, regulatory affairs, medical data management, and direct patient care—focusing on continuous improvement and real-world medical solutions.",
    specialties: [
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
    ],
    ecoBadge: "MEDICAL ECOSYSTEM",
    ecoTitle: "Multidisciplinary Medical Ecosystem",
    ecoSub:
      "SQUARE MEDTECH delivers specialized healthcare, research, and sourcing services through five dedicated subsidiaries:",
    replayOrbit: "Replay Orbit Flow",
    parentHub: "Parent Hub",
    parentHubSub: "MedTech R&D & Healthcare Hub",
    subDesc: {
      medtrust: "International Patients Care & Doctors Training",
      advisory: "Professional R&D & Regulatory Advisory",
      jismt: "International Peer-Reviewed Journal",
      great: "Medical Product Sourcing & Equipment",
      edutrust: "International Education Consultation",
    },
    wingsBadge: "DEDICATED CLINICAL SUBSIDIARY OF SQUARE MEDTECH",
    wingsTitle: "Two Specialized Wings for Patients & Physicians",
    wingsSub:
      "SQUARE MEDTRUST operates as a patient- and doctor-centric clinical subsidiary focused on two primary pillars:",
    wing1Tag: "Wing 01 • Patient Care",
    wing1Title: "International Patients Care",
    wing1Bullets: [
      "Second Medical Opinions & MDT Board Reviews",
      "Online Physician Consultations & Treatment Customization",
      "End-to-End Hospital Referral & Care Coordination in China",
      "Medical Visa Guidance, Travel & Accommodation Support",
    ],
    wing1Btn: "View 13 Care Services",
    wing2Tag: "Wing 02 • Medical Fellowship",
    wing2Title: "International Doctors Care",
    wing2Bullets: [
      "Clinical Doctors Training & Hospital Fellowship in China",
      "Research Consulting, Protocol & Regulatory Advisory",
      "Peer-Reviewed Open-Access Research Journal (JISMT)",
      "Certified Medical Device & Hospital Product Sourcing",
    ],
    wing2Btn: "Inquire Training Program",
    careBadge: "13 SPECIALIZED PATIENT SERVICES",
    careTitle: "International Patients Care Services",
    careSub:
      "Comprehensive clinical guidance, specialist consultations, and end-to-end hospital coordination tailored for international patients.",
    askWa: "Ask on WhatsApp",
    readMore: "Read More",
    coordTitle: "Direct Case Coordination",
    coordBadge: "48–72h Review",
    coordDesc:
      "Not sure which service fits your case? Share your medical reports with our clinical team for personalized guidance.",
    coordBtn: "Consult Coordinator",
    services: {
      A: {
        name: "Second Medical Opinion",
        bullets: [
          "Independent specialist review of your diagnosis and reports within 7 days before surgery.",
          "Compare multiple expert opinions so you can choose the safest treatment path.",
        ],
      },
      B: {
        name: "Multidisciplinary Team (MDT) Coordination",
        bullets: [
          "Specialists across different departments review complex cases together.",
          "Delivers one unified, agreed-upon clinical treatment plan.",
        ],
      },
      C: {
        name: "International Physician Online Consultation",
        bullets: [
          "Direct 1:1 online video consultation with experienced physicians in China.",
          "Review reports and get clear guidance without traveling until you feel ready.",
        ],
      },
      D: {
        name: "Treatment Customization",
        bullets: [
          "360° comparison of suitable specialists, hospitals, and treatment costs.",
          "Tailored pathways that make both clinical and financial sense.",
        ],
      },
      E: {
        name: "Exclusive Treatment",
        bullets: [
          "Access to specialized therapies and advanced procedures not easily found locally.",
          "Direct coordination with leading specialty clinical centers in China.",
        ],
      },
      F: {
        name: "International Medical Tourism",
        bullets: [
          "End-to-end medical travel planning across 5+ countries and 14+ specialties.",
          "Covers hospital admission, travel logistics, and post-treatment follow-up.",
        ],
      },
      G: {
        name: "MedTrust Team Quick Evaluation",
        bullets: [
          "Fast specialist review of your uploaded medical reports within 48–72 hours.",
          "Clear outline of feasible treatment options before taking your next step.",
        ],
      },
      H: {
        name: "International Doctors Training Program",
        bullets: [
          "Hands-on clinical learning and specialist mentorship across 27+ specialties.",
          "Structured 6-step application process with an official Certificate of Completion.",
        ],
      },
      I: {
        name: "Patient Care Coordination In China",
        bullets: [
          "One dedicated coordinator managing hospital appointments, translation, and logistics.",
          "Continuous 24/7 patient support from arrival in China until you return home.",
        ],
      },
      J: {
        name: "Hospital Referral & Treatment Coordination",
        bullets: [
          "Independent hospital and specialist matching tailored strictly to your medical case.",
          "Guided through an organized 8-step clinical referral process.",
        ],
      },
      K: {
        name: "Emergency Medical Assistance",
        bullets: [
          "24/7 rapid crisis intervention for urgent medical cases requiring immediate care.",
          "Coordinates emergency hospital admission, specialist response, and evacuation.",
        ],
      },
      L: {
        name: "Medical Language Translation Services",
        bullets: [
          "Certified medical linguists translating clinical records accurately across 4+ languages.",
          "On-site medical interpreters ensuring nothing is lost between you and your doctors.",
        ],
      },
      M: {
        name: "Medical Documentation & Administrative",
        bullets: [
          "7-step documentation checklist preparing your complete hospital dossier.",
          "Handled by a dedicated case manager so treatment begins without delay.",
        ],
      },
    },
    footerAbout:
      "Advancing medical technology, clinical research, and trusted international patient care between China and Bangladesh.",
    footerOffices: "Our Offices",
    chinaLabel: "China:",
    chinaAddr:
      "436, Building D, No. 48 Gaofu Center, Gonghe Industrial Road, Bao'an, Shenzhen, Guangdong, China. ZIP Code: 518000.",
    dhakaLabel: "Dhaka:",
    dhakaAddr:
      "Room No: 4, Level 11, Medona Tower, 28 Mohakhali C/A, Dhaka, Bangladesh, Postal Code: 1213.",
    footerWebsites: "Official Websites",
    followUs: "Follow Us",
    footerReady: "Are You Ready To Start ?",
    footerReadySub:
      "For medical case evaluations, hospital referrals, or doctor training inquiries, connect with our team directly:",
    emailPlaceholder: "Enter Email or Inquiry",
    contactBtn: "Contact Us",
    copyright: "Copyright © Square Med Tech | All Rights Reserved",
    waSupport: "Direct WhatsApp Support",
  },

  BN: {
    nav: {
      home: "হোম",
      about: "আমাদের সম্পর্কে",
      services: "সেবাসমূহ",
      treatments: "চিকিৎসা",
      stories: "সাফল্যের গল্প",
      partners: "পার্টনার",
      blogs: "ব্লগ",
    },
    heroTitle: "আন্তর্জাতিক মেডিকেল প্রশিক্ষণ ও মেন্টরশিপ",
    heroSub:
      "অভিজ্ঞ চিকিৎসক, বায়োমেডিকেল ইঞ্জিনিয়ার এবং শীর্ষস্থানীয় হাসপাতালের সমন্বয়ে নির্ভরযোগ্য চিকিৎসাসেবা ও ক্লিনিক্যাল গবেষণা।",
    teamBadge: "আমাদের মাল্টিডিসিপ্লিনারি টিম",
    teamTitle: "ক্লিনিক্যাল ও ইঞ্জিনিয়ারিং ফাউন্ডেশন",
    teamIntro:
      "স্কয়ার মেডটেক প্রশিক্ষিত চিকিৎসক ও বায়োমেডিকেল ইঞ্জিনিয়ারদের সমন্বয়ে গঠিত একটি দল, যারা বাস্তবমুখী মেডিকেল প্রযুক্তি ও উন্নত চিকিৎসাসেবা নিশ্চিতে কাজ করছে:",
    teamClosing:
      "আমাদের টিমের ক্লিনিক্যাল গবেষণা, রেগুলেটরি অ্যাফেয়ার্স, মেডিকেল ডেটা ম্যানেজমেন্ট এবং সরাসরি রোগী পরিচর্যার সম্মিলিত অভিজ্ঞতা বিশ্বমানের চিকিৎসা সমাধানে ভূমিকা রাখছে।",
    specialties: [
      [
        "কার্ডিওভাসকুলার মেডিসিন",
        "আল্ট্রা-সোনোগ্রাফি",
        "ডেন্টিস্ট্রি (দন্ত চিকিৎসা)",
      ],
      [
        "অর্থোপেডিক সার্জারি",
        "জেনারেল প্র্যাকটিশনারস",
        "ইঞ্জিনিয়ারিং প্রফেশনালস",
      ],
    ],
    ecoBadge: "মেডিকেল ইকোসিস্টেম",
    ecoTitle: "মাল্টিডিসিপ্লিনারি মেডিকেল ইকোসিস্টেম",
    ecoSub:
      "স্কয়ার মেডটেক পাঁচটি বিশেষায়িত সহযোগী প্রতিষ্ঠানের মাধ্যমে চিকিৎসাসেবা, গবেষণা ও মেডিকেল সোর্সিং পরিচালনা করে:",
    replayOrbit: "অরবিট ফ্লো পুনরায় দেখুন",
    parentHub: "প্যারেন্ট হাব",
    parentHubSub: "মেডটেক গবেষণা ও হেলথকেয়ার হাব",
    subDesc: {
      medtrust: "আন্তর্জাতিক রোগী সেবা ও চিকিৎসক প্রশিক্ষণ",
      advisory: "পেশাদার গবেষণা ও রেগুলেটরি পরামর্শ",
      jismt: "আন্তর্জাতিক পিয়ার-রিভিউড জার্নাল",
      great: "মেডিকেল পণ্য সোর্সিং ও আধুনিক সরঞ্জাম",
      edutrust: "আন্তর্জাতিক উচ্চশিক্ষা পরামর্শ কেন্দ্র",
    },
    wingsBadge: "স্কয়ার মেডটেকের বিশেষায়িত ক্লিনিক্যাল শাখা",
    wingsTitle: "রোগী ও চিকিৎসকদের জন্য দুটি বিশেষায়িত উইং",
    wingsSub:
      "স্কয়ার মেডট্রাস্ট রোগী ও চিকিৎসক-কেন্দ্রিক একটি ক্লিনিক্যাল প্রতিষ্ঠান হিসেবে দুটি প্রধান স্তম্ভে কাজ করে:",
    wing1Tag: "উইং ০১ • রোগী পরিচর্যা",
    wing1Title: "ইন্টারন্যাশনাল পেশেন্টস কেয়ার",
    wing1Bullets: [
      "সেকেন্ড মেডিকেল ওপিনিয়ন ও এমডিটি (MDT) বোর্ড রিভিউ",
      "অনলাইন বিশেষজ্ঞ পরামর্শ ও কাস্টমাইজড চিকিৎসা পরিকল্পনা",
      "চীনে সম্পূর্ণ হাসপাতাল রেফারেল ও চিকিৎসা সমন্বয়",
      "মেডিকেল ভিসা প্রসেসিং, ট্রাভেল ও আবাসন সহায়তা",
    ],
    wing1Btn: "১৩টি সেবা দেখুন",
    wing2Tag: "উইং ০২ • মেডিকেল ফেলোশিপ",
    wing2Title: "ইন্টারন্যাশনাল ডক্টরস কেয়ার",
    wing2Bullets: [
      "চীনের শীর্ষ হাসপাতালে ক্লিনিক্যাল ডক্টরস ট্রেনিং ও ফেলোশিপ",
      "রিসার্চ কনসাল্টিং, প্রোটোকল ও রেগুলেটরি অ্যাডভাইজরি",
      "পিয়ার-রিভিউড ওপেন-অ্যাক্সেস রিসার্চ জার্নাল (JISMT)",
      "সার্টিফাইড মেডিকেল ডিভাইস ও হাসপাতাল প্রোডাক্ট সোর্সিং",
    ],
    wing2Btn: "প্রশিক্ষণ সম্পর্কে জানুন",
    careBadge: "১৩টি বিশেষায়িত রোগী সেবা",
    careTitle: "ইন্টারন্যাশনাল পেশেন্টস কেয়ার সার্ভিসেস",
    careSub:
      "আন্তর্জাতিক রোগীদের জন্য বিশেষজ্ঞ চিকিৎসকের পরামর্শ, রিপোর্ট মূল্যায়ন এবং সম্পূর্ণ হাসপাতাল সমন্বয় সেবা।",
    askWa: "হোয়াটসঅ্যাপে জিজ্ঞাসা করুন",
    readMore: "বিস্তারিত পড়ুন",
    coordTitle: "সরাসরি কেস সমন্বয়",
    coordBadge: "৪৮–৭২ ঘণ্টায় রিভিউ",
    coordDesc:
      "আপনার চিকিৎসার জন্য কোন সেবাটি উপযুক্ত তা বুঝতে পারছেন না? ব্যক্তিগত পরামর্শের জন্য আপনার মেডিকেল রিপোর্ট আমাদের টিমকে পাঠান।",
    coordBtn: "সমন্বয়কের সাথে কথা বলুন",
    services: {
      A: {
        name: "সেকেন্ড মেডিকেল ওপিনিয়ন",
        bullets: [
          "সার্জারির আগে ৭ দিনের মধ্যে বিশেষজ্ঞ চিকিৎসকের মাধ্যমে রিপোর্ট ও রোগ নির্ণয়ের স্বাধীন পর্যালোচনা।",
          "একাধিক বিশেষজ্ঞের মতামত তুলনা করে সবচেয়ে নিরাপদ চিকিৎসা পদ্ধতি বেছে নেওয়ার সুযোগ।",
        ],
      },
      B: {
        name: "মাল্টিডিসিপ্লিনারি টিম (MDT) সমন্বয়",
        bullets: [
          "জটিল রোগের ক্ষেত্রে বিভিন্ন বিভাগের বিশেষজ্ঞ চিকিৎসকরা একসাথে কেস পর্যালোচনা করেন।",
          "সমন্বিত মতামতের ভিত্তিতে একটি সুনির্দিষ্ট ও কার্যকর চিকিৎসা পরিকল্পনা প্রদান করা হয়।",
        ],
      },
      C: {
        name: "আন্তর্জাতিক চিকিৎসকের অনলাইন পরামর্শ",
        bullets: [
          "চীনের অভিজ্ঞ বিশেষজ্ঞ চিকিৎসকদের সাথে সরাসরি ১:১ অনলাইন ভিডিও কনসালটেশন।",
          "বিদেশে ভ্রমণের আগেই রিপোর্ট দেখিয়ে পরিষ্কার চিকিৎসা নির্দেশনা লাভের সুবিধা।",
        ],
      },
      D: {
        name: "চিকিৎসা পরিকল্পনা কাস্টমাইজেশন",
        bullets: [
          "উপযুক্ত বিশেষজ্ঞ, হাসপাতাল এবং চিকিৎসা খরচের ৩৬০° তুলনামূলক বিশ্লেষণ।",
          "রোগীর শারীরিক অবস্থা ও বাজেটের সাথে সামঞ্জস্যপূর্ণ সেরা চিকিৎসা পথ নির্বাচন।",
        ],
      },
      E: {
        name: "এক্সক্লুসিভ ও উন্নত চিকিৎসা",
        bullets: [
          "স্থানীয়ভাবে সহজলভ্য নয় এমন বিশেষায়িত থেরাপি ও আধুনিক চিকিৎসা পদ্ধতির সুযোগ।",
          "চীনের শীর্ষস্থানীয় স্পেশালিটি ক্লিনিক্যাল সেন্টারের সাথে সরাসরি সমন্বয়।",
        ],
      },
      F: {
        name: "ইন্টারন্যাশনাল মেডিকেল ট্যুরিজম",
        bullets: [
          "৫টিরও বেশি দেশ এবং ১৪টিরও বেশি স্পেশালিটিতে সম্পূর্ণ মেডিকেল ভ্রমণ পরিকল্পনা।",
          "হাসপাতালে ভর্তি, ভ্রমণ ব্যবস্থাপনা এবং চিকিৎসা পরবর্তী ফলো-আপ সহায়তা।",
        ],
      },
      G: {
        name: "মেডট্রাস্ট টিম কুইক ইভ্যালুয়েশন",
        bullets: [
          "আপলোড করা মেডিকেল রিপোর্টের ওপর ৪৮–৭২ ঘণ্টার মধ্যে দ্রুত বিশেষজ্ঞ মূল্যায়ন।",
          "পরবর্তী পদক্ষেপ নেওয়ার আগেই সম্ভাব্য চিকিৎসা বিকল্পগুলোর স্পষ্ট ধারণা।",
        ],
      },
      H: {
        name: "ইন্টারন্যাশনাল ডক্টরস ট্রেনিং প্রোগ্রাম",
        bullets: [
          "২৭টিরও বেশি মেডিকেল বিষয়ে হাতে-কলমে ক্লিনিক্যাল শিক্ষা ও বিশেষজ্ঞ মেন্টরশিপ।",
          "৬-ধাপের আবেদন প্রক্রিয়া শেষে অফিশিয়াল সার্টিফিকেট অফ কমপ্লিশন প্রদান।",
        ],
      },
      I: {
        name: "চীনে রোগী পরিচর্যা সমন্বয়",
        bullets: [
          "হাসপাতাল অ্যাপয়েন্টমেন্ট, দোভাষী এবং যাতায়াত ব্যবস্থাপনায় একজন নিবেদিত সমন্বয়কারী।",
          "চীনে পৌঁছানো থেকে শুরু করে দেশে ফেরা পর্যন্ত ২৪/৭ সার্বক্ষণিক সহায়তা।",
        ],
      },
      J: {
        name: "হাসপাতাল রেফারেল ও চিকিৎসা সমন্বয়",
        bullets: [
          "রোগীর কেস অনুযায়ী সম্পূর্ণ নিরপেক্ষভাবে সেরা হাসপাতাল ও বিশেষজ্ঞ নির্বাচন।",
          "৮-ধাপের সুশৃঙ্খল ক্লিনিক্যাল রেফারেল প্রক্রিয়ার মাধ্যমে সম্পূর্ণ গাইডলাইন।",
        ],
      },
      K: {
        name: "জরুরি মেডিকেল সহায়তা",
        bullets: [
          "তাৎক্ষণিক চিকিৎসার প্রয়োজনে ২৪/৭ দ্রুত জরুরি মেডিকেল রেসপন্স ও সহায়তা।",
          "জরুরি হাসপাতালে ভর্তি, বিশেষজ্ঞ টিম প্রস্তুতি এবং মেডিকেল ইভাকুয়েশন সমন্বয়।",
        ],
      },
      L: {
        name: "মেডিকেল ভাষা অনুবাদ সেবা",
        bullets: [
          "৪টিরও বেশি ভাষায় সার্টিফাইড মেডিকেল অনুবাদকের মাধ্যমে নিখুঁত রিপোর্ট অনুবাদ।",
          "হাসপাতালে চিকিৎসকের সাথে যোগাযোগের জন্য সরাসরি মেডিকেল দোভাষী সহায়তা।",
        ],
      },
      M: {
        name: "মেডিকেল ডকুমেন্টেশন ও প্রশাসনিক সহায়তা",
        bullets: [
          "৭-ধাপের চেকলিস্ট অনুযায়ী আপনার সম্পূর্ণ হাসপাতালের নথিপত্র প্রস্তুতি।",
          "নিবেদিত কেস ম্যানেজারের তত্ত্বাবধানে কোনো বিলম্ব ছাড়াই চিকিৎসা শুরু।",
        ],
      },
    },
    footerAbout:
      "চীন ও বাংলাদেশের মধ্যে আধুনিক মেডিকেল প্রযুক্তি, ক্লিনিক্যাল গবেষণা এবং নির্ভরযোগ্য আন্তর্জাতিক চিকিৎসাসেবায় অগ্রণী প্রতিষ্ঠান।",
    footerOffices: "আমাদের অফিসসমূহ",
    chinaLabel: "চীন অফিস:",
    chinaAddr:
      "৪৩৬, বিল্ডিং ডি, নং ৪৮ গাওফু সেন্টার, গংহে ইন্ডাস্ট্রিয়াল রোড, বাওআন, শেনজেন, গুয়াংডং, চীন। জিপ কোড: ৫১৮০০০।",
    dhakaLabel: "ঢাকা অফিস:",
    dhakaAddr:
      "রুম নং: ৪, লেভেল ১১, মেডোনা টাওয়ার, ২৮ মহাখালী বা/এ, ঢাকা, বাংলাদেশ, পোস্টাল কোড: ১২১৩।",
    footerWebsites: "অফিশিয়াল ওয়েবসাইটসমূহ",
    followUs: "অনুসরণ করুন",
    footerReady: "আপনি কি শুরু করতে প্রস্তুত ?",
    footerReadySub:
      "মেডিকেল কেস মূল্যায়ন, হাসপাতাল রেফারেল বা চিকিৎসক প্রশিক্ষণের তথ্যের জন্য সরাসরি যোগাযোগ করুন:",
    emailPlaceholder: "ইমেইল বা প্রশ্ন লিখুন",
    contactBtn: "যোগাযোগ করুন",
    copyright: "কপিরাইট © স্কয়ার মেডটেক | সর্বস্বত্ব সংরক্ষিত",
    waSupport: "সরাসরি হোয়াটসঅ্যাপ সাপোর্ট",
  },

  ZH: {
    nav: {
      home: "首页",
      about: "关于我们",
      services: "医疗服务",
      treatments: "特色诊疗",
      stories: "患者案例",
      partners: "合作伙伴",
      blogs: "医学资讯",
    },
    heroTitle: "国际医学培训与临床导师指导",
    heroSub:
      "汇聚多学科临床专家、生物医学工程师与顶尖医疗机构，提供值得信赖的国际患者诊疗与医学研究服务。",
    teamBadge: "多学科专业团队",
    teamTitle: "临床医学与工程研发基石",
    teamIntro:
      "SQUARE MEDTECH 由经验丰富的临床医疗专家与生物医学工程师共同组建，致力于推动实用型医疗科技研发与高水平临床诊疗：",
    teamClosing:
      "我们的团队融合了临床研究、医疗法规事务、医学数据管理及一线临床诊疗经验，持续专注于医疗创新与实际临床解决方案。",
    specialties: [
      [
        "心血管内科",
        "医学超声诊断科",
        "口腔医学科",
      ],
      [
        "骨外科手术专科",
        "全科临床医师团队",
        "生物医学工程专家",
      ],
    ],
    ecoBadge: "医疗生态系统",
    ecoTitle: "多学科综合医疗生态系统",
    ecoSub:
      "SQUARE MEDTECH 通过旗下五大专业子公司提供全方位的临床诊疗、医学研究与医疗供应链服务：",
    replayOrbit: "重播生态动画",
    parentHub: "核心总部",
    parentHubSub: "医疗科技研发与临床中心",
    subDesc: {
      medtrust: "国际患者医疗护理与国际医师培训",
      advisory: "专业医学研发、临床试验与法规咨询",
      jismt: "国际同行评审医学期刊",
      great: "医疗器械采购与认证医疗产品供应",
      edutrust: "国际医学教育咨询与学术深造通道",
    },
    wingsBadge: "SQUARE MEDTECH 旗下核心临床机构",
    wingsTitle: "面向国际患者与医生的两大核心板块",
    wingsSub:
      "SQUARE MEDTRUST 作为以患者与医生为核心的临床机构，专注于以下两大核心业务支柱：",
    wing1Tag: "板块 01 • 国际患者诊疗",
    wing1Title: "国际患者医疗护理",
    wing1Bullets: [
      "国际第二诊疗意见与多学科专家组 (MDT) 会诊",
      "中外专家远程视频会诊与个性化治疗方案定制",
      "赴华就医全流程医院转诊与临床陪护协调",
      "医疗签证指导、跨境行程安排与住宿协助",
    ],
    wing1Btn: "查看13项患者服务",
    wing2Tag: "板块 02 • 国际医学进修",
    wing2Title: "国际医生临床培训",
    wing2Bullets: [
      "中国顶尖医院国际医生临床培训与专科进修",
      "临床科研咨询、研究方案设计与法规事务指导",
      "国际同行评审开放获取学术期刊 (JISMT)",
      "认证医疗器械与医院医用产品全球采购服务",
    ],
    wing2Btn: "咨询医生培训项目",
    careBadge: "13项国际患者专属医疗服务",
    careTitle: "国际患者医疗护理服务",
    careSub:
      "为国际患者量身定制的专家会诊、远程医疗咨询及全流程医院转诊协调服务。",
    askWa: "WhatsApp 咨询",
    readMore: "查看详情",
    coordTitle: "专属病例协调服务",
    coordBadge: "48–72小时评估",
    coordDesc:
      "不确定哪项服务最适合您的病情？请将您的近期检查报告发送给我们的临床团队，获取专业评估建议。",
    coordBtn: "联系医疗协调员",
    services: {
      A: {
        name: "第二诊疗意见",
        bullets: [
          "手术前7天内由独立专科医生对您的诊断与检查报告进行专业复核。",
          "对比多位权威专家意见，助您选择最安全稳妥的治疗方案。",
        ],
      },
      B: {
        name: "多学科团队 (MDT) 联合会诊",
        bullets: [
          "针对复杂疑难病例，联合不同临床科室专家共同开展综合评估。",
          "为您制定统一、严谨且具可操作性的多学科联合诊疗方案。",
        ],
      },
      C: {
        name: "国际专家远程视频会诊",
        bullets: [
          "与中国资深临床专家进行一对一高清远程视频医学咨询。",
          "无需提前长途奔波即可审阅病历并获得清晰诊疗建议。",
        ],
      },
      D: {
        name: "个性化治疗方案定制",
        bullets: [
          "360°全方位对比匹配合适的专家、医院及预估治疗费用。",
          "兼顾最佳临床疗效与经济合理性的定制化就医路径。",
        ],
      },
      E: {
        name: "前沿与特色专科治疗",
        bullets: [
          "对接当地难以获得的先进医疗技术与前沿临床治疗方案。",
          "直接协调中国顶尖专科临床中心开展针对性治疗。",
        ],
      },
      F: {
        name: "国际跨境医疗旅游",
        bullets: [
          "覆盖5+国家及14+临床专科的全流程跨境医疗出行规划。",
          "涵盖医院预约入院、行程物流安排及术后康复随访。",
        ],
      },
      G: {
        name: "MedTrust 医疗团队快速评估",
        bullets: [
          "上传病历报告后48–72小时内获得专科团队快速临床评估。",
          "在您做出下一步就医决定前明确可行的治疗方向。",
        ],
      },
      H: {
        name: "国际医生临床培训项目",
        bullets: [
          "涵盖27+医学专科的临床实践学习与资深专家一对一带教。",
          "规范的6步申请准入流程，结业颁发官方认证培训证书。",
        ],
      },
      I: {
        name: "在华就医全程护理协调",
        bullets: [
          "专属医疗协调员统筹医院门诊预约、医学翻译与生活行程。",
          "从抵达中国直至顺利康复回国，提供全天候24/7贴心支持。",
        ],
      },
      J: {
        name: "医院转诊与治疗统筹协调",
        bullets: [
          "严格根据病情需求独立匹配最合适的权威医院与主诊专家。",
          "通过严谨的8步临床转诊流程确保就医高效顺畅。",
        ],
      },
      K: {
        name: "紧急医疗救援协助",
        bullets: [
          "针对急重症患者提供24/7快速响应与紧急医疗危机干预。",
          "协调紧急住院绿色通道、专家急救响应及医疗转运。",
        ],
      },
      L: {
        name: "专业医学语言翻译服务",
        bullets: [
          "认证医学语言专家提供4+种语言的病历报告精准翻译。",
          "医院现场专业医学口译陪同，确保医患沟通零误差。",
        ],
      },
      M: {
        name: "医疗文书与行政手续办理",
        bullets: [
          "依据7步医学文书清单为您整理完备的医院入院病历档案。",
          "由专属个案经理全程跟进，确保治疗按时顺利启动。",
        ],
      },
    },
    footerAbout:
      "致力于推动中孟及国际间的医疗科技创新、临床医学研究与值得信赖的国际患者诊疗服务。",
    footerOffices: "办公地址",
    chinaLabel: "中国总部:",
    chinaAddr:
      "中国广东省深圳市宝安区西乡街道共和工业路48号高服中心D栋436室，邮编：518000。",
    dhakaLabel: "达卡办事处:",
    dhakaAddr:
      "孟加拉国达卡市 Mohakhali 商业区 28 号 Medona Tower 11楼 4室，邮编：1213。",
    footerWebsites: "官方网站",
    followUs: "关注我们",
    footerReady: "准备好开启合作或咨询了吗？",
    footerReadySub:
      "如需病例评估、医院转诊或国际医生培训咨询，请直接联系我们的团队：",
    emailPlaceholder: "输入邮箱或咨询内容",
    contactBtn: "联系我们",
    copyright: "版权所有 © Square Med Tech | 保留所有权利",
    waSupport: "WhatsApp 在线支持",
  },

  ID: {
    nav: {
      home: "Beranda",
      about: "Tentang Kami",
      services: "Layanan",
      treatments: "Perawatan",
      stories: "Kisah Pasien",
      partners: "Mitra",
      blogs: "Blog",
    },
    heroTitle: "Pelatihan & Pendampingan Medis Internasional",
    heroSub:
      "Menyatukan dokter spesialis multidisiplin, insinyur biomedis, dan rumah sakit terkemuka untuk perawatan pasien yang terpercaya.",
    teamBadge: "TIM MULTIDISIPLIN KAMI",
    teamTitle: "Fondasi Klinis & Rekayasa Medis",
    teamIntro:
      "SQUARE MEDTECH dibangun oleh tim tenaga medis terlatih dan insinyur biomedis yang bekerja sama untuk memajukan inovasi MedTech dan perawatan klinis:",
    teamClosing:
      "Bersama-sama, tim kami memadukan pengalaman dalam penelitian klinis, regulasi medis, manajemen data kesehatan, dan perawatan pasien langsung.",
    specialties: [
      [
        "Kedokteran Kardiovaskular",
        "Ultrasonografi Medis",
        "Kedokteran Gigi",
      ],
      [
        "Bedah Ortopedi",
        "Dokter Praktik Umum",
        "Profesional Rekayasa Medis",
      ],
    ],
    ecoBadge: "EKOSISTEM MEDIS",
    ecoTitle: "Ekosistem Medis Multidisiplin",
    ecoSub:
      "SQUARE MEDTECH menghadirkan layanan kesehatan, penelitian, dan pengadaan alat medis melalui lima anak perusahaan khusus:",
    replayOrbit: "Putar Ulang Alur",
    parentHub: "Pusat Induk",
    parentHubSub: "Pusat Riset MedTech & Kesehatan",
    subDesc: {
      medtrust: "Perawatan Pasien Internasional & Pelatihan Dokter",
      advisory: "Konsultasi R&D Profesional & Regulasi Medis",
      jismt: "Jurnal Ilmiah Internasional Peer-Reviewed",
      great: "Pengadaan Produk Medis & Peralatan Tersertifikasi",
      edutrust: "Konsultasi Pendidikan Internasional",
    },
    wingsBadge: "ANAK PERUSAHAAN KLINIS SQUARE MEDTECH",
    wingsTitle: "Dua Pilar Khusus untuk Pasien & Dokter",
    wingsSub:
      "SQUARE MEDTRUST beroperasi sebagai unit klinis yang berfokus pada pasien dan dokter melalui dua pilar utama:",
    wing1Tag: "Pilar 01 • Perawatan Pasien",
    wing1Title: "Perawatan Pasien Internasional",
    wing1Bullets: [
      "Opini Medis Kedua & Tinjauan Dewan Dokter Multidisiplin (MDT)",
      "Konsultasi Dokter Online & Kustomisasi Rencana Perawatan",
      "Rujukan Rumah Sakit & Koordinasi Perawatan Lengkap di Tiongkok",
      "Bantuan Visa Medis, Perjalanan & Akomodasi Pasien",
    ],
    wing1Btn: "Lihat 13 Layanan",
    wing2Tag: "Pilar 02 • Pelatihan Medis",
    wing2Title: "Pelatihan Dokter Internasional",
    wing2Bullets: [
      "Pelatihan Klinis Dokter & Fellowship Rumah Sakit di Tiongkok",
      "Konsultasi Riset Klinis, Protokol & Regulasi Medis",
      "Jurnal Riset Open-Access Peer-Reviewed (JISMT)",
      "Pengadaan Perangkat Medis & Produk Rumah Sakit Tersertifikasi",
    ],
    wing2Btn: "Info Program Pelatihan",
    careBadge: "13 LAYANAN KHUSUS PASIEN INTERNASIONAL",
    careTitle: "Layanan Perawatan Pasien Internasional",
    careSub:
      "Panduan klinis komprehensif, konsultasi dokter spesialis, dan koordinasi rumah sakit menyeluruh bagi pasien internasional.",
    askWa: "Tanya via WhatsApp",
    readMore: "Selengkapnya",
    coordTitle: "Koordinasi Kasus Langsung",
    coordBadge: "Tinjauan 48–72 Jam",
    coordDesc:
      "Belum yakin layanan mana yang sesuai? Kirimkan laporan medis Anda kepada tim klinis kami untuk panduan yang dipersonalisasi.",
    coordBtn: "Hubungi Koordinator",
    services: {
      A: {
        name: "Opini Medis Kedua",
        bullets: [
          "Tinjauan spesialis independen atas diagnosis dan laporan Anda dalam 7 hari sebelum operasi.",
          "Bandingkan beberapa pendapat ahli agar Anda dapat memilih jalur perawatan paling aman.",
        ],
      },
      B: {
        name: "Koordinasi Tim Multidisiplin (MDT)",
        bullets: [
          "Dokter spesialis lintas departemen meninjau kasus medis kompleks secara bersama-sama.",
          "Menghasilkan satu rencana perawatan klinis yang terpadu dan disepakati bersama.",
        ],
      },
      C: {
        name: "Konsultasi Online Dokter Internasional",
        bullets: [
          "Konsultasi video online 1:1 langsung dengan dokter berpengalaman di Tiongkok.",
          "Tinjau laporan medis dan dapatkan panduan jelas sebelum melakukan perjalanan.",
        ],
      },
      D: {
        name: "Kustomisasi Perawatan",
        bullets: [
          "Perbandingan 360° dokter spesialis, rumah sakit, dan estimasi biaya perawatan yang sesuai.",
          "Jalur perawatan yang disesuaikan secara klinis maupun finansial.",
        ],
      },
      E: {
        name: "Perawatan Eksklusif",
        bullets: [
          "Akses ke terapi khusus dan prosedur medis lanjutan yang sulit ditemukan secara lokal.",
          "Koordinasi langsung dengan pusat klinis spesialis terkemuka di Tiongkok.",
        ],
      },
      F: {
        name: "Wisata Medis Internasional",
        bullets: [
          "Perencanaan perjalanan medis menyeluruh di 5+ negara dan 14+ spesialisasi.",
          "Mencakup pendaftaran rumah sakit, logistik perjalanan, dan pemantauan pasca-perawatan.",
        ],
      },
      G: {
        name: "Evaluasi Cepat Tim MedTrust",
        bullets: [
          "Tinjauan spesialis cepat atas laporan medis Anda dalam waktu 48–72 jam.",
          "Gambaran jelas opsi perawatan yang tersedia sebelum mengambil langkah berikutnya.",
        ],
      },
      H: {
        name: "Program Pelatihan Dokter Internasional",
        bullets: [
          "Pembelajaran klinis langsung dan bimbingan spesialis di 27+ bidang spesialisasi.",
          "Proses aplikasi 6 langkah terstruktur dengan Sertifikat Penyelesaian resmi.",
        ],
      },
      I: {
        name: "Koordinasi Perawatan Pasien di Tiongkok",
        bullets: [
          "Satu koordinator khusus yang mengelola janji rumah sakit, penerjemahan, dan logistik.",
          "Dukungan pasien 24/7 sejak tiba di Tiongkok hingga kembali ke tanah air.",
        ],
      },
      J: {
        name: "Rujukan Rumah Sakit & Koordinasi Perawatan",
        bullets: [
          "Pencocokan rumah sakit dan dokter spesialis secara independen sesuai kasus medis Anda.",
          "Dipandu melalui proses rujukan klinis 8 langkah yang terorganisir.",
        ],
      },
      K: {
        name: "Bantuan Medis Darurat",
        bullets: [
          "Intervensi krisis cepat 24/7 untuk kasus medis mendesak yang memerlukan penanganan segera.",
          "Mengkoordinasikan penerimaan darurat rumah sakit, tim spesialis, dan evakuasi medis.",
        ],
      },
      L: {
        name: "Layanan Penerjemahan Bahasa Medis",
        bullets: [
          "Ahli bahasa medis bersertifikat menerjemahkan rekam medis secara akurat dalam 4+ bahasa.",
          "Penerjemah medis pendamping di rumah sakit agar komunikasi dengan dokter selalu akurat.",
        ],
      },
      M: {
        name: "Dokumentasi Medis & Administrasi",
        bullets: [
          "Daftar periksa dokumentasi 7 langkah untuk menyiapkan berkas rumah sakit secara lengkap.",
          "Ditangani oleh manajer kasus khusus agar perawatan segera dimulai tanpa hambatan.",
        ],
      },
    },
    footerAbout:
      "Memajukan teknologi medis, penelitian klinis, dan perawatan pasien internasional terpercaya antara Tiongkok dan Bangladesh.",
    footerOffices: "Kantor Kami",
    chinaLabel: "Tiongkok:",
    chinaAddr:
      "436, Gedung D, No. 48 Gaofu Center, Gonghe Industrial Road, Bao'an, Shenzhen, Guangdong, Tiongkok. Kode Pos: 518000.",
    dhakaLabel: "Dhaka:",
    dhakaAddr:
      "Ruang No: 4, Lantai 11, Medona Tower, 28 Mohakhali C/A, Dhaka, Bangladesh, Kode Pos: 1213.",
    footerWebsites: "Situs Web Resmi",
    followUs: "Ikuti Kami",
    footerReady: "Apakah Anda Siap Memulai ?",
    footerReadySub:
      "Untuk evaluasi kasus medis, rujukan rumah sakit, atau pertanyaan pelatihan dokter, hubungi tim kami:",
    emailPlaceholder: "Masukkan Email atau Pertanyaan",
    contactBtn: "Hubungi Kami",
    copyright: "Hak Cipta © Square Med Tech | Hak Cipta Dilindungi",
    waSupport: "Dukungan Langsung WhatsApp",
  },

  HI: {
    nav: {
      home: "होम",
      about: "हमारे बारे में",
      services: "सेवाएं",
      treatments: "उपचार",
      stories: "रोगी अनुभव",
      partners: "भागीदार",
      blogs: "ब्लॉग",
    },
    heroTitle: "अंतर्राष्ट्रीय चिकित्सा प्रशिक्षण और मेंटरशिप",
    heroSub:
      "विश्वसनीय रोगी देखभाल और नैदानिक अनुसंधान प्रदान करने के लिए बहु-विषयक डॉक्टरों, इंजीनियरों और प्रमुख अस्पतालों का संगम।",
    teamBadge: "हमारी बहु-विषयक टीम",
    teamTitle: "क्लिनिकल और इंजीनियरिंग फाउंडेशन",
    teamIntro:
      "SQUARE MEDTECH प्रशिक्षित स्वास्थ्य पेशेवरों और बायोमेडिकल इंजीनियरों की एक टीम द्वारा निर्मित है जो व्यावहारिक मेडटेक विकास और रोगी देखभाल के लिए मिलकर काम कर रही है:",
    teamClosing:
      "हमारी टीम नैदानिक अनुसंधान, नियामक मामलों, चिकित्सा डेटा प्रबंधन और प्रत्यक्ष रोगी देखभाल के अनुभव को जोड़कर वास्तविक चिकित्सा समाधान प्रदान करती है।",
    specialties: [
      [
        "कार्डियोवैस्कुलर मेडिसिन",
        "अल्ट्रा-सोनोग्राफी",
        "दंत चिकित्सा (डेंटिस्ट्री)",
      ],
      [
        "ऑर्थोपेडिक सर्जरी",
        "जनरल प्रैक्टिशनर्स",
        "इंजीनियरिंग प्रोफेशनल्स",
      ],
    ],
    ecoBadge: "मेडिकल इकोसिस्टम",
    ecoTitle: "बहु-विषयक चिकित्सा पारिस्थितिकी तंत्र",
    ecoSub:
      "SQUARE MEDTECH पांच समर्पित सहायक संस्थाओं के माध्यम से विशेष स्वास्थ्य सेवा, अनुसंधान और चिकित्सा उपकरण सेवाएं प्रदान करता है:",
    replayOrbit: "ऑर्बिट फ्लो फिर देखें",
    parentHub: "पैरेंट हब",
    parentHubSub: "मेडटेक अनुसंधान एवं स्वास्थ्य केंद्र",
    subDesc: {
      medtrust: "अंतर्राष्ट्रीय रोगी देखभाल और डॉक्टर प्रशिक्षण",
      advisory: "पेशेवर अनुसंधान एवं नियामक सलाहकार",
      jismt: "अंतर्राष्ट्रीय पीयर-रिव्यूड जर्नल",
      great: "चिकित्सा उत्पाद सोर्सिंग और प्रमाणित उपकरण",
      edutrust: "अंतर्राष्ट्रीय शिक्षा परामर्श केंद्र",
    },
    wingsBadge: "SQUARE MEDTECH की समर्पित क्लिनिकल शाखा",
    wingsTitle: "रोगियों और चिकित्सकों के लिए दो विशेष विंग",
    wingsSub:
      "SQUARE MEDTRUST रोगी- और डॉक्टर-केंद्रित नैदानिक शाखा के रूप में दो मुख्य स्तंभों पर कार्य करता है:",
    wing1Tag: "विंग 01 • रोगी देखभाल",
    wing1Title: "अंतर्राष्ट्रीय रोगी देखभाल",
    wing1Bullets: [
      "द्वितीय चिकित्सा राय (Second Opinion) और MDT बोर्ड समीक्षा",
      "ऑनलाइन डॉक्टर परामर्श और व्यक्तिगत उपचार योजना",
      "चीन में संपूर्ण अस्पताल रेफरल और देखभाल समन्वय",
      "मेडिकल वीज़ा मार्गदर्शन, यात्रा और आवास सहायता",
    ],
    wing1Btn: "13 सेवाएं देखें",
    wing2Tag: "विंग 02 • मेडिकल फेलोशिप",
    wing2Title: "अंतर्राष्ट्रीय डॉक्टर प्रशिक्षण",
    wing2Bullets: [
      "चीन के अस्पतालों में क्लिनिकल डॉक्टर्स ट्रेनिंग और फेलोशिप",
      "रिसर्च कंसल्टिंग, प्रोटोकॉल और रेगुलेटरी एडवाइजरी",
      "पीयर-रिव्यूड ओपन-एक्सेस रिसर्च जर्नल (JISMT)",
      "प्रमाणित मेडिकल डिवाइस और हॉस्पिटल प्रोडक्ट सोर्सिंग",
    ],
    wing2Btn: "प्रशिक्षण की जानकारी लें",
    careBadge: "13 विशेष रोगी सेवाएं",
    careTitle: "अंतर्राष्ट्रीय रोगी देखभाल सेवाएं",
    careSub:
      "अंतर्राष्ट्रीय रोगियों के लिए व्यापक नैदानिक मार्गदर्शन, विशेषज्ञ परामर्श और संपूर्ण अस्पताल समन्वय सेवाएं।",
    askWa: "WhatsApp पर पूछें",
    readMore: "अधिक पढ़ें",
    coordTitle: "प्रत्यक्ष केस समन्वय",
    coordBadge: "48–72 घंटे में समीक्षा",
    coordDesc:
      "निश्चित नहीं हैं कि कौन सी सेवा आपके लिए उपयुक्त है? व्यक्तिगत मार्गदर्शन के लिए अपनी मेडिकल रिपोर्ट हमारी टीम को भेजें।",
    coordBtn: "समन्वयक से बात करें",
    services: {
      A: {
        name: "द्वितीय चिकित्सा राय (Second Medical Opinion)",
        bullets: [
          "सर्जरी से पहले 7 दिनों के भीतर विशेषज्ञ डॉक्टर द्वारा आपके निदान और रिपोर्ट की स्वतंत्र समीक्षा।",
          "सबसे सुरक्षित उपचार मार्ग चुनने के लिए कई विशेषज्ञों की राय की तुलना करें।",
        ],
      },
      B: {
        name: "बहु-विषयक टीम (MDT) समन्वय",
        bullets: [
          "विभिन्न विभागों के विशेषज्ञ जटिल चिकित्सा मामलों की एक साथ समीक्षा करते हैं।",
          "एक एकीकृत और सर्वसम्मत नैदानिक उपचार योजना प्रदान की जाती है।",
        ],
      },
      C: {
        name: "अंतर्राष्ट्रीय चिकित्सक ऑनलाइन परामर्श",
        bullets: [
          "चीन के अनुभवी विशेषज्ञ डॉक्टरों के साथ सीधा 1:1 ऑनलाइन वीडियो परामर्श।",
          "यात्रा करने से पहले रिपोर्ट की समीक्षा करें और स्पष्ट मार्गदर्शन प्राप्त करें।",
        ],
      },
      D: {
        name: "उपचार अनुकूलन (Treatment Customization)",
        bullets: [
          "उपयुक्त विशेषज्ञों, अस्पतालों और उपचार लागत की 360° तुलना।",
          "चिकित्सीय और आर्थिक दोनों दृष्टि से अनुकूल उपचार योजना।",
        ],
      },
      E: {
        name: "विशेष उन्नत उपचार (Exclusive Treatment)",
        bullets: [
          "स्थानीय रूप से दुर्लभ विशेष चिकित्सा पद्धतियों और उन्नत प्रक्रियाओं तक पहुंच।",
          "चीन के प्रमुख विशेष नैदानिक केंद्रों के साथ सीधा समन्वय।",
        ],
      },
      F: {
        name: "अंतर्राष्ट्रीय चिकित्सा पर्यटन",
        bullets: [
          "5+ देशों और 14+ विशेषज्ञताओं में संपूर्ण चिकित्सा यात्रा योजना।",
          "अस्पताल में भर्ती, यात्रा व्यवस्था और उपचार के बाद फॉलो-अप शामिल।",
        ],
      },
      G: {
        name: "MedTrust टीम त्वरित मूल्यांकन",
        bullets: [
          "48–72 घंटों के भीतर आपकी अपलोड की गई मेडिकल रिपोर्ट की त्वरित विशेषज्ञ समीक्षा।",
          "अगला कदम उठाने से पहले संभावित उपचार विकल्पों की स्पष्ट रूपरेखा।",
        ],
      },
      H: {
        name: "अंतर्राष्ट्रीय डॉक्टर प्रशिक्षण कार्यक्रम",
        bullets: [
          "27+ चिकित्सा विशेषज्ञताओं में व्यावहारिक नैदानिक शिक्षा और विशेषज्ञ मेंटरशिप।",
          "6-चरणीय आवेदन प्रक्रिया के साथ आधिकारिक समापन प्रमाण पत्र।",
        ],
      },
      I: {
        name: "चीन में रोगी देखभाल समन्वय",
        bullets: [
          "अस्पताल अपॉइंटमेंट, अनुवाद और लॉजिस्टिक्स संभालने के लिए एक समर्पित समन्वयक।",
          "चीन आगमन से लेकर घर लौटने तक 24/7 निरंतर रोगी सहायता।",
        ],
      },
      J: {
        name: "अस्पताल रेफरल और उपचार समन्वय",
        bullets: [
          "आपके चिकित्सा मामले के अनुसार स्वतंत्र अस्पताल और विशेषज्ञ का चयन।",
          "8-चरणीय व्यवस्थित नैदानिक रेफरल प्रक्रिया के माध्यम से मार्गदर्शन।",
        ],
      },
      K: {
        name: "आपातकालीन चिकित्सा सहायता",
        bullets: [
          "तत्काल देखभाल की आवश्यकता वाले गंभीर मामलों के लिए 24/7 त्वरित सहायता।",
          "आपातकालीन अस्पताल प्रवेश, विशेषज्ञ प्रतिक्रिया और निकासी का समन्वय।",
        ],
      },
      L: {
        name: "चिकित्सा भाषा अनुवाद सेवाएं",
        bullets: [
          "प्रमाणित चिकित्सा भाषाविदों द्वारा 4+ भाषाओं में नैदानिक रिकॉर्ड का सटीक अनुवाद।",
          "अस्पताल में डॉक्टरों के साथ स्पष्ट संवाद के लिए ऑन-साइट चिकित्सा दुभाषिया।",
        ],
      },
      M: {
        name: "चिकित्सा दस्तावेज़ीकरण और प्रशासनिक सहायता",
        bullets: [
          "7-चरणीय चेकलिस्ट के अनुसार आपके संपूर्ण अस्पताल दस्तावेजों की तैयारी।",
          "समर्पित केस मैनेजर द्वारा प्रबंधन ताकि उपचार बिना देरी के शुरू हो सके।",
        ],
      },
    },
    footerAbout:
      "चीन और बांग्लादेश के बीच चिकित्सा प्रौद्योगिकी, नैदानिक अनुसंधान और विश्वसनीय अंतर्राष्ट्रीय रोगी देखभाल को आगे बढ़ाना।",
    footerOffices: "हमारे कार्यालय",
    chinaLabel: "चीन कार्यालय:",
    chinaAddr:
      "436, बिल्डिंग D, नंबर 48 गाओफू सेंटर, गोंगहे इंडस्ट्रियल रोड, बाओआन, शेन्ज़ेन, ग्वांगडोंग, चीन। पिन कोड: 518000।",
    dhakaLabel: "ढाका कार्यालय:",
    dhakaAddr:
      "रूम नंबर: 4, लेवल 11, मेडोना टावर, 28 मोहाखाली C/A, ढाका, बांग्लादेश, पोस्टल कोड: 1213।",
    footerWebsites: "आधिकारिक वेबसाइटें",
    followUs: "हमें फॉलो करें",
    footerReady: "क्या आप शुरू करने के लिए तैयार हैं ?",
    footerReadySub:
      "चिकित्सा केस मूल्यांकन, अस्पताल रेफरल या डॉक्टर प्रशिक्षण जानकारी के लिए सीधे हमारी टीम से जुड़ें:",
    emailPlaceholder: "ईमेल या प्रश्न दर्ज करें",
    contactBtn: "संपर्क करें",
    copyright: "कॉपीराइट © स्क्वायर मेड टेक | सर्वाधिकार सुरक्षित",
    waSupport: "प्रत्यक्ष WhatsApp सहायता",
  },

  RU: {
    nav: {
      home: "Главная",
      about: "О нас",
      services: "Услуги",
      treatments: "Лечение",
      stories: "Истории",
      partners: "Партнёры",
      blogs: "Блог",
    },
    heroTitle: "Международное медицинское обучение и наставничество",
    heroSub:
      "Объединяя врачей разных специальностей, биомедицинских инженеров и ведущие клиники для надёжной медицинской помощи и клинических исследований.",
    teamBadge: "НАША МУЛЬТИДИСЦИПЛИНАРНАЯ КОМАНДА",
    teamTitle: "Клиническая и инженерная база",
    teamIntro:
      "SQUARE MEDTECH создана командой квалифицированных врачей и инженеров, работающих вместе над развитием медицинских технологий и клинической практики:",
    teamClosing:
      "Наша команда сочетает практический опыт в клинических исследованиях, регуляторных вопросах, управлении медицинскими данными и непосредственном лечении пациентов.",
    specialties: [
      [
        "Кардиология",
        "Ультразвуковая диагностика",
        "Стоматология",
      ],
      [
        "Ортопедическая хирургия",
        "Врачи общей практики",
        "Инженеры медицинских систем",
      ],
    ],
    ecoBadge: "МЕДИЦИНСКАЯ ЭКОСИСТЕМА",
    ecoTitle: "Мультидисциплинарная медицинская экосистема",
    ecoSub:
      "SQUARE MEDTECH предоставляет специализированные медицинские, исследовательские и закупочные услуги через пять профильных подразделений:",
    replayOrbit: "Повторить анимацию",
    parentHub: "Главный хаб",
    parentHubSub: "Центр MedTech R&D и здравоохранения",
    subDesc: {
      medtrust: "Лечение иностранных пациентов и обучение врачей",
      advisory: "Профессиональный R&D и регуляторный консалтинг",
      jismt: "Международный рецензируемый научный журнал",
      great: "Поставки медицинского оборудования и изделий",
      edutrust: "Консультации по международному образованию",
    },
    wingsBadge: "КЛИНИЧЕСКОЕ ПОДРАЗДЕЛЕНИЕ SQUARE MEDTECH",
    wingsTitle: "Два специализированных направления для пациентов и врачей",
    wingsSub:
      "SQUARE MEDTRUST работает как клинический центр, ориентированный на пациентов и врачей, по двум ключевым направлениям:",
    wing1Tag: "Направление 01 • Помощь пациентам",
    wing1Title: "Международная помощь пациентам",
    wing1Bullets: [
      "Второе медицинское мнение и консилиумы MDT",
      "Онлайн-консультации врачей и подбор плана лечения",
      "Направление в клиники Китая и полное сопровождение",
      "Помощь с медицинской визой, перелётом и проживанием",
    ],
    wing1Btn: "Посмотреть 13 услуг",
    wing2Tag: "Направление 02 • Стажировки врачей",
    wing2Title: "Международное обучение врачей",
    wing2Bullets: [
      "Клиническое обучение врачей и стажировки в Китае",
      "Научный консалтинг, протоколы и регуляторная поддержка",
      "Рецензируемый научный журнал открытого доступа (JISMT)",
      "Поставки сертифицированного медицинского оборудования",
    ],
    wing2Btn: "Узнать о стажировке",
    careBadge: "13 СПЕЦИАЛИЗИРОВАННЫХ МЕДИЦИНСКИХ УСЛУГ",
    careTitle: "Услуги по лечению иностранных пациентов",
    careSub:
      "Комплексное клиническое сопровождение, консультации профильных специалистов и полная координация лечения в клиниках для иностранных пациентов.",
    askWa: "Спросить в WhatsApp",
    readMore: "Подробнее",
    coordTitle: "Прямая координация случая",
    coordBadge: "Оценка за 48–72 ч",
    coordDesc:
      "Не уверены, какая услуга подходит в вашем случае? Отправьте медицинские заключения нашей клинической команде для персональной рекомендации.",
    coordBtn: "Связаться с координатором",
    services: {
      A: {
        name: "Второе медицинское мнение",
        bullets: [
          "Независимый пересмотр диагноза и медицинских отчётов профильным специалистом в течение 7 дней до операции.",
          "Сравнение мнений нескольких экспертов для выбора наиболее безопасного плана лечения.",
        ],
      },
      B: {
        name: "Координация мультидисциплинарного консилиума (MDT)",
        bullets: [
          "Специалисты из разных отделений совместно рассматривают сложные клинические случаи.",
          "Формируется единый, согласованный план комплексного лечения пациента.",
        ],
      },
      C: {
        name: "Онлайн-консультация международного врача",
        bullets: [
          "Прямая видеоконсультация 1 на 1 с опытными профильными врачами в Китае.",
          "Разбор результатов обследований и чёткие рекомендации ещё до поездки за границу.",
        ],
      },
      D: {
        name: "Индивидуальный подбор лечения",
        bullets: [
          "Всестороннее сравнение подходящих специалистов, клиник и стоимости лечения на 360°.",
          "Персонализированный маршрут, оптимальный как с медицинской, так и с финансовой точки зрения.",
        ],
      },
      E: {
        name: "Эксклюзивные методы лечения",
        bullets: [
          "Доступ к передовым видам терапии и высокотехнологичным процедурам, недоступным на месте.",
          "Прямая координация с ведущими специализированными медицинскими центрами Китая.",
        ],
      },
      F: {
        name: "Международный медицинский туризм",
        bullets: [
          "Организация медицинских поездок полного цикла более чем в 5 странах и по 14+ специальностям.",
          "Включает госпитализацию, логистику перелётов и наблюдение после завершения лечения.",
        ],
      },
      G: {
        name: "Быстрая оценка командой MedTrust",
        bullets: [
          "Оперативный экспертный разбор загруженных медицинских документов в течение 48–72 часов.",
          "Понятный обзор возможных вариантов лечения перед принятием дальнейшего решения.",
        ],
      },
      H: {
        name: "Международная программа обучения врачей",
        bullets: [
          "Практическое клиническое обучение и наставничество специалистов по 27+ направлениям.",
          "Структурированный 6-этапный отбор с выдачей официального сертификата об окончании.",
        ],
      },
      I: {
        name: "Координация лечения пациентов в Китае",
        bullets: [
          "Персональный координатор управляет записью к врачам, переводом и всей логистикой.",
          "Круглосуточная поддержка пациента 24/7 с момента прилёта в Китай до возвращения домой.",
        ],
      },
      J: {
        name: "Направление в клинику и координация лечения",
        bullets: [
          "Независимый подбор клиники и лечащего врача строго под ваш клинический случай.",
          "Сопровождение по чётко организованному 8-этапному процессу медицинской маршрутизации.",
        ],
      },
      K: {
        name: "Экстренная медицинская помощь",
        bullets: [
          "Круглосуточное кризисное реагирование 24/7 для неотложных состояний, требующих срочной помощи.",
          "Координация экстренной госпитализации, выезда специалистов и медицинской эвакуации.",
        ],
      },
      L: {
        name: "Услуги медицинского перевода",
        bullets: [
          "Сертифицированные медицинские переводчики точно переводят истории болезни более чем на 4 языках.",
          "Сопровождение устного медицинского переводчика в клинике для точного общения с врачами.",
        ],
      },
      M: {
        name: "Медицинская документация и администрирование",
        bullets: [
          "Подготовка полного пакета документов для клиники по 7-этапному чек-листу.",
          "Ведение персональным кейс-менеджером для своевременного начала лечения без задержек.",
        ],
      },
    },
    footerAbout:
      "Развитие медицинских технологий, клинических исследований и надёжной международной помощи пациентам между Китаем и Бангладеш.",
    footerOffices: "Наши офисы",
    chinaLabel: "Китай:",
    chinaAddr:
      "436, корпус D, № 48 Gaofu Center, Gonghe Industrial Road, район Баоань, Шэньчжэнь, Гуандун, Китай. Индекс: 518000.",
    dhakaLabel: "Дакка:",
    dhakaAddr:
      "Офис № 4, 11 этаж, Medona Tower, 28 Mohakhali C/A, Дакка, Бангладеш, индекс: 1213.",
    footerWebsites: "Официальные сайты",
    followUs: "Подписывайтесь на нас",
    footerReady: "Готовы начать сотрудничество ?",
    footerReadySub:
      "Для оценки медицинских документов, направления в клинику или записи на обучение свяжитесь с нами:",
    emailPlaceholder: "Введите Email или вопрос",
    contactBtn: "Связаться",
    copyright: "Авторские права © Square Med Tech | Все права защищены",
    waSupport: "Поддержка в WhatsApp",
  },

  FR: {
    nav: {
      home: "Accueil",
      about: "À propos",
      services: "Services",
      treatments: "Traitements",
      stories: "Témoignages",
      partners: "Partenaires",
      blogs: "Blog",
    },
    heroTitle: "Formation Médicale Internationale & Mentorat",
    heroSub:
      "Réunir des cliniciens multidisciplinaires, des ingénieurs biomédicaux et des institutions hospitalières de premier plan pour des soins fiables et la recherche clinique.",
    teamBadge: "NOTRE ÉQUIPE MULTIDISCIPLINAIRE",
    teamTitle: "Fondation Clinique & Ingénierie",
    teamIntro:
      "SQUARE MEDTECH réunit des professionnels de santé qualifiés et des ingénieurs biomédicaux collaborant pour faire progresser le développement MedTech et les soins cliniques :",
    teamClosing:
      "Ensemble, notre équipe combine une solide expérience en recherche clinique, affaires réglementaires, gestion des données médicales et soins directs aux patients.",
    specialties: [
      [
        "Médecine Cardiovasculaire",
        "Échographie Médicale",
        "Chirurgie Dentaire",
      ],
      [
        "Chirurgie Orthopédique",
        "Médecins Généralistes",
        "Ingénieurs Biomédicaux",
      ],
    ],
    ecoBadge: "ÉCOSYSTÈME MÉDICAL",
    ecoTitle: "Écosystème Médical Multidisciplinaire",
    ecoSub:
      "SQUARE MEDTECH déploie des services spécialisés de santé, de recherche et d'approvisionnement à travers cinq filiales dédiées :",
    replayOrbit: "Rejouer l'animation",
    parentHub: "Pôle Central",
    parentHubSub: "Pôle R&D MedTech & Santé",
    subDesc: {
      medtrust: "Soins aux Patients Internationaux & Formation des Médecins",
      advisory: "Conseil Professionnel en R&D & Affaires Réglementaires",
      jismt: "Revue Scientifique Internationale à Comité de Lecture",
      great: "Approvisionnement en Produits & Équipements Médicaux",
      edutrust: "Conseil en Éducation Internationale",
    },
    wingsBadge: "FILIALE CLINIQUE DÉDIÉE DE SQUARE MEDTECH",
    wingsTitle: "Deux Pôles Spécialisés pour Patients & Médecins",
    wingsSub:
      "SQUARE MEDTRUST opère comme une filiale clinique centrée sur les patients et les médecins autour de deux piliers :",
    wing1Tag: "Pôle 01 • Soins aux Patients",
    wing1Title: "Soins aux Patients Internationaux",
    wing1Bullets: [
      "Deuxième avis médical et réunions de concertation (RCP/MDT)",
      "Téléconsultations spécialisées et parcours personnalisé",
      "Orientation hospitalière complète et coordination en Chine",
      "Assistance visa médical, voyage et hébergement sur place",
    ],
    wing1Btn: "Voir les 13 services",
    wing2Tag: "Pôle 02 • Formation Médicale",
    wing2Title: "Formation des Médecins Internationaux",
    wing2Bullets: [
      "Formation clinique des médecins et fellowship en Chine",
      "Conseil en recherche clinique, protocoles et réglementation",
      "Revue scientifique en libre accès à comité de lecture (JISMT)",
      "Approvisionnement en dispositifs et équipements médicaux",
    ],
    wing2Btn: "Découvrir la formation",
    careBadge: "13 SERVICES SPÉCIALISÉS AUX PATIENTS",
    careTitle: "Services de Soins aux Patients Internationaux",
    careSub:
      "Accompagnement clinique complet, consultations de spécialistes et coordination hospitalière de bout en bout pour les patients internationaux.",
    askWa: "Demander sur WhatsApp",
    readMore: "En savoir plus",
    coordTitle: "Coordination Directe de Dossier",
    coordBadge: "Analyse sous 48–72h",
    coordDesc:
      "Vous ne savez pas quel service correspond à votre situation ? Partagez vos rapports médicaux avec notre équipe clinique pour un avis personnalisé.",
    coordBtn: "Consulter un coordinateur",
    services: {
      A: {
        name: "Deuxième Avis Médical",
        bullets: [
          "Révision indépendante de votre diagnostic et de vos examens par un spécialiste sous 7 jours avant chirurgie.",
          "Comparez plusieurs avis d'experts afin de choisir le parcours thérapeutique le plus sûr.",
        ],
      },
      B: {
        name: "Coordination d'Équipe Multidisciplinaire (MDT)",
        bullets: [
          "Des spécialistes de différents services examinent ensemble les dossiers médicaux complexes.",
          "Aboutit à un plan de traitement clinique unifié et validé collégialement.",
        ],
      },
      C: {
        name: "Téléconsultation avec un Médecin International",
        bullets: [
          "Consultation vidéo en ligne 1:1 en direct avec des médecins expérimentés en Chine.",
          "Analyse de vos dossiers et conseils clairs sans avoir à voyager avant d'être prêt.",
        ],
      },
      D: {
        name: "Personnalisation du Traitement",
        bullets: [
          "Comparaison à 360° des spécialistes, hôpitaux et coûts de traitement adaptés à votre cas.",
          "Parcours sur mesure cohérents sur le plan médical comme financier.",
        ],
      },
      E: {
        name: "Traitements Exclusifs & Avancés",
        bullets: [
          "Accès à des thérapies spécialisées et des procédures de pointe difficiles à trouver localement.",
          "Coordination directe avec les meilleurs centres cliniques spécialisés en Chine.",
        ],
      },
      F: {
        name: "Tourisme Médical International",
        bullets: [
          "Organisation complète de voyages médicaux dans plus de 5 pays et 14 spécialités.",
          "Couvre l'admission hospitalière, la logistique de voyage et le suivi post-traitement.",
        ],
      },
      G: {
        name: "Évaluation Rapide par l'Équipe MedTrust",
        bullets: [
          "Analyse spécialisée rapide de vos rapports médicaux sous 48 à 72 heures.",
          "Présentation claire des options thérapeutiques réalisables avant votre décision.",
        ],
      },
      H: {
        name: "Programme International de Formation des Médecins",
        bullets: [
          "Apprentissage clinique pratique et mentorat spécialisé dans plus de 27 disciplines.",
          "Processus d'admission structuré en 6 étapes avec certificat officiel d'accomplissement.",
        ],
      },
      I: {
        name: "Coordination des Soins aux Patients en Chine",
        bullets: [
          "Un coordinateur dédié gère vos rendez-vous hospitaliers, la traduction et la logistique.",
          "Assistance continue 24h/24 et 7j/7 de votre arrivée en Chine jusqu'à votre retour.",
        ],
      },
      J: {
        name: "Orientation Hospitalière & Coordination des Soins",
        bullets: [
          "Sélection indépendante de l'hôpital et du spécialiste strictement adaptés à votre pathologie.",
          "Accompagnement selon un protocole d'orientation clinique structuré en 8 étapes.",
        ],
      },
      K: {
        name: "Assistance Médicale d'Urgence",
        bullets: [
          "Intervention rapide 24h/24 et 7j/7 pour les cas médicaux urgents nécessitant des soins immédiats.",
          "Coordination de l'admission d'urgence, de l'équipe médicale et de l'évacuation sanitaire.",
        ],
      },
      L: {
        name: "Services de Traduction Médicale",
        bullets: [
          "Linguistes médicaux certifiés traduisant avec précision vos dossiers dans plus de 4 langues.",
          "Interprètes médicaux sur place garantissant une communication parfaite avec vos médecins.",
        ],
      },
      M: {
        name: "Documentation Médicale & Gestion Administrative",
        bullets: [
          "Liste de contrôle en 7 étapes pour préparer votre dossier hospitalier complet.",
          "Prise en charge par un gestionnaire dédié afin de démarrer les soins sans délai.",
        ],
      },
    },
    footerAbout:
      "Faire progresser la technologie médicale, la recherche clinique et les soins internationaux de confiance entre la Chine et le Bangladesh.",
    footerOffices: "Nos Bureaux",
    chinaLabel: "Chine :",
    chinaAddr:
      "436, Bâtiment D, N° 48 Gaofu Center, Gonghe Industrial Road, Bao'an, Shenzhen, Guangdong, Chine. Code postal : 518000.",
    dhakaLabel: "Dacca :",
    dhakaAddr:
      "Bureau N° 4, Niveau 11, Medona Tower, 28 Mohakhali C/A, Dacca, Bangladesh, Code postal : 1213.",
    footerWebsites: "Sites Web Officiels",
    followUs: "Suivez-nous",
    footerReady: "Êtes-vous prêt à commencer ?",
    footerReadySub:
      "Pour une évaluation médicale, une orientation hospitalière ou une formation médicale, contactez notre équipe :",
    emailPlaceholder: "Entrez votre email ou demande",
    contactBtn: "Contactez-nous",
    copyright: "Copyright © Square Med Tech | Tous droits réservés",
    waSupport: "Support WhatsApp Direct",
  },

  AR: {
    nav: {
      home: "الرئيسية",
      about: "من نحن",
      services: "الخدمات",
      treatments: "العلاجات",
      stories: "قصص النجاح",
      partners: "الشركاء",
      blogs: "المدونة",
    },
    heroTitle: "التدريب الطبي الدولي والإرشاد السريري",
    heroSub:
      "نجمع نخبة الأطباء متعددي التخصصات ومهندسي الطب الحيوي والمؤسسات الطبية الرائدة لتقديم رعاية موثوقة وأبحاث سريرية متقدمة.",
    teamBadge: "فريقنا متعدد التخصصات",
    teamTitle: "الأساس السريري والهندسي",
    teamIntro:
      "تأسست SQUARE MEDTECH على يد فريق من الأطباء المتخصصين ومهندسي الطب الحيوي الذين يعملون معاً لتطوير التقنيات الطبية والرعاية السريرية:",
    teamClosing:
      "يجمع فريقنا بين الخبرة العملية في الأبحاث السريرية، والشؤون التنظيمية، وإدارة البيانات الطبية، والرعاية المباشرة للمرضى.",
    specialties: [
      [
        "طب القلب والأوعية الدموية",
        "التصوير بالموجات فوق الصوتية",
        "طب وجراحة الأسنان",
      ],
      [
        "جراحة العظام والمفاصل",
        "الأطباء الممارسون العامون",
        "مهندسو التقنيات الطبية",
      ],
    ],
    ecoBadge: "المنظومة الطبية",
    ecoTitle: "المنظومة الطبية المتكاملة متعددة التخصصات",
    ecoSub:
      "تقدم SQUARE MEDTECH خدمات الرعاية الصحية والأبحاث والتوريد الطبي عبر خمس مؤسسات متخصصة تابعة لها:",
    replayOrbit: "إعادة عرض المسار",
    parentHub: "المركز الرئيسي",
    parentHubSub: "مركز أبحاث التقنيات الطبية والرعاية",
    subDesc: {
      medtrust: "رعاية المرضى الدوليين وتدريب الأطباء",
      advisory: "الاستشارات البحثية والتنظيمية المتخصصة",
      jismt: "مجلة علمية دولية محكّمة",
      great: "توريد المنتجات والمعدات الطبية المعتمدة",
      edutrust: "استشارات التعليم الطبي الدولي",
    },
    wingsBadge: "الذراع السريري المتخصص لـ SQUARE MEDTECH",
    wingsTitle: "جناحان متخصصان للمرضى والأطباء",
    wingsSub:
      "تعمل SQUARE MEDTRUST كمؤسسة سريرية تركز على المرضى والأطباء من خلال ركيزتين أساسيتين:",
    wing1Tag: "الجناح 01 • رعاية المرضى",
    wing1Title: "رعاية المرضى الدوليين",
    wing1Bullets: [
      "الرأي الطبي الثاني ومراجعة اللجان الطبية متعددة التخصصات (MDT)",
      "استشارات طبية عبر الإنترنت وتخصيص خطط العلاج",
      "الإحالة إلى المستشفيات وتنسيق الرعاية الكاملة في الصين",
      "المساعدة في التأشيرة الطبية وترتيبات السفر والإقامة",
    ],
    wing1Btn: "استكشف 13 خدمة طبية",
    wing2Tag: "الجناح 02 • الزمالة الطبية",
    wing2Title: "تدريب الأطباء الدوليين",
    wing2Bullets: [
      "التدريب السريري للأطباء وبرامج الزمالة في الصين",
      "الاستشارات البحثية وتطوير البروتوكولات والشؤون التنظيمية",
      "مجلة علمية دولية محكّمة مفتوحة الوصول (JISMT)",
      "توريد الأجهزة والمعدات الطبية المعتمدة للمستشفيات",
    ],
    wing2Btn: "استفسر عن التدريب",
    careBadge: "13 خدمة طبية متخصصة للمرضى",
    careTitle: "خدمات رعاية المرضى الدوليين",
    careSub:
      "توجيه سريري شامل واستشارات طبية متخصصة وتنسيق متكامل مع المستشفيات مصمم خصيصاً للمرضى الدوليين.",
    askWa: "اسأل عبر واتساب",
    readMore: "اقرأ المزيد",
    coordTitle: "تنسيق مباشر للحالات الطبية",
    coordBadge: "مراجعة خلال 48–72 ساعة",
    coordDesc:
      "لست متأكداً من الخدمة الأنسب لحالتك؟ شارك تقاريرك الطبية مع فريقنا السريري للحصول على توجيه مخصص.",
    coordBtn: "تحدث مع المنسق الطبي",
    services: {
      A: {
        name: "الرأي الطبي الثاني",
        bullets: [
          "مراجعة مستقلة من طبيب استشاري لتشخيصك وتقاريرك الطبية خلال 7 أيام قبل الجراحة.",
          "مقارنة آراء عدة خبراء لمساعدتك في اختيار مسار العلاج الأكثر أماناً.",
        ],
      },
      B: {
        name: "تنسيق الفريق الطبي متعدد التخصصات (MDT)",
        bullets: [
          "يجتمع أطباء استشاريون من مختلف الأقسام لمراجعة الحالات الطبية المعقدة معاً.",
          "تقديم خطة علاجية سريرية موحدة ومتفق عليها بدقة.",
        ],
      },
      C: {
        name: "استشارة طبية عبر الإنترنت مع أطباء دوليين",
        bullets: [
          "استشارة فيديو مباشرة وجهاً لوجه (1:1) مع أطباء استشاريين ذوي خبرة في الصين.",
          "مراجعة التقارير والحصول على توجيه واضح دون الحاجة للسفر قبل أن تكون مستعداً.",
        ],
      },
      D: {
        name: "تخصيص خطة العلاج",
        bullets: [
          "مقارنة شاملة بزاوية 360° لأفضل الأطباء والمستشفيات وتكاليف العلاج المناسبة.",
          "مسارات علاجية مصممة خصيصاً لتلائم وضعك الصحي والمالي.",
        ],
      },
      E: {
        name: "العلاجات المتقدمة والحصرية",
        bullets: [
          "الوصول إلى علاجات متخصصة وإجراءات طبية متطورة يصعب توفرها محلياً.",
          "تنسيق مباشر مع أبرز المراكز الطبية التخصصية الرائدة في الصين.",
        ],
      },
      F: {
        name: "السياحة العلاجية الدولية",
        bullets: [
          "تخطيط متكامل للسفر العلاجي عبر أكثر من 5 دول وأكثر من 14 تخصصاً طبياً.",
          "يشمل القبول في المستشفى، وترتيبات السفر، والمتابعة الطبية بعد العلاج.",
        ],
      },
      G: {
        name: "التقييم السريع من فريق MedTrust",
        bullets: [
          "مراجعة سريعة لتقاريرك الطبية المرفوعة من قبل المختصين خلال 48–72 ساعة.",
          "توضيح الخيارات العلاجية المتاحة بدقة قبل اتخاذ خطوتك التالية.",
        ],
      },
      H: {
        name: "برنامج تدريب الأطباء الدوليين",
        bullets: [
          "تدريب سريري عملي وإشراف مباشر من استشاريين في أكثر من 27 تخصصاً طبياً.",
          "نظام تقديم منظم من 6 خطوات مع شهادة إتمام رسمية معتمدة.",
        ],
      },
      I: {
        name: "تنسيق رعاية المرضى داخل الصين",
        bullets: [
          "منسق مخصص لإدارة مواعيد المستشفى والترجمة الطبية والترتيبات اللوجستية.",
          "دعم متواصل للمريض على مدار الساعة 24/7 منذ الوصول إلى الصين وحتى العودة للوطن.",
        ],
      },
      J: {
        name: "الإحالة للمستشفيات وتنسيق العلاج",
        bullets: [
          "اختيار مستقل للمستشفى والطبيب المختص بما يتناسب تماماً مع حالتك الطبية.",
          "إرشاد متكامل عبر عملية إحالة سريرية منظمة من 8 خطوات.",
        ],
      },
      K: {
        name: "المساعدة الطبية الطارئة",
        bullets: [
          "تدخل سريع على مدار الساعة 24/7 للحالات الطبية الحرجة التي تتطلب رعاية فورية.",
          "تنسيق الدخول الطارئ للمستشفى واستجابة الأطباء المختصين والإخلاء الطبي.",
        ],
      },
      L: {
        name: "خدمات الترجمة الطبية المتخصصة",
        bullets: [
          "مترجمون طبيون معتمدون لترجمة السجلات والتقارير الطبية بدقة بأكثر من 4 لغات.",
          "مترجم طبي مرافق في المستشفى لضمان التواصل الدقيق بينك وبين أطبائك.",
        ],
      },
      M: {
        name: "التوثيق الطبي والإجراءات الإدارية",
        bullets: [
          "قائمة تدقيق من 7 خطوات لتجهيز ملفك الطبي الكامل لاعتماده في المستشفى.",
          "إدارة الملف عبر مدير حالة مخصص لضمان بدء العلاج دون أي تأخير.",
        ],
      },
    },
    footerAbout:
      "الريادة في التقنيات الطبية والأبحاث السريرية والرعاية الصحية الدولية الموثوقة بين الصين وبنغلاديش.",
    footerOffices: "مكاتبنا",
    chinaLabel: "مكتب الصين:",
    chinaAddr:
      "436، مبنى D، رقم 48 مركز غاوفو، طريق غونغهي الصناعي، باوان، شنتشن، قوانغدونغ، الصين. الرمز البريدي: 518000.",
    dhakaLabel: "مكتب دكا:",
    dhakaAddr:
      "غرفة رقم 4، الطابق 11، برج ميدونا، 28 موهاخالي، دكا، بنغلاديش، الرمز البريدي: 1213.",
    footerWebsites: "المواقع الإلكترونية الرسمية",
    followUs: "تابعنا",
    footerReady: "هل أنت مستعد للبدء ؟",
    footerReadySub:
      "لتقييم الحالات الطبية أو الإحالة للمستشفيات أو الاستفسار عن تدريب الأطباء، تواصل مع فريقنا مباشرة:",
    emailPlaceholder: "أدخل البريد الإلكتروني أو الاستفسار",
    contactBtn: "تواصل معنا",
    copyright: "حقوق النشر © Square Med Tech | جميع الحقوق محفوظة",
    waSupport: "دعم واتساب المباشر",
  },
};

const SUBSIDIARIES = [
  {
    num: "01",
    id: "medtrust",
    logo: "/logos/square-medtrust.png",
    name: "SQUARE MEDTRUST",
    color: "#8B1E9B",
    cardBg: "linear-gradient(90deg, #FFFFFF 0%, #FAF0FC 62%, #F3D9F9 100%)",
    borderColor: "#D89CE6",
    boxClass: "h-10 w-44 sm:h-11 sm:w-48",
  },
  {
    num: "02",
    id: "advisory",
    logo: "/logos/square-advisory.png",
    name: "SQUARE ADVISORY",
    color: "#5246D8",
    cardBg: "linear-gradient(90deg, #FFFFFF 0%, #F1F0FE 62%, #E2DFFD 100%)",
    borderColor: "#B3ACF2",
    boxClass: "h-10 w-44 sm:h-11 sm:w-48",
  },
  {
    num: "03",
    id: "jismt",
    logo: "/logos/jismt.png",
    name: "JOURNAL OF INTERNATIONAL SQUARE MEDTECH",
    color: "#0A84C6",
    cardBg: "linear-gradient(90deg, #FFFFFF 0%, #ECF7FD 62%, #D7EEFA 100%)",
    borderColor: "#8CCDF0",
    boxClass: "h-10 w-56 sm:h-11 sm:w-[262px]",
    wideScale: true,
  },
  {
    num: "04",
    id: "great",
    logo: "/logos/great-square.png",
    name: "GREAT SQUARE",
    color: "#D9820B",
    cardBg: "linear-gradient(90deg, #FFFFFF 0%, #FEF7EC 62%, #FBE9CE 100%)",
    borderColor: "#F2C685",
    boxClass: "h-6 w-40 sm:h-7 sm:w-44",
  },
  {
    num: "05",
    id: "edutrust",
    logo: "/logos/square-edutrust.png",
    name: "SQUARE EDUTRUST",
    color: "#62A614",
    cardBg: "linear-gradient(90deg, #FFFFFF 0%, #F4FAEC 62%, #E5F4D4 100%)",
    borderColor: "#B2DC82",
    boxClass: "h-10 w-44 sm:h-11 sm:w-48",
  },
];

/* 5 + 5 + 3 Service Column Keys */
const SERVICE_COLUMN_CODES = [
  ["A", "B", "C", "D", "E"],
  ["F", "G", "H", "I", "J"],
  ["K", "L", "M"],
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

/* Automatically Trims Transparent Padding Around Any Logo PNG so Every Logo Renders Large & Equal-Sized */
function AutoTrimmedLogo({ src, alt, boxClass, wideScale = false }) {
  const [trimmedSrc, setTrimmedSrc] = useState(src);

  useEffect(() => {
    const img = new Image();
    img.src = src;
    img.onload = () => {
      try {
        const w = img.naturalWidth || img.width;
        const h = img.naturalHeight || img.height;
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0);

        const data = ctx.getImageData(0, 0, w, h).data;
        let minX = w,
          minY = h,
          maxX = 0,
          maxY = 0;
        let found = false;

        for (let y = 0; y < h; y++) {
          for (let x = 0; x < w; x++) {
            const alpha = data[(y * w + x) * 4 + 3];
            if (alpha > 12) {
              if (x < minX) minX = x;
              if (x > maxX) maxX = x;
              if (y < minY) minY = y;
              if (y > maxY) maxY = y;
              found = true;
            }
          }
        }

        if (found && maxX > minX && maxY > minY) {
          const trimW = maxX - minX + 1;
          const trimH = maxY - minY + 1;
          const out = document.createElement("canvas");
          out.width = trimW;
          out.height = trimH;
          out.getContext("2d").drawImage(canvas, minX, minY, trimW, trimH, 0, 0, trimW, trimH);
          setTrimmedSrc(out.toDataURL("image/png"));
        }
      } catch {
        // Fallback to raw src
      }
    };
  }, [src]);

  return (
    <div className={`flex shrink-0 items-center justify-center overflow-hidden ${boxClass}`}>
      <img
        src={trimmedSrc}
        alt={alt}
        className={`max-h-full w-full object-contain ${wideScale ? "scale-y-125" : ""}`}
      />
    </div>
  );
}

/* Square MedTrust Navbar & Footer Logo */
function SquareMedtechNavbarLogo({ className = "h-7 w-auto sm:h-8" }) {
  const logoPath = "/logos/square-medtrust.png";
  const [processedSrc, setProcessedSrc] = useState(logoPath);

  useEffect(() => {
    const img = new Image();
    img.src = logoPath;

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

          // Preserve original Burgundy/Red accent
          const isBurgundyAccent = r - g > 35 && r > b;

          // Convert other dark logo pixels to white
          if (!isBurgundyAccent) {
            d[i] = 255;
            d[i + 1] = 255;
            d[i + 2] = 255;
          }
        }

        ctx.putImageData(imgData, 0, 0);
        setProcessedSrc(canvas.toDataURL("image/png"));
      } catch {
        setProcessedSrc(logoPath);
      }
    };

    img.onerror = () => {
      setProcessedSrc(logoPath);
    };
  }, []);

  return (
    <img
      src={processedSrc}
      alt="SQUARE MEDTRUST"
      className={`${className} object-contain`}
    />
  );
}

/* Double-Beat Heartbeat ECG Section Divider */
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

function WaGlyph({ size = 30 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.6.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.4.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z" />
    </svg>
  );
}

/* ---------- 1. Official Website Navbar & Hero ---------- */
function NavbarAndHero({ lang, setLang, t, onNavigate }) {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [langMenu, setLangMenu] = useState(false);

  const navItems = [
    { label: t.nav.home, target: "top", active: true },
    { label: t.nav.about, target: "team" },
    { label: t.nav.services, target: "services", dropdown: true },
    { label: t.nav.treatments, target: "services" },
    { label: t.nav.stories, target: "ecosystem", dropdown: true },
    { label: t.nav.partners, target: "ecosystem", dropdown: true },
    { label: t.nav.blogs, target: "footer" },
  ];

  const activeLangObj = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];

  return (
    <header id="top" className="relative bg-[#0B2249] text-white">
      <nav className="sticky top-0 z-40 border-b border-white/10 bg-[#0B2249]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-8">
          <div className="flex items-center gap-6 lg:gap-8">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("top");
              }}
              className="flex shrink-0 items-center focus:outline-none focus-visible:outline-none"
            >
              <SquareMedtechNavbarLogo className="h-7 w-auto sm:h-8" />
            </a>

            <ul className="hidden items-center gap-5 lg:flex">
              {navItems.map((item, i) => (
                <li key={i} className="shrink-0">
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
                <div className="absolute right-0 mt-2 w-44 overflow-hidden rounded-xl border border-slate-200 bg-white py-1 text-[#0B2249] shadow-xl">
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
              {navItems.map((item, i) => (
                <li key={i}>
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
            {t.heroTitle}
          </h1>
          <p className="mx-auto mt-2.5 max-w-2xl text-xs font-medium leading-relaxed text-slate-200 sm:text-sm">
            {t.heroSub}
          </p>
        </div>
      </div>
    </header>
  );
}

/* ---------- 2. Clinical & Engineering Foundation ---------- */
function TeamFoundationSection({ t }) {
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
              {t.teamBadge}
            </span>
            <h2 className="mt-2 text-xl font-extrabold tracking-tight text-[#0B2249] sm:text-3xl">
              {t.teamTitle}
            </h2>
            <p className="mt-2 text-sm font-medium leading-relaxed text-[#334155] sm:text-[15px]">
              {t.teamIntro}
            </p>

            <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {t.specialties.map((group, colIdx) => (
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
              {t.teamClosing}
            </p>
          </div>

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

/* ---------- 3. Ecosystem Radial Orbit Diagram (Equal-Sized Large Logos + Mobile Center Alignment) ---------- */
function EcosystemOrbitDiagram({ t }) {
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
              {t.ecoBadge}
            </span>
            <h2 className="mt-1.5 text-xl font-extrabold tracking-tight text-[#0B2249] sm:text-3xl">
              {t.ecoTitle}
            </h2>
            <p className="mt-1 text-xs font-medium text-[#334155] sm:text-sm">
              {t.ecoSub}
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
            {t.replayOrbit}
          </button>
        </div>

        <div className="mt-6 flex flex-col items-center justify-center gap-6 lg:flex-row lg:items-center lg:gap-0">
          {/* Left: Central Hub Circle + Orbit Arc */}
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
                  {t.parentHub}
                </span>
                <img
                  src="/logos/square-medtech.png"
                  alt="SQUARE MEDTECH"
                  className="w-36 sm:w-44 object-contain"
                />
                <span className="mt-2 text-[11px] font-semibold leading-tight text-[#475569]">
                  {t.parentHubSub}
                </span>
              </div>
            </div>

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

          {/* Right: 5 Equal-Proportioned Logos + Perfectly Aligned Descriptions */}
          <div className="flex w-full max-w-[690px] flex-col gap-3">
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
                  className="flex flex-col items-center gap-2 rounded-3xl border border-l-[6px] px-3.5 py-3 text-center shadow-[0_8px_20px_-14px_rgba(11,34,73,0.18)] sm:flex-row sm:items-center sm:gap-3 sm:rounded-full sm:pl-2.5 sm:pr-5 sm:py-2.5 sm:text-left"
                >
                  {/* Fixed-Width Left Column on Desktop so Every Right Description Starts at the Exact Same X-Axis */}
                  <div className="flex items-center justify-center gap-2.5 sm:w-[318px] sm:shrink-0 sm:justify-start">
                    <span
                      style={{ backgroundColor: sub.color, color: "#FFFFFF" }}
                      className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-extrabold shadow-2xs"
                    >
                      {sub.num}
                    </span>
                    <AutoTrimmedLogo
                      src={sub.logo}
                      alt={sub.name}
                      boxClass={sub.boxClass}
                      wideScale={sub.wideScale}
                    />
                  </div>

                  {/* Vertically Aligned Description Across All 5 Bars */}
                  <div className="flex w-full items-center justify-center gap-2 border-t border-slate-300/60 pt-1.5 sm:w-auto sm:justify-start sm:border-l sm:border-t-0 sm:border-slate-300/80 sm:pl-3.5 sm:pt-0">
                    <span
                      style={{ backgroundColor: sub.color }}
                      className="h-1.5 w-1.5 shrink-0 rounded-full"
                    />
                    <p className="text-center text-xs font-extrabold leading-snug text-[#0B2249] sm:text-left sm:text-[12.5px]">
                      {t.subDesc[sub.id]}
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
function MedtrustCoreWings({ t, onExploreCare }) {
  return (
    <section className="bg-white px-4 py-8 sm:px-8 sm:py-10">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center text-center">
          <span className="inline-block rounded-full bg-[#EFF6FF] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#1557C0]">
            {t.wingsBadge}
          </span>
          <h2 className="mt-2 text-xl font-extrabold tracking-tight text-[#0B2249] sm:text-3xl">
            {t.wingsTitle}
          </h2>
          <p className="mt-1.5 max-w-2xl text-xs font-medium text-[#475569] sm:text-sm">
            {t.wingsSub}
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
                  {t.wing1Tag}
                </span>
                <h3 className="mt-1 text-lg font-extrabold sm:text-xl">
                  {t.wing1Title}
                </h3>
                <ul className="mt-2.5 space-y-1.5 text-xs font-medium leading-relaxed text-white/95 sm:text-sm">
                  {t.wing1Bullets.map((b, i) => (
                    <li key={i}>• {b}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={onExploreCare}
                className="touch-manipulation inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-extrabold text-[#1557C0] shadow-xs transition hover:bg-sky-50"
              >
                {t.wing1Btn}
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
                  {t.wing2Tag}
                </span>
                <h3 className="mt-1 text-lg font-extrabold sm:text-xl">
                  {t.wing2Title}
                </h3>
                <ul className="mt-2.5 space-y-1.5 text-xs font-medium leading-relaxed text-white/95 sm:text-sm">
                  {t.wing2Bullets.map((b, i) => (
                    <li key={i}>• {b}</li>
                  ))}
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
                {t.wing2Btn}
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
function ServicesFaqSection({ t }) {
  const [openCode, setOpenCode] = useState("");

  const toggleItem = (code) => {
    setOpenCode((prev) => (prev === code ? "" : code));
  };

  return (
    <section id="services" className="bg-[#F8FAFC] px-4 py-8 sm:px-8 sm:py-11" style={{ scrollMarginTop: 64 }}>
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#1557C0]">
            <span className="h-2 w-2 rounded-full bg-[#1557C0]" />
            {t.careBadge}
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0B2249] sm:text-3xl lg:text-[34px]">
            {t.careTitle}
          </h2>
          <p className="mt-1.5 max-w-2xl text-xs font-medium leading-relaxed text-[#475569] sm:text-sm">
            {t.careSub}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 lg:grid-cols-3 lg:items-start">
          {SERVICE_COLUMN_CODES.map((colCodes, colIdx) => (
            <div key={colIdx} className="flex flex-col gap-3">
              {colCodes.map((code) => {
                const srv = t.services[code];
                const isOpen = openCode === code;
                return (
                  <div
                    key={code}
                    className={`rounded-xl border bg-white transition-all duration-200 ${
                      isOpen
                        ? "border-[#1557C0] shadow-[0_10px_24px_-14px_rgba(21,87,192,0.35)]"
                        : "border-[#E2E8F0] hover:border-[#93C5FD]"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleItem(code)}
                      aria-expanded={isOpen}
                      className="touch-manipulation flex min-h-[68px] w-full items-center justify-between gap-3 px-4 py-2.5 text-left focus:outline-none"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-[#EFF6FF] text-[11px] font-extrabold text-[#1557C0]">
                          {code}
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
                            {srv.bullets.map((b, idx) => (
                              <li key={idx} className="flex items-start gap-2">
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
                              {t.askWa}
                            </a>

                            <button
                              type="button"
                              onClick={() => {}}
                              className="inline-flex items-center gap-1 text-xs font-extrabold text-[#1557C0] hover:underline"
                            >
                              {t.readMore}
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

              {colIdx === 2 && (
                <div className="flex min-h-[148px] flex-col justify-between rounded-xl border border-[#BFDBFE] bg-gradient-to-br from-[#EFF6FF] to-[#F0FDFA] p-4 shadow-[0_8px_20px_-14px_rgba(21,87,192,0.2)]">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0B2249]">
                        <span className="h-2 w-2 rounded-full bg-[#25D366]" />
                        {t.coordTitle}
                      </span>
                      <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-extrabold text-[#1557C0]">
                        {t.coordBadge}
                      </span>
                    </div>
                    <p className="mt-2 text-xs font-medium leading-relaxed text-[#334155]">
                      {t.coordDesc}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center justify-end">
                    <a
                      href={wa("Hello SQUARE MEDTRUST, I would like to share my medical reports for case coordination.")}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#1557C0] px-4 py-1.5 text-xs font-extrabold text-white transition hover:bg-[#0B2249]"
                    >
                      {t.coordBtn}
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

/* ---------- Social Links ---------- */
const SOCIAL_LINKS = [
  {
    name: "Facebook",
    label: "Square MedTrust",
    url: "https://www.facebook.com/profile.php?id=61580150999977",
    icon: (
      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#1877F2] text-white">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M15.12 5.32H17V2.14A26.11 26.11 0 0 0 14.26 2c-2.72 0-4.58 1.66-4.58 4.7v2.62H6.61v3.56h3.07V22h3.68v-9.12h3.06l.46-3.56h-3.52V7.05c0-1.05.29-1.73 1.76-1.73z" />
        </svg>
      </span>
    ),
  },
  {
    name: "YouTube",
    label: "@SQUAREMEDTRUST",
    url: "https://www.youtube.com/@SQUAREMEDTRUST",
    icon: (
      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#FF0000] text-white">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      </span>
    ),
  },
];

const OFFICIAL_WEBSITES = [
  { label: "www.squaremedtech.com", url: "https://www.squaremedtech.com" },
  { label: "www.squaremedtrust.com", url: "https://www.squaremedtrust.com" },
  { label: "www.squareadvisory.org", url: "https://www.squareadvisory.org" },
  { label: "www.jnlsmt.org", url: "https://www.jnlsmt.org" },
  { label: "www.squareedutrust.com", url: "https://www.squareedutrust.com" },
  { label: "www.greatsquaremed.com", url: "https://www.greatsquaremed.com" },
];

/* ---------- Official Footer - Four Columns ---------- */
function OfficialFooter({ t }) {
  return (
    <footer id="footer" className="relative overflow-hidden bg-[#0B2249] text-white">
      {/* Background Circles */}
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
        {/* Four Columns */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-[1.1fr_1.3fr_1fr_0.9fr]">
          {/* Column 1: Company Information */}
          <div>
            <SquareMedtechNavbarLogo className="h-9 w-auto" />

            <p className="mt-4 text-xs font-extrabold uppercase leading-relaxed tracking-wider text-slate-200">
              SQUARE MEDICAL TECHNOLOGY (SHENZHEN) CO., LTD
            </p>

            <p className="mt-2 text-xs leading-relaxed text-slate-300">
              {t.footerAbout}
            </p>
          </div>

          {/* Column 2: Our Offices */}
          <div>
            <h3 className="text-base font-extrabold text-white">
              {t.footerOffices}
            </h3>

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
                  <strong className="text-white">{t.chinaLabel}</strong>{" "}
                  {t.chinaAddr}
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <span className="mt-0.5 text-sky-400">📍</span>
                <span>
                  <strong className="text-white">{t.dhakaLabel}</strong>{" "}
                  {t.dhakaAddr}
                </span>
              </li>
            </ul>
          </div>

          {/* Column 3: Official Websites */}
          <div>
            <h3 className="text-base font-extrabold text-white">
              {t.footerWebsites}
            </h3>

            <ul className="mt-3.5 space-y-2.5 text-xs font-bold text-slate-200">
              {OFFICIAL_WEBSITES.map((site) => (
                <li key={site.url} className="flex items-center gap-2.5">
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="shrink-0 text-sky-400"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>

                  <a
                    href={site.url}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-sky-300 hover:underline"
                  >
                    {site.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Social Media Only */}
          <div>
            <h3 className="text-base font-extrabold text-white">
              {t.followUs}
            </h3>

            <div className="mt-3.5 flex flex-col items-start gap-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.name}
                  className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2.5 text-xs font-bold text-white transition hover:border-sky-300/50 hover:bg-white/10"
                >
                  {social.icon}
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="relative border-t border-white/10 bg-[#081A38] px-4 py-3.5 text-xs text-slate-300 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 sm:flex-row">
          <span>{t.copyright}</span>

          <a
            href={WA}
            target="_blank"
            rel="noreferrer"
            className="font-bold text-sky-300 hover:underline"
          >
            {t.waSupport}
          </a>
        </div>
      </div>
    </footer>
  );
}

/* ---------- Main App ---------- */
export default function App() {
  const [lang, setLang] = useState("EN");
  const t = TRANSLATIONS[lang] || TRANSLATIONS.EN;

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div
      dir={lang === "AR" ? "rtl" : "ltr"}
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

      <NavbarAndHero lang={lang} setLang={setLang} t={t} onNavigate={scrollToSection} />
      <TeamFoundationSection t={t} />
      <HeartbeatDivider bg="bg-white" />
      <EcosystemOrbitDiagram t={t} />
      <HeartbeatDivider bg="bg-[#F8FAFC]" />
      <MedtrustCoreWings t={t} onExploreCare={() => scrollToSection("services")} />
      <HeartbeatDivider bg="bg-white" />
      <ServicesFaqSection t={t} />
      <OfficialFooter t={t} />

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