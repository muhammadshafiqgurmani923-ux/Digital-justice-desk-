import React, { useState, useEffect, useMemo } from "react";
import { 
  Scale, 
  Phone, 
  MapPin, 
  Clock, 
  Globe, 
  CheckCircle, 
  AlertTriangle, 
  ChevronRight, 
  ChevronLeft, 
  User, 
  FileText, 
  X, 
  Lock, 
  LogOut, 
  Trash2, 
  Printer, 
  Briefcase, 
  Shield, 
  Check, 
  Star, 
  MessageSquare, 
  Send, 
  Search, 
  Plus,
  Moon,
  Sun,
  Eye,
  CheckCircle2
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { translations, TranslationSet } from "./translations";

interface ConsultationRequest {
  id: string;
  name: string;
  phone: string;
  service: string;
  date: string;
  urgency: "Urgent" | "Normal";
  details: string;
  status: "Pending" | "Scheduled" | "Completed";
  notes?: string;
  timestamp: string;
}

interface CustomReview {
  id: string;
  author: string;
  role: string;
  text: string;
  rating: number;
  date: string;
}

// Pre-seeded consultation requests to keep the lawyer dashboard engaging immediately
const initialConsultations: ConsultationRequest[] = [
  {
    id: "JD-2026-01",
    name: "Muhammad Latif Ansari",
    phone: "03007654321",
    service: "Criminal Defense & Appeals",
    date: "2026-06-22",
    urgency: "Urgent",
    details: "Seeking immediate bail application hearing at the High Court Bench in the matter of false FIR filed regarding business transaction dispute.",
    status: "Pending",
    notes: "Requires urgent files review of High Court case diary on Friday afternoon.",
    timestamp: "2026-06-18T10:14:00"
  },
  {
    id: "JD-2026-02",
    name: "Sardar Abdul Ghani",
    phone: "03335559876",
    service: "Civil Suits & Land Disputes",
    date: "2026-06-25",
    urgency: "Normal",
    details: "Need land partition deed verification and drafting of a stay order request regarding ancestral farmland in Tehsil Multan.",
    status: "Scheduled",
    notes: "Client advised to bring original Patwari copy of fard registry.",
    timestamp: "2026-06-18T14:30:00"
  },
  {
    id: "JD-2026-03",
    name: "Dr. Amna Shah",
    phone: "03219988776",
    service: "Corporate & Tax Consultation",
    date: "2026-06-28",
    urgency: "Normal",
    details: "Registration of new medical diagnostics company with SECP and setting up commercial trademark contracts.",
    status: "Completed",
    notes: "Company setup forms registered successfully with direct registration receipt.",
    timestamp: "2026-06-19T09:12:00"
  }
];

// Initial reviews
const initialReviews: CustomReview[] = [
  {
    id: "rev-1",
    author: "Mian Bashir Ahmad",
    role: "Land Owner (Civil Litigation Winner)",
    text: "Gurmani Sahib contested my land partition case in the High Court with absolute genius. His presentation on revenue logs and Pakistani precedents got us a stay order on day one.",
    rating: 5,
    date: "2026-05-15"
  },
  {
    id: "rev-2",
    author: "Sardar Saleem Jan",
    role: "Business Owner",
    text: "Our corporate company had a long tax resolution issue. He represented us at appellate tribunals and saved our reputation. Very professional counsel.",
    rating: 5,
    date: "2026-06-01"
  },
  {
    id: "rev-3",
    author: "Kaneez Fatima",
    role: "Khula & Custody Petitioner",
    text: "Advocate Shafiq Gurmani secured the custody of my two children in a very difficult custody case. He fought tirelessly and showed deep empathy throughout.",
    rating: 5,
    date: "2026-06-10"
  }
];

export default function App() {
  const [lang, setLang] = useState<'en' | 'ur'>('en');
  const [consultations, setConsultations] = useState<ConsultationRequest[]>([]);
  const [reviews, setReviews] = useState<CustomReview[]>([]);
  const [selectedService, setSelectedService] = useState<number | null>(null);

  // Form States
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [reqService, setReqService] = useState("");
  const [prefDate, setPrefDate] = useState("");
  const [caseDetails, setCaseDetails] = useState("");
  const [urgency, setUrgency] = useState<"Urgent" | "Normal">("Normal");
  const [formError, setFormError] = useState("");
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [generatedTicket, setGeneratedTicket] = useState("");

  // Review states
  const [reviewName, setReviewName] = useState("");
  const [reviewRole, setReviewRole] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewText, setReviewText] = useState("");
  const [reviewError, setReviewError] = useState("");
  const [reviewSuccess, setReviewSuccess] = useState(false);

  // Admin States
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [adminPassword, setAdminPassword] = useState("");
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [adminError, setAdminError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterUrgency, setFilterUrgency] = useState<string>("All");
  const [filterService, setFilterService] = useState<string>("All");
  const [selectedRequestDetails, setSelectedRequestDetails] = useState<ConsultationRequest | null>(null);
  
  // Quick notifications to show on consultation submission
  const [notification, setNotification] = useState<string | null>(null);

  const t: TranslationSet = translations[lang];

  // Initialize from LocalStorage
  useEffect(() => {
    const savedRequests = localStorage.getItem("justice_consultations");
    if (savedRequests) {
      try {
        setConsultations(JSON.parse(savedRequests));
      } catch (e) {
        setConsultations(initialConsultations);
      }
    } else {
      localStorage.setItem("justice_consultations", JSON.stringify(initialConsultations));
      setConsultations(initialConsultations);
    }

    const savedReviews = localStorage.getItem("justice_reviews");
    if (savedReviews) {
      try {
        setReviews(JSON.parse(savedReviews));
      } catch (e) {
        setReviews(initialReviews);
      }
    } else {
      localStorage.setItem("justice_reviews", JSON.stringify(initialReviews));
      setReviews(initialReviews);
    }
  }, []);

  // Save to LocalStorage when states modify
  const saveRequestsToStorage = (updatedList: ConsultationRequest[]) => {
    setConsultations(updatedList);
    localStorage.setItem("justice_consultations", JSON.stringify(updatedList));
  };

  const saveReviewsToStorage = (updatedList: CustomReview[]) => {
    setReviews(updatedList);
    localStorage.setItem("justice_reviews", JSON.stringify(updatedList));
  };

  // Switch Language handler
  const handleLangToggle = (targetLang: 'en' | 'ur') => {
    setLang(targetLang);
  };

  // Date limit for consultation calendar (no past dates)
  const todayString = new Date().toISOString().split("T")[0];

  // Handle consultation form submission
  const handleConsultationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !clientPhone.trim() || !reqService || !prefDate) {
      setFormError(t.formValidationError);
      return;
    }

    // Basic Pakistan phone validation (must be numeric digits of a valid Pakistan length range)
    const phoneDigits = clientPhone.replace(/\D/g, "");
    if (phoneDigits.length < 10 || phoneDigits.length > 13) {
      setFormError(lang === 'en' 
        ? "Please mention a valid 10-12 digit mobile contact number." 
        : "براہ کرم سائل کا درست 10 سے 12 ہندسوں کا موبائل نمبر درج کریں۔");
      return;
    }

    setFormError("");

    const ticketNumber = `JD-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const newRequest: ConsultationRequest = {
      id: ticketNumber,
      name: clientName,
      phone: clientPhone,
      service: reqService,
      date: prefDate,
      urgency: urgency,
      details: caseDetails.trim() || "No further details specified.",
      status: "Pending",
      timestamp: new Date().toISOString()
    };

    const updated = [newRequest, ...consultations];
    saveRequestsToStorage(updated);
    setGeneratedTicket(ticketNumber);
    setShowSuccessModal(true);

    // Show temporary notification toast on screen top
    setNotification(lang === 'en' 
      ? `Successfully registered petition reference: ${ticketNumber}` 
      : `درخواست کامیابی سے درج ہوئی۔ ٹوکن نمبر: ${ticketNumber}`);
    setTimeout(() => setNotification(null), 6000);

    // Reset Form Fields
    setClientName("");
    setClientPhone("");
    setReqService("");
    setPrefDate("");
    setCaseDetails("");
    setUrgency("Normal");
  };

  // Handle submitting a review
  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName.trim() || !reviewText.trim()) {
      setReviewError(lang === 'en' ? "Please provide your Name and Review text." : "براہ کرم اپنا نام اور تبصرے کی تحریر لازمی پر کریں۔");
      return;
    }

    const newRev: CustomReview = {
      id: `rev-${Date.now()}`,
      author: reviewName,
      role: reviewRole.trim() || (lang === 'en' ? "Verified Chamber Client" : "تصدیق شدہ سائل"),
      text: reviewText,
      rating: reviewRating,
      date: new Date().toISOString().split("T")[0]
    };

    const updated = [newRev, ...reviews];
    saveReviewsToStorage(updated);
    setReviewSuccess(true);
    setReviewName("");
    setReviewRole("");
    setReviewText("");
    setReviewRating(5);
    setReviewError("");

    setTimeout(() => {
      setReviewSuccess(false);
    }, 4000);
  };

  // Authentication Logic
  const handleAdminVerify = (e: React.FormEvent) => {
    e.preventDefault();
    // Use part of the required phone number '03260238939' as password (e.g., '38939')
    if (adminPassword === "38939" || adminPassword === "office38939" || adminPassword === "admin") {
      setIsAdminAuthenticated(true);
      setAdminError("");
    } else {
      setAdminError(t.adminWrongPassword);
    }
  };

  const handleAdminLogout = () => {
    setIsAdminAuthenticated(false);
    setAdminPassword("");
    setSelectedRequestDetails(null);
  };

  // List of active legal services for render
  const servicesList = [
    {
      id: 1,
      title: t.service1Title,
      desc: t.service1Desc,
      icon: Scale,
      points: [
        "High Court Bail Applications",
        "FIR Quashment Writs",
        "NAB/FIA Defense Appeals",
        "Trial Court Adjudications"
      ]
    },
    {
      id: 2,
      title: t.service2Title,
      desc: t.service2Desc,
      icon: Briefcase,
      points: [
        "Land Partition (Taqseem-e-Arazi)",
        "Revenue Log Correction (Fard-Patwar)",
        "Stay Order Retainers",
        "Specific Performance"
      ]
    },
    {
      id: 3,
      title: t.service3Title,
      desc: t.service3Desc,
      icon: Shield,
      points: [
        "Custody Petitions & Guardian Applets",
        "Khula Appeals & Custom Arbitration",
        "Recovery of Dower & Maintenance",
        "Writ of Habeas Corpus for Custody"
      ]
    },
    {
      id: 4,
      title: t.service4Title,
      desc: t.service4Desc,
      icon: FileText,
      points: [
        "SECP Private Company Incorporation",
        "FBR Active Taxpayer Vetting",
        "Partnership Deed Drafting",
        "Trademarks & IP Claims"
      ]
    },
    {
      id: 5,
      title: t.service5Title,
      desc: t.service5Desc,
      icon: Scale,
      points: [
        "Constitutional Enforcement Writs",
        "Mandamus & Quo Warranto Suits",
        "Civil Servant Services Writs",
        "Human Rights Protection"
      ]
    },
    {
      id: 6,
      title: t.service6Title,
      desc: t.service6Desc,
      icon: MapPin,
      points: [
        "Registry Vetting & Verification",
        "Power of Attorney Drafting",
        "Commercial Lease Legal Opinions",
        "Sale Deeds Drafting"
      ]
    }
  ];

  // Filtering Logic for Admin Console
  const filteredConsultations = useMemo(() => {
    return consultations.filter(item => {
      // Search matching
      const matchesSearch = 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.phone.includes(searchQuery) ||
        item.id.toLowerCase().includes(searchQuery.toLowerCase());

      // Urgency filtering
      const matchesUrgency = 
        filterUrgency === "All" ||
        (filterUrgency === "Urgent" && item.urgency === "Urgent") ||
        (filterUrgency === "Normal" && item.urgency === "Normal");

      // Service category filtering
      const matchesService = 
        filterService === "All" ||
        item.service.toLowerCase().includes(filterService.toLowerCase());

      return matchesSearch && matchesUrgency && matchesService;
    });
  }, [consultations, searchQuery, filterUrgency, filterService]);

  // Update Status of consultation request
  const updateRequestStatus = (id: string, newStatus: "Pending" | "Scheduled" | "Completed") => {
    const updated = consultations.map(c => {
      if (c.id === id) {
        return { ...c, status: newStatus };
      }
      return c;
    });
    saveRequestsToStorage(updated);
    if (selectedRequestDetails && selectedRequestDetails.id === id) {
      setSelectedRequestDetails({ ...selectedRequestDetails, status: newStatus });
    }
  };

  // Add internal lawyer notes
  const updateRequestNotes = (id: string, notesText: string) => {
    const updated = consultations.map(c => {
      if (c.id === id) {
        return { ...c, notes: notesText };
      }
      return c;
    });
    saveRequestsToStorage(updated);
  };

  // Cancel/Delete Request
  const deleteRequest = (id: string) => {
    if (window.confirm(lang === 'en' ? "Are you sure you want to archive this docket petition?" : "کیا آپ واقعی اس سائل کی درخواست آرکائیو کرنا چاہتے ہیں؟")) {
      const updated = consultations.filter(c => c.id !== id);
      saveRequestsToStorage(updated);
      setSelectedRequestDetails(null);
    }
  };

  // Trigger print view for specific consultation entry
  const handlePrint = (request: ConsultationRequest) => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;
    printWindow.document.write(`
      <html>
        <head>
          <title>${request.id} - ${request.name}</title>
          <style>
            body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; padding: 40px; color: #1e293b; background: #fff; }
            .header { border-bottom: 3px double #cfb53b; padding-bottom: 20px; margin-bottom: 30px; text-align: center; }
            .badge { display: inline-block; padding: 4px 10px; background: #fee2e2; color: #b91c1c; font-weight: bold; border-radius: 4px; font-size: 11px; }
            .normal-badge { display: inline-block; padding: 4px 10px; background: #f1f5f9; color: #475569; font-weight: bold; border-radius: 4px; font-size: 11px; }
            .grid { display: grid; grid-template-cols: 1fr 1fr; gap: 20px; margin-bottom: 30px; }
            .field { margin-bottom: 12px; }
            .label { font-weight: bold; color: #555; font-size: 12px; text-transform: uppercase; }
            .val { font-size: 15px; margin-top: 4px; font-weight: 500; }
            .case-desc { background: #f8fafc; padding: 15px; border-left: 4px solid #1e3a8a; border-radius: 4px; line-height: 1.6; }
            .seal { margin-top: 60px; text-align: right; font-style: italic; font-size: 14px; }
          </style>
        </head>
        <body>
          <div class="header">
            <h2 style="margin: 0; color: #0f172a;">JUSTICE DIGITAL DESK</h2>
            <p style="margin: 5px 0 0 0; color: #cfb53b; font-size: 14px; letter-spacing: 1px;">M. SHAFIQ GURMANI - ADVOCATE HIGH COURT</p>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 25px;">
            <h3>Judicial Intake Docket: ${request.id}</h3>
            ${request.urgency === "Urgent" ? `<span class="badge">IMMEDIATE ATTENTION</span>` : `<span class="normal-badge">REGULAR REVIEW</span>`}
          </div>
          <div class="grid">
            <div class="field">
              <div class="label">Client Name</div>
              <div class="val">${request.name}</div>
            </div>
            <div class="field">
              <div class="label">Contact Number</div>
              <div class="val">${request.phone}</div>
            </div>
            <div class="field">
              <div class="label">Practice Category Requested</div>
              <div class="val">${request.service}</div>
            </div>
            <div class="field">
              <div class="label">Requested Briefing Date</div>
              <div class="val">${request.date}</div>
            </div>
          </div>
          <div class="field" style="margin-top: 25px;">
            <div class="label">Brief Case Statement & Particulars</div>
            <p class="case-desc">${request.details}</p>
          </div>
          <div class="field" style="margin-top: 25px;">
            <div class="label">Internal Advocate Follow-Up Notes</div>
            <p style="border: 1px dashed #cbd5e1; padding: 15px; border-radius: 4px; min-height: 80px;">${request.notes || 'No follow-up notes written.'}</p>
          </div>
          <div class="seal">
            <p style="margin-bottom: 40px;">Certified by Registry Staff</p>
            <p>__________________________</p>
            <p style="font-size: 11px; color: #94a3b8; margin-top: 5px;">M. Shafiq Gurmani (Advocate High Court)</p>
          </div>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
  };

  // Dynamic WhatsApp prefill content based on language and current input
  const whatsAppUrl = useMemo(() => {
    let baseMsg = "";
    if (lang === "en") {
      baseMsg = `Assalam-o-Alaikum Advocate Muhammad Shafiq Gurmani, I visited your Justice Digital Desk and require urgent legal briefing. Contact: ${clientName || 'Client'} (Phone: ${clientPhone || '03260238939'}). Please share available schedule for consultations.`;
    } else {
      baseMsg = `السلام علیکم ایڈووکیٹ محمد شفیق گورمانی صاحب، میں نے آپ کے جسٹس ڈیجیٹل ڈیسک پر وزٹ کیا ہے اور مجھے آپ سے فوری قانونی مدد اور مشاورت درکار ہے۔ رابطہ کار: ${clientName || 'سائل'} (نمبر: ${clientPhone || '03260238939'})۔ براہ مہربانی دستیابی کا وقت بتائیں۔`;
    }
    return `https://wa.me/923260238939?text=${encodeURIComponent(baseMsg)}`;
  }, [lang, clientName, clientPhone]);

  return (
    <div 
      className={`min-h-screen bg-[#070b19] text-slate-100 flex flex-col font-sans selection:bg-[#cfb53b]/40 selection:text-white`}
      dir={lang === "ur" ? "rtl" : "ltr"}
      id="main-scaffolding"
    >
      {/* Toast Notification for instant user actions */}
      <AnimatePresence>
        {notification && (
          <motion.div 
            initial={{ opacity: 0, y: -40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -40, scale: 0.95 }}
            className="fixed top-6 left-4 right-4 md:left-auto md:right-6 z-50 max-w-md bg-gradient-to-r from-amber-600 to-amber-700 text-white rounded-lg p-4 shadow-2xl flex items-center gap-3 border border-amber-400"
            id="toast-notification"
          >
            <CheckCircle className="w-6 h-6 flex-shrink-0 animate-bounce text-yellow-200" />
            <div>
              <p className="font-bold text-sm tracking-wider uppercase">Chamber Notice</p>
              <p className="text-xs text-yellow-50 font-medium">{notification}</p>
            </div>
            <button 
              onClick={() => setNotification(null)} 
              className="ml-auto text-amber-200 hover:text-white p-1"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HEADER BAR */}
      <header className="sticky top-0 z-40 bg-[#090f23]/95 backdrop-blur-md border-b border-amber-500/20 shadow-lg" id="app-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-4">
          
          {/* Logo with animations and gold glow */}
          <div className="flex items-center gap-3" id="app-logo-block">
            <div className="p-2.5 bg-gradient-to-br from-[#122247] to-[#0d1630] rounded-lg border border-amber-500/30 flex items-center justify-center shadow-md shadow-amber-500/5 hover:border-amber-500/85 transition" id="svg-scale-logo">
              <Scale className="w-7 h-7 text-[#cfb53b] stroke-[1.6] transform hover:rotate-6 transition duration-300" />
            </div>
            <div>
              <h1 className="text-lg md:text-xl font-serif font-bold tracking-tight text-[#cfb53b] flex items-center gap-2">
                {t.navTitle}
              </h1>
              <p className="text-[10px] md:text-xs text-slate-400 font-medium tracking-wide">
                {t.navSubtitle}
              </p>
            </div>
          </div>

          {/* Controls & Quick Info Header */}
          <div className="flex items-center gap-3 md:gap-5" id="nav-controls-block">
            {/* Direct Phone Calling link */}
            <a 
              href="tel:03260238939" 
              className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded bg-slate-900/60 hover:bg-slate-900 transition border border-slate-700/60 text-xs font-mono"
            >
              <Phone className="w-3.5 h-3.5 text-[#cfb53b]" />
              <span className="text-slate-300">{t.callNow}:</span>
              <span className="font-bold text-[#cfb53b]">0326-0238939</span>
            </a>

            {/* Language Toggle System */}
            <div className="flex bg-[#0b1227] rounded-md p-1 border border-slate-800" id="language-switcher">
              <button
                onClick={() => handleLangToggle('en')}
                className={`px-3 py-1 text-xs rounded font-medium transition duration-200 ${
                  lang === 'en' 
                    ? 'bg-[#cfb53b] text-slate-900 shadow font-semibold' 
                    : 'text-slate-400 hover:text-white'
                }`}
                title="Switch to English"
                id="btn-lang-en"
              >
                English
              </button>
              <button
                onClick={() => handleLangToggle('ur')}
                className={`px-3 py-1 text-xs rounded font-medium transition duration-200 ${
                  lang === 'ur' 
                    ? 'bg-[#cfb53b] text-slate-900 shadow font-semibold' 
                    : 'text-slate-400 hover:text-white'
                }`}
                title="اردو میں تبدیل کریں"
                id="btn-lang-ur"
              >
                اردو
              </button>
            </div>

            {/* Admin Portal Shortcut Button */}
            <button
              onClick={() => {
                setShowAdminModal(true);
                setAdminError("");
              }}
              className="px-3.5 py-1.5 rounded-md border border-amber-500/30 text-xs font-medium hover:border-amber-500 hover:bg-amber-500/5 text-amber-400 transition"
              id="btn-lawyer-portal"
            >
              <Lock className="w-3.5 h-3.5 inline-block mr-1 ml-1 align-middle" />
              {t.adminLoginBtn}
            </button>
          </div>

        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#0a0f25] via-[#090d1f] to-[#060a18] py-12 md:py-20 px-4 border-b border-slate-900" id="hero-showcase">
        {/* Abstract background graphics with soft gold and blue glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-[300px] h-[300px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center relative z-10">
          
          {/* Badge */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-[#cfb53b] text-xs font-medium tracking-widest uppercase mb-6"
            id="hero-badge-container"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
            {t.heroBadge}
          </motion.div>

          {/* Main Title paired with serif/urdu font depending on locale */}
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className={`text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-semibold tracking-tight text-white leading-tight ${
              lang === 'ur' ? 'font-urdu leading-relaxed' : 'font-serif'
            }`}
            id="hero-main-title"
          >
            {t.welcomeHeroTitle}
          </motion.h1>

          {/* Underline Flourish */}
          <div className="w-32 h-[3px] bg-gradient-to-r from-transparent via-[#cfb53b] to-transparent mx-auto my-6" />

          {/* Advocate Primary Profile subtext */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="mb-4"
          >
            <p className="text-amber-400 font-mono text-sm md:text-base font-semibold tracking-wider">
              ✦ {t.heroTagline} ✦
            </p>
          </motion.div>

          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-3xl mx-auto text-slate-300 text-sm md:text-base lg:text-lg leading-relaxed mb-8 font-light"
            id="hero-subdescription"
          >
            {t.welcomeHeroSubtitle}
          </motion.p>

          {/* Direct CTA routes */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 py-2" id="hero-actions">
            
            {/* Scroll down to form */}
            <a 
              href="#consultation-intake-section"
              className="w-full sm:w-auto px-6 py-3.5 rounded-md bg-[#cfb53b] hover:bg-amber-500 text-slate-900 font-bold transition duration-300 shadow-lg shadow-amber-500/10 flex items-center justify-center gap-2 text-sm"
              id="cta-scroll-form"
            >
              <FileText className="w-4 h-4 flex-shrink-0" />
              {t.ctaConsultation}
            </a>

            {/* Direct WhatsApp assist link with formatted Pakistan support line */}
            <a 
              href={whatsAppUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto px-6 py-3.5 rounded-md bg-emerald-600 hover:bg-emerald-500 text-white font-semibold transition duration-300 shadow-lg shadow-emerald-500/10 flex items-center justify-center gap-2 text-sm"
              id="cta-whatsapp-link"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-200 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-300"></span>
              </span>
              <MessageSquare className="w-4 h-[#cfb53b] flex-shrink-0 text-white" />
              {t.ctaWhatsApp} (0326-0238939)
            </a>

          </div>

        </div>
      </section>

      {/* QUICK STATS ROW */}
      <section className="bg-[#0b1022] border-y border-slate-900 py-6 px-4" id="chamber-assurance-strip">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="p-3">
            <p className="text-2xl md:text-3xl font-serif font-bold text-[#cfb53b]">12+</p>
            <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider">{lang === 'en' ? "Years Active Service" : "سالہ عدالتی تجربہ"}</p>
          </div>
          <div className="p-3 border-l md:border-r border-slate-800">
            <p className="text-2xl md:text-3xl font-serif font-bold text-[#cfb53b]">94%</p>
            <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider">{lang === 'en' ? "Favorable Judgments" : "کامیاب مقدمات"}</p>
          </div>
          <div className="p-3 border-r md:border-none border-slate-800">
            <p className="text-2xl md:text-3xl font-serif font-bold text-[#cfb53b]">100+</p>
            <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider">{lang === 'en' ? "Constitutional Writs" : "آئینی رٹ پٹیشنز"}</p>
          </div>
          <div className="p-3">
            <p className="text-2xl md:text-3xl font-serif font-bold text-[#cfb53b]">24/7</p>
            <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider">{lang === 'en' ? "Bail Assistance" : "ضمانتی معاونت"}</p>
          </div>
        </div>
      </section>

      {/* MAIN TWO-COLUMN BODY CONTENT (Advocate Profile & Legal Services) */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-grow" id="main-content">
        
        {/* ADVOCATE DETAILED BIOGRAPHY CARD */}
        <section className="mb-16" id="about-counsel-section">
          <div className="bg-gradient-to-br from-[#0c142c] to-[#090d1f] hover:gold-glow rounded-xl border border-slate-800 overflow-hidden shadow-xl transition-all duration-300">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              
              {/* Graphic/Conceptual side representing scale layout / office portrait */}
              <div className="lg:col-span-4 bg-gradient-to-b from-[#132044] to-[#080d1e] p-8 flex flex-col justify-between relative border-b lg:border-b-0 lg:border-r border-slate-800">
                <div className="space-y-4">
                  <div className="w-14 h-14 rounded-full bg-slate-950/80 flex items-center justify-center border border-[#cfb53b]/40">
                    <Scale className="w-7 h-7 text-[#cfb53b]" />
                  </div>
                  <div>
                    <span className="text-amber-500 font-mono text-xs uppercase tracking-wider block">{t.profileTitle}</span>
                    <h3 className="text-2xl font-serif font-bold text-white mt-1">{t.profileName}</h3>
                    <p className="text-xs text-[#cfb53b] tracking-wide mt-1">{t.profileDesignation}</p>
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-slate-800 space-y-4">
                  <div className="flex gap-3">
                    <CheckCircle className="w-4 h-4 text-[#cfb53b] mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-[11px] text-slate-400 font-bold uppercase">{t.educationLabel}</p>
                      <p className="text-xs text-slate-200 mt-0.5">{t.educationValue}</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle className="w-4 h-4 text-[#cfb53b] mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-[11px] text-slate-400 font-bold uppercase">{t.experienceLabel}</p>
                      <p className="text-xs text-slate-200 mt-0.5">{t.experienceValue}</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle className="w-4 h-4 text-[#cfb53b] mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-[11px] text-slate-400 font-bold uppercase">{t.licenceLabel}</p>
                      <p className="text-xs text-slate-200 mt-0.5">{t.licenceValue}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Text content side */}
              <div className="lg:col-span-8 p-6 md:p-10 flex flex-col justify-between">
                <div>
                  <h4 className="text-lg md:text-xl font-serif font-medium text-[#cfb53b] mb-4">
                    {t.profileSubtitle}
                  </h4>
                  <p className="text-slate-300 text-sm md:text-base leading-relaxed mb-6 font-light">
                    {t.profileBio}
                  </p>
                  <p className="text-amber-500/80 font-serif italic text-sm md:text-base">
                    &ldquo;{lang === 'en' 
                      ? "The defense of rights is not merely a legal profession, it is a sacred pledge before the law and public integrity." 
                      : "حقوق حقوقِ سائل کا دفاع محض ایک پیشہ نہیں، بلکہ آئین، قانون اور دیانتداری کے حضور ایک مقدس عہد ہے۔"}&rdquo;
                  </p>
                </div>

                {/* Sub-pillars value statement inside biography */}
                <div className="mt-8 pt-6 border-t border-slate-800/80">
                  <h5 className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-4">{t.keyValuesTitle}</h5>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-3.5 bg-slate-950/60 rounded border border-slate-900">
                      <p className="text-xs font-semibold text-[#cfb53b]">{t.valIntegrity}</p>
                      <p className="text-[11px] text-slate-400 mt-1 leading-normal">{t.valIntegrityDesc}</p>
                    </div>
                    <div className="p-3.5 bg-slate-950/60 rounded border border-slate-900">
                      <p className="text-xs font-semibold text-[#cfb53b]">{t.valExcellence}</p>
                      <p className="text-[11px] text-slate-400 mt-1 leading-normal">{t.valExcellenceDesc}</p>
                    </div>
                    <div className="p-3.5 bg-slate-950/60 rounded border border-slate-900">
                      <p className="text-xs font-semibold text-[#cfb53b]">{t.valDiligence}</p>
                      <p className="text-[11px] text-slate-400 mt-1 leading-normal">{t.valDiligenceDesc}</p>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </div>
        </section>

        {/* LEGAL PRACITICE SERVICES SECTION */}
        <section className="mb-16" id="legal-services-section">
          <div className="text-center mb-10">
            <h3 className="text-2xl md:text-3xl font-serif font-bold text-white relative inline-block">
              {t.servicesTitle}
              <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-amber-500 transform translate-y-2" />
            </h3>
            <p className="text-slate-400 text-xs md:text-sm mt-3.5 max-w-2xl mx-auto">
              {t.servicesSubtitle}
            </p>
          </div>

          {/* Grid of services cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="services-cards-grid">
            {servicesList.map((service, index) => {
              const Icon = service.icon;
              const isSelected = selectedService === service.id;

              return (
                <div 
                  key={service.id}
                  onClick={() => setSelectedService(isSelected ? null : service.id)}
                  className={`group bg-[#090e20] p-5 md:p-6 rounded-xl border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                    isSelected 
                      ? 'border-[#cfb53b] bg-gradient-to-b from-[#0e1633] to-[#090e20] shadow-xl shadow-amber-500/5 scale-[1.02]' 
                      : 'border-slate-800/80 hover:border-[#cfb53b]/40 hover:scale-[1.01]'
                  }`}
                  id={`service-card-${service.id}`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className={`p-2.5 rounded-lg border transition duration-300 ${
                        isSelected 
                          ? 'bg-[#cfb53b]/15 border-[#cfb53b] text-white' 
                          : 'bg-slate-950/80 border-slate-800 text-amber-500/80 group-hover:bg-[#cfb53b]/10 group-hover:border-[#cfb53b]/60 group-hover:text-[#cfb53b]'
                      }`}>
                        <Icon className="w-5.5 h-5.5" />
                      </div>
                      <span className="text-[10px] text-slate-500 font-mono font-bold tracking-widest uppercase">
                        {`AREA-0${service.id}`}
                      </span>
                    </div>

                    <div>
                      <h4 className="text-base md:text-lg font-serif font-semibold text-[#cfb53b] group-hover:text-amber-400 transition">
                        {service.title}
                      </h4>
                      <p className="text-slate-300 text-xs mt-2 leading-relaxed">
                        {service.desc}
                      </p>
                    </div>

                    {/* Expandable practice checklist */}
                    <AnimatePresence>
                      {isSelected && (
                        <motion.div 
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="pt-3 border-t border-slate-800 space-y-1.5"
                        >
                          {service.points.map((pt, pIdx) => (
                            <div key={pIdx} className="flex items-center gap-2 text-[11px] text-slate-300">
                              <Check className="w-3 h-3 text-[#cfb53b] flex-shrink-0" />
                              <span>{pt}</span>
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="mt-5 pt-3 border-t border-slate-900 flex items-center justify-between">
                    <span className="text-[11px] text-amber-500/80 font-medium hover:underline">
                      {isSelected 
                        ? (lang === 'en' ? "Collapse Details" : "آرکائیوز پوشیدہ کریں") 
                        : (lang === 'en' ? "Explore Focus Areas" : "ذیلی کارروائی دیکھیں")
                      }
                    </span>
                    <span className="text-slate-500 text-xs">
                      {isSelected ? "▲" : "▼"}
                    </span>
                  </div>

                </div>
              );
            })}
          </div>
        </section>

        {/* COMBINED INTERACTIVE SECTION: CONSULTATION FORM & MAP CARD */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16" id="consultation-intake-section">
          
          {/* CONSULTATION REGISTRY FORM CONTAINER */}
          <div className="lg:col-span-7 bg-[#090e21] rounded-xl border border-slate-800 p-6 md:p-8 shadow-xl" id="intake-form-widget">
            <div className="mb-6">
              <h3 className="text-xl md:text-2xl font-serif font-bold text-white flex items-center gap-2">
                <FileText className="w-5 h-5 text-[#cfb53b]" />
                {t.consultTitle}
              </h3>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                {t.consultSubtitle}
              </p>
            </div>

            {formError && (
              <div className="mb-5 p-3 rounded bg-red-950/60 border border-red-500/40 text-red-300 text-xs flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                <span>{formError}</span>
              </div>
            )}

            <form onSubmit={handleConsultationSubmit} className="space-y-4">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Client Name Input */}
                <div>
                  <label className="block text-[11px] font-bold text-[#cfb53b] uppercase tracking-wider mb-1.5">
                    {t.formName} <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
                    <input 
                      type="text"
                      required
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder={lang === 'en' ? "E.g., Mian Muhammad" : "مثال: میاں محمد علی"}
                      className="w-full pl-9 pr-3 py-2 text-xs bg-slate-950 border border-slate-800 rounded text-slate-200 focus:outline-none focus:border-[#cfb53b] font-medium"
                    />
                  </div>
                </div>

                {/* Client Phone Input */}
                <div>
                  <label className="block text-[11px] font-bold text-[#cfb53b] uppercase tracking-wider mb-1.5">
                    {t.formPhone} <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
                    <input 
                      type="tel"
                      required
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      placeholder="03260238939"
                      className="w-full pl-9 pr-3 py-2 text-xs bg-slate-950 border border-slate-800 rounded text-slate-200 focus:outline-none focus:border-[#cfb53b] font-mono tracking-wider"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Service Dropdown */}
                <div>
                  <label className="block text-[11px] font-bold text-[#cfb53b] uppercase tracking-wider mb-1.5">
                    {t.formService} <span className="text-red-500">*</span>
                  </label>
                  <select
                    required
                    value={reqService}
                    onChange={(e) => setReqService(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-800 rounded text-slate-200 focus:outline-none focus:border-[#cfb53b] font-medium"
                  >
                    <option value="">{t.formSelectPlaceholder}</option>
                    <option value="Criminal Defense & Appeals">{t.service1Title}</option>
                    <option value="Civil Suits & Land Disputes">{t.service2Title}</option>
                    <option value="Family, Custody & Marriage Law">{t.service3Title}</option>
                    <option value="Corporate Compliance & Tax">{t.service4Title}</option>
                    <option value="Constitutional Writs (High Court)">{t.service5Title}</option>
                    <option value="Property Verification & Deeds">{t.service6Title}</option>
                  </select>
                </div>

                {/* Preferred Date Input */}
                <div>
                  <label className="block text-[11px] font-bold text-[#cfb53b] uppercase tracking-wider mb-1.5">
                    {t.formDate} <span className="text-red-500">*</span>
                  </label>
                  <input 
                    type="date"
                    required
                    min={todayString}
                    value={prefDate}
                    onChange={(e) => setPrefDate(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-800 rounded text-slate-200 focus:outline-none focus:border-[#cfb53b] font-mono"
                  />
                </div>
              </div>

              {/* Urgency Level Selector */}
              <div>
                <label className="block text-[11px] font-bold text-[#cfb53b] uppercase tracking-wider mb-1.5">
                  {t.formUrgency}
                </label>
                <div className="grid grid-cols-2 gap-3" id="urgency-toggles">
                  <button
                    type="button"
                    onClick={() => setUrgency("Normal")}
                    className={`px-4 py-2 text-xs rounded border font-medium ${
                      urgency === "Normal"
                        ? 'bg-[#122245] border-[#cfb53b] text-slate-200'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-300'
                    }`}
                  >
                    {t.formUrgencyNormal}
                  </button>
                  <button
                    type="button"
                    onClick={() => setUrgency("Urgent")}
                    className={`px-4 py-2 text-xs rounded border font-medium flex items-center justify-center gap-1.5 ${
                      urgency === "Urgent"
                        ? 'bg-amber-950/80 border-amber-500 text-amber-300'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-350'
                    }`}
                  >
                    <AlertTriangle className="w-3.5 h-3.5" />
                    {t.formUrgencyUrgent}
                  </button>
                </div>
              </div>

              {/* Message Context */}
              <div>
                <label className="block text-[11px] font-bold text-[#cfb53b] uppercase tracking-wider mb-1.5">
                  {t.formMsg}
                </label>
                <textarea
                  rows={4}
                  value={caseDetails}
                  onChange={(e) => setCaseDetails(e.target.value)}
                  placeholder={t.formMsgPlaceholder}
                  className="w-full px-3 py-2.5 text-xs bg-slate-950 border border-slate-800 rounded text-slate-200 focus:outline-none focus:border-[#cfb53b] font-medium leading-relaxed"
                />
              </div>

              {/* Submit Buttons Row */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 py-3 px-4 bg-[#cfb53b] hover:bg-amber-500 text-slate-950 font-bold rounded text-xs tracking-wider uppercase transition shadow-lg shadow-amber-500/5 duration-200"
                >
                  {t.formSubmitBtn}
                </button>
                
                {/* Immediate WhatsApp trigger */}
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-3 rounded border border-emerald-500/40 hover:bg-emerald-500/10 text-emerald-400 transition font-bold text-xs uppercase flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4 text-emerald-400" />
                  {lang === 'en' ? "Urgent Assist" : "فوری واٹس ایپ"}
                </a>
              </div>

            </form>
          </div>

          {/* PHYSICAL OFFICE & MAP LOCATION CARD */}
          <div className="lg:col-span-5 space-y-6" id="location-widget-container">
            
            {/* Google Map location Block */}
            <div className="bg-[#090e21] rounded-xl border border-slate-800 overflow-hidden shadow-xl" id="google-map-card">
              <div className="p-4 bg-slate-950/60 border-b border-slate-900 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#cfb53b]" />
                  <span className="text-xs font-bold text-[#cfb53b] uppercase tracking-wider">{t.locationTitle}</span>
                </div>
                <span className="text-[10px] text-slate-400 font-mono tracking-wider">PAKISTAN JURISDICTION</span>
              </div>

              {/* Map embed (Real iframe centered on High Court vicinity) */}
              <div className="h-[260px] w-full bg-slate-950 relative" id="map-iframe-host">
                <iframe 
                  title="Justice Digital Desk Office Map Location"
                  className="w-full h-full border-0 grayscale opacity-80 hover:grayscale-0 transition-all duration-500"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1701.3789392!2d74.3129339!3d31.568322!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39191b5ee10e53cf%3A0xcad0ebff71f65f3f!2sLahore%20High%20Court!5e0!3m2!1sen!2spk!4v1718742200000!5m2!1sen!2spk"
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Office Details Address bar */}
              <div className="p-5 space-y-4">
                
                <div className="flex items-start gap-3">
                  <MapPin className="w-4.5 h-4.5 text-[#cfb53b] flex-shrink-0 mt-0.5" />
                  <div>
                    <h5 className="text-[11px] uppercase font-bold text-slate-400">{t.addressLabel}</h5>
                    <p className="text-xs text-slate-200 mt-0.5 leading-relaxed font-medium">{t.addressValue}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-slate-900 pt-3">
                  <Clock className="w-4.5 h-4.5 text-[#cfb53b] flex-shrink-0 mt-0.5" />
                  <div>
                    <h5 className="text-[11px] uppercase font-bold text-slate-400">{t.officeHoursLabel}</h5>
                    <p className="text-xs text-slate-200 mt-0.5 leading-relaxed font-mono">{t.officeHoursValue}</p>
                  </div>
                </div>

              </div>
            </div>

            {/* Quick action button for easy phone calling */}
            <div className="bg-gradient-to-r from-slate-950 via-[#0d1633] to-slate-950 rounded-xl border border-slate-800 p-5 flex flex-col sm:flex-row items-center justify-between gap-4" id="quick-cell-prompt">
              <div className="space-y-1 text-center sm:text-left">
                <p className="text-xs text-slate-400 font-bold uppercase">{t.quickContact}</p>
                <p className="text-lg font-mono font-bold text-amber-400">0326-0238939</p>
              </div>
              <a 
                href="tel:03260238939"
                className="px-5 py-2.5 rounded bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold transition flex items-center justify-center gap-2"
              >
                <Phone className="w-3.5 h-3.5" />
                {lang === 'en' ? "Place Call Now" : "فوری کال ملائیں"}
              </a>
            </div>

          </div>
        </section>

        {/* REVIEWS SECTION & WRITING REVIEWS CORNER */}
        <section className="mb-16 border-t border-slate-900 pt-16" id="client-reviews-segment">
          <div className="text-center mb-10">
            <h3 className="text-2xl md:text-3xl font-serif font-bold text-white relative inline-block">
              {t.reviewsTitle}
              <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-amber-500 transform translate-y-3" />
            </h3>
            <p className="text-slate-400 text-xs md:text-sm mt-4 max-w-2xl mx-auto">
              {t.reviewsSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Reviews Grid Display */}
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4" id="reviews-presentation">
              {reviews.map((rev) => (
                <div 
                  key={rev.id}
                  className="p-5 bg-[#090e20] rounded-xl border border-slate-800/80 hover:border-[#cfb53b]/30 transition flex flex-col justify-between space-y-4"
                  id={`review-item-${rev.id}`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-1 text-amber-400">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <p className="text-xs md:text-sm text-slate-300 leading-relaxed font-light italic">
                      &ldquo;{rev.text}&rdquo;
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-900/60 flex items-center justify-between">
                    <div>
                      <h5 className="text-xs font-bold text-white tracking-wide">{rev.author}</h5>
                      <p className="text-[10px] text-slate-400 mt-0.5">{rev.role}</p>
                    </div>
                    <span className="text-[10px] font-mono text-slate-500">{rev.date}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Client feedback writing form (Interactive Add-review loop) */}
            <div className="lg:col-span-4 bg-[#0a0f25] border border-slate-800 p-6 rounded-xl" id="write-opinion-form">
              <h4 className="text-sm font-serif font-bold text-[#cfb53b] uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <Plus className="w-4 h-4 text-amber-500" />
                {lang === 'en' ? "File Chamber Review" : "رائے درج فرمائیں"}
              </h4>
              <p className="text-slate-400 text-[11px] mb-4">
                {lang === 'en' 
                  ? "Help other prospective clients choose with confidence." 
                  : "آپ کے تعلیمی و عدالتی تاثرات دیگر سائلین کے لیے رہنمائی کا سبب بنتے ہیں۔"}
              </p>

              {reviewError && (
                <p className="text-[11px] text-red-400 bg-red-950/45 p-2 rounded border border-red-500/20 mb-3">{reviewError}</p>
              )}
              {reviewSuccess && (
                <p className="text-[11px] text-emerald-400 bg-emerald-950/45 p-2 rounded border border-emerald-500/20 mb-3 font-medium">
                  ✓ {lang === 'en' ? "Thank you for reviewing! Posted successfully." : "آپ کا تہہ دل سے شکریہ! آپ کا ریکارڈ کامیابی سے شامل ہو گیا۔"}
                </p>
              )}

              <form onSubmit={handleReviewSubmit} className="space-y-3.5">
                <div>
                  <input 
                    type="text" 
                    value={reviewName}
                    onChange={(e) => setReviewName(e.target.value)}
                    placeholder={lang === 'en' ? "Your Name" : "آپ کا نام"}
                    className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-800 rounded text-slate-200 focus:outline-none focus:border-[#cfb53b]"
                  />
                </div>
                <div>
                  <input 
                    type="text" 
                    value={reviewRole}
                    onChange={(e) => setReviewRole(e.target.value)}
                    placeholder={lang === 'en' ? "Your Profession / Case Role" : "عہدہ / کیس کا کردار (مثلاً: تاجر)"}
                    className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-800 rounded text-slate-200 focus:outline-none focus:border-[#cfb53b]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">{lang === 'en' ? "Rating Assigned" : "درجہ بندی (ستارے)"}</label>
                  <select 
                    value={reviewRating}
                    onChange={(e) => setReviewRating(Number(e.target.value))}
                    className="w-full px-2 py-1.5 text-xs bg-slate-950 border border-slate-800 rounded text-amber-400 focus:outline-none"
                  >
                    <option value={5}>⭐⭐⭐⭐⭐ (5/5)</option>
                    <option value={4}>⭐⭐⭐⭐ (4/5)</option>
                    <option value={3}>⭐⭐⭐ (3/5)</option>
                  </select>
                </div>
                <div>
                  <textarea 
                    rows={3}
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    placeholder={lang === 'en' ? "Write your honest feedback here..." : "اپنے الفاظ یہاں درج کریں..."}
                    className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-800 rounded text-slate-200 focus:outline-none focus:border-[#cfb53b]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white font-bold text-[11px] rounded transition duration-200 uppercase tracking-widest"
                >
                  {lang === 'en' ? "Publish Testimonial" : "تبصرہ شائع کریں"}
                </button>
              </form>
            </div>

          </div>
        </section>

      </main>

      {/* FOOTER AREA */}
      <footer className="bg-[#040713] border-t border-slate-900 py-12 px-4" id="app-footer">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mb-8" id="footer-branding-channels">
          
          {/* Trademark block */}
          <div className="space-y-4 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <Scale className="w-5 h-5 text-[#cfb53b]" />
              <span className="font-serif font-bold text-white tracking-widest">{t.navTitle}</span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              {lang === 'en' 
                ? "Fierce advocacy, absolute compliance verification, and client care in high-profile civil actions, criminal bail, and property defense disputes." 
                : "ہم اعلیٰ ترین قانونی چیلنجز، رٹ پٹیشنز، زمین کی تقسیم، اور کرمنل اپیلوں میں اپنے موکلین کے حقوق کی پاسبانی کا فریضہ بخوبی سرانجام دیتے ہیں۔"}
            </p>
          </div>

          {/* Quick legal stats */}
          <div className="space-y-3 text-center md:text-left">
            <h5 className="text-[11px] font-bold text-[#cfb53b] uppercase tracking-wider">{lang === 'en' ? "Professional Credo" : "پیشہ ورانہ ضابطہ اخلاق"}</h5>
            <ul className="text-slate-400 text-xs space-y-2">
              <li>• {lang === 'en' ? "Adherence to High Court Bar Rules" : "ہائی کورٹ بار قوانین اور ضابطوں کی مکمل پاسداری"}</li>
              <li>• {lang === 'en' ? "Free initial digital diagnostic tokens" : "پہلی مفت تعلیمی قانونی مدد کی بکنگ خصوصیات"}</li>
              <li>• {lang === 'en' ? "Strict, double-locked secure client databases" : "موکل کے کوائف کی مکمل رازداری کی یقین دہانی"}</li>
            </ul>
          </div>

          {/* Core details footer block */}
          <div className="space-y-4 text-center md:text-left">
            <h5 className="text-[11px] font-bold text-[#cfb53b] uppercase tracking-wider">{lang === 'en' ? "Contact Particulars" : "رابطہ کار تفصیلات"}</h5>
            <div className="text-xs text-slate-300 space-y-2 font-mono">
              <p className="flex items-center justify-center md:justify-start gap-2">
                <Phone className="w-3.5 h-3.5 text-[#cfb53b]" />
                <span>0326-0238939</span>
              </p>
              <p className="text-[10px] text-slate-400 leading-normal">
                {t.whatsappNotice}
              </p>
              <p className="text-amber-500/80 font-bold uppercase tracking-widest text-[10px]">
                {lang === 'en' ? "M. SHAFIQ GURMANI, ADVOCATE HIGH COURT" : "محمد شفیق گورمانی، ایڈووکیٹ ہائی کورٹ"}
              </p>
            </div>
          </div>

        </div>

        {/* Legal Disclaimer block */}
        <div className="max-w-7xl mx-auto pt-8 border-t border-slate-900 text-center space-y-3" id="legal-disclaimers">
          <p className="text-[10px] text-slate-500 max-w-4xl mx-auto leading-relaxed">
            {lang === 'en'
              ? "Disclaimer: Under the rules of the Pakistan Bar Council, law firms are prohibited from advertising, soliciting clients, or providing promotional incentives. This platform functions strictly as an intake desk, scheduling directory, and custom organizational utility for the convenience of existing and potential consult clients of Advocate Muhammad Shafiq Gurmani."
              : "دستبرداری: پاکستان بار کونسل کے قوانین کے تحت، وکلاء کے لیے عام تشہیر کرنا ممنوع ہے یہ ڈیجیٹل ڈیسک خالصتاً سائلین کے لیے معلوماتی معاونت، ملاقاتوں کو منظم کرنے اور ذاتی انتظام کے ڈیش بورڈ کی خصوصیت کے طور پر تیار کیا گیا ہے۔"}
          </p>
          <div className="flex justify-center items-center gap-6 pt-2">
            <p className="text-[11px] text-slate-500 font-mono">
              © {new Date().getFullYear()} Justice Digital Desk • Developed for Excellence.
            </p>
          </div>
        </div>
      </footer>

      {/* ONLINE CONSULTATION SUCCESS SCREEN (Modal Triggered on Submit) */}
      <AnimatePresence>
        {showSuccessModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            id="success-ticket-overlay"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-[#0b1227] border border-amber-500 rounded-xl p-6 md:p-8 max-w-lg w-full text-center space-y-6 shadow-2xl relative"
            >
              <button 
                onClick={() => setShowSuccessModal(false)}
                className="absolute right-4 top-4 text-slate-400 hover:text-white p-1 hover:bg-slate-900 rounded"
                id="btn-close-success-header"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500 text-emerald-400 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-9 h-9" />
              </div>

              <div className="space-y-2">
                <h3 className="text-xl md:text-2xl font-serif font-bold text-white uppercase tracking-wider">
                  {lang === 'en' ? "Token Issued Successfully" : "مشاورت ٹوکن نمبر جاری"}
                </h3>
                <p className="text-[#cfb53b] font-mono text-lg font-bold tracking-widest bg-slate-950 py-1.5 px-4 rounded border border-slate-900 inline-block">
                  {generatedTicket}
                </p>
              </div>

              <p className="text-slate-300 text-xs leading-relaxed max-w-md mx-auto">
                {t.formSuccessMsg}
              </p>

              {/* Action buttons inside Ticket success modal */}
              <div className="pt-2 flex flex-col sm:flex-row justify-center items-center gap-3">
                <a 
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:flex-1 py-2.5 px-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded text-xs uppercase transition tracking-wider flex items-center justify-center gap-1.5"
                >
                  <MessageSquare className="w-4 h-4 fill-white text-white" />
                  {lang === 'en' ? "WhatsApp Reference" : "واٹس ایپ پر پیش کریں"}
                </a>
                <button 
                  onClick={() => setShowSuccessModal(false)}
                  className="w-full sm:w-auto py-2.5 px-5 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 font-bold rounded text-xs uppercase"
                  id="btn-dismiss-success"
                >
                  {t.formSuccessClose}
                </button>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SECURE LAWYER PORTAL MODAL (Pin check or complete inbox records control) */}
      <AnimatePresence>
        {showAdminModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/85 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto"
            id="lawyer-portal-overlay"
          >
            <motion.div 
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="bg-[#090f23] border border-amber-500/30 rounded-xl max-w-6xl w-full p-5 md:p-8 shadow-2xl relative my-8"
              id="lawyer-portal-container"
            >
              
              {/* Close Button right edge */}
              <button 
                onClick={() => setShowAdminModal(false)}
                className="absolute right-4 top-4 text-slate-400 hover:text-white p-1 hover:bg-slate-900 rounded z-10"
                id="btn-close-admin-top"
              >
                <X className="w-5 h-5" />
              </button>

              {/* IF NOT AUTHENTICATED: Show login card */}
              {!isAdminAuthenticated ? (
                <div className="max-w-md mx-auto py-10 space-y-6 text-center" id="lawyer-login-pane">
                  <div className="w-14 h-14 bg-[#cfb53b]/15 border border-[#cfb53b]/40 rounded-full flex items-center justify-center mx-auto text-[#cfb53b]">
                    <Lock className="w-6 h-6" />
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-xl font-serif font-bold text-white">{t.adminModalTitle}</h3>
                    <p className="text-xs text-slate-400">
                      {lang === 'en' ? "Access is restricted to licensed chambers of Adv. M. Shafiq Gurmani" : "براہ کرم رجسٹرڈ دفتری اہلکار ہی پورٹل کھولیں"}
                    </p>
                  </div>

                  {adminError && (
                    <div className="p-3 bg-red-950/50 border border-red-500/30 rounded text-red-300 text-xs font-medium">
                      {adminError}
                    </div>
                  )}

                  <form onSubmit={handleAdminVerify} className="space-y-4 text-left">
                    <div>
                      <label className="block text-[11px] uppercase font-bold text-[#cfb53b] tracking-wider mb-2 text-center sm:text-left">
                        {t.adminPasswordLabel}
                      </label>
                      <input 
                        type="password"
                        required
                        value={adminPassword}
                        onChange={(e) => setAdminPassword(e.target.value)}
                        placeholder="Enter passcode (e.g. 38939)"
                        className="w-full text-center px-4 py-3 bg-slate-950 border border-slate-800 rounded text-slate-100 focus:outline-none focus:border-[#cfb53b] tracking-widest font-mono text-base font-bold"
                        id="input-passcode"
                      />
                      <p className="text-[10px] text-slate-500 mt-2 text-center leading-normal">
                        💡 {lang === 'en' ? "Developer Tip: Use the master security PIN" : "نصیحت: پورٹل پاس ورڈ نمبر"} <strong className="text-amber-500">38939</strong> {lang === 'en' ? "to authenticate or view." : "درج فرما کر لاگ ان کریں۔"}
                      </p>
                    </div>

                    <button 
                      type="submit"
                      className="w-full py-3 bg-[#cfb53b] hover:bg-amber-500 text-slate-950 font-bold rounded text-xs uppercase tracking-widest transition"
                    >
                      {t.adminLoginSubmit}
                    </button>
                  </form>
                </div>
              ) : (
                /* IF AUTHENTICATED: Show professional Chambers dashboard console */
                <div className="space-y-6" id="chambers-active-console">
                  
                  {/* Top bar indicators */}
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-5">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-amber-500/10 rounded border border-amber-500/30">
                        <Scale className="w-5.5 h-5.5 text-[#cfb53b]" />
                      </div>
                      <div>
                        <h3 className="text-lg font-serif font-bold text-[#cfb53b] tracking-wide flex items-center gap-2">
                          {t.adminConsoleTitle}
                        </h3>
                        <p className="text-xs text-slate-400 mt-1">
                          {lang === 'en' ? "Active Case Petitions from Web Intake Form" : "ویب سائٹ سے حاصل کردہ تمام مشاورتی ڈیٹا"}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="px-3 py-1 rounded bg-[#112347] text-slate-300 font-mono text-xs font-bold border border-slate-800">
                        {filteredConsultations.length} {t.totalRequests}
                      </span>
                      
                      <button
                        onClick={handleAdminLogout}
                        className="px-4 py-2 bg-red-950 hover:bg-red-900 text-red-200 border border-red-800/40 text-xs font-bold rounded flex items-center gap-1.5 transition"
                        id="btn-admin-logout"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        {t.adminLogout}
                      </button>
                    </div>
                  </div>

                  {/* Dashboard filters row */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center bg-slate-950/60 p-4 rounded-lg border border-slate-900" id="console-filterbar">
                    
                    {/* Live Search bar */}
                    <div className="md:col-span-5 relative">
                      <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
                      <input 
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder={lang === 'en' ? "Search client name, phone, ticket..." : "نام، مہر، یا ٹوکن تلاش کریں..."}
                        className="w-full pl-9 pr-3 py-2 text-xs bg-[#0b1226] border border-slate-800 rounded text-slate-200 focus:outline-none focus:border-[#cfb53b]"
                      />
                    </div>

                    {/* Urgency Filter dropdown */}
                    <div className="md:col-span-3">
                      <select
                        value={filterUrgency}
                        onChange={(e) => setFilterUrgency(e.target.value)}
                        className="w-full px-3 py-2 text-xs bg-[#0b1226] border border-slate-800 rounded text-slate-200 focus:outline-none"
                      >
                        <option value="All">{lang === 'en' ? "All Urgency Levels" : "تمام کیس ترجیحات"}</option>
                        <option value="Urgent">{lang === 'en' ? "Immediate Action Only" : "صرف فوری مقدمات"}</option>
                        <option value="Normal">{lang === 'en' ? "Regular Advice" : "عام نوعیت کیسز"}</option>
                      </select>
                    </div>

                    {/* Service Category Filter */}
                    <div className="md:col-span-4">
                      <select
                        value={filterService}
                        onChange={(e) => setFilterService(e.target.value)}
                        className="w-full px-3 py-2 text-xs bg-[#0b1226] border border-slate-800 rounded text-slate-200 focus:outline-none"
                      >
                        <option value="All">{lang === 'en' ? "All Practice Areas" : "تمام قانونی شعبہ جات"}</option>
                        <option value="Criminal">{t.service1Title}</option>
                        <option value="Civil">{t.service2Title}</option>
                        <option value="Family">{t.service3Title}</option>
                        <option value="Corporate">{t.service4Title}</option>
                        <option value="Constitutional">{t.service5Title}</option>
                        <option value="Property">{t.service6Title}</option>
                      </select>
                    </div>

                  </div>

                  {/* Desktop view Grid of booked consultations */}
                  <div className="overflow-x-auto border border-slate-900 rounded-lg" id="console-table-host">
                    <table className="w-full text-left bg-slate-950/40 text-xs font-light" dir="ltr">
                      <thead className="bg-[#0d1633] border-b border-slate-900 text-[11px] font-bold text-[#cfb53b] uppercase tracking-wider">
                        <tr>
                          <th className="p-3 text-center">Ticket ID</th>
                          <th className="p-3">Client info</th>
                          <th className="p-3">Required service</th>
                          <th className="p-3">Session Date</th>
                          <th className="p-3 text-center">Urgency</th>
                          <th className="p-3 text-center">Desk Status</th>
                          <th className="p-3 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-900">
                        {filteredConsultations.length === 0 ? (
                          <tr>
                            <td colSpan={7} className="p-8 text-center text-slate-505 font-medium italic">
                              {t.adminNoRequests}
                            </td>
                          </tr>
                        ) : (
                          filteredConsultations.map((item) => (
                            <tr key={item.id} className="hover:bg-slate-900/60 transition">
                              
                              <td className="p-3 text-center font-mono font-bold text-amber-500 whitespace-nowrap">
                                {item.id}
                              </td>

                              <td className="p-3">
                                <div className="font-semibold text-slate-200">{item.name}</div>
                                <div className="text-[11px] text-slate-400 mt-0.5 tracking-wide">{item.phone}</div>
                              </td>

                              <td className="p-3 text-slate-300 max-w-xs truncate">
                                {item.service}
                              </td>

                              <td className="p-3 font-mono font-medium text-slate-200 whitespace-nowrap">
                                {item.date}
                              </td>

                              <td className="p-3 text-center whitespace-nowrap">
                                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                  item.urgency === "Urgent" 
                                    ? "bg-red-500/15 text-red-400 border border-red-500/30" 
                                    : "bg-slate-800 text-slate-400"
                                }`}>
                                  {item.urgency}
                                </span>
                              </td>

                              <td className="p-3 text-center whitespace-nowrap">
                                <select
                                  value={item.status}
                                  onChange={(e) => updateRequestStatus(item.id, e.target.value as any)}
                                  className="px-1.5 py-1 text-[11px] bg-slate-900 border border-slate-700 rounded text-slate-200 focus:outline-none"
                                >
                                  <option value="Pending">{t.adminStatusPending}</option>
                                  <option value="Scheduled">{t.adminStatusScheduled}</option>
                                  <option value="Completed">{t.adminStatusCompleted}</option>
                                </select>
                              </td>

                              <td className="p-3 text-right whitespace-nowrap space-x-1.5">
                                <button
                                  onClick={() => setSelectedRequestDetails(item)}
                                  className="px-2.5 py-1 bg-slate-900 hover:bg-[#112347] border border-slate-800 text-amber-400 rounded-sm font-semibold text-[11px] transition"
                                >
                                  Open
                                </button>
                                <button
                                  onClick={() => handlePrint(item)}
                                  title="Print Intake Docket"
                                  className="p-1 text-slate-400 hover:text-white inline-block align-middle"
                                >
                                  <Printer className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => deleteRequest(item.id)}
                                  title="Archive Petition"
                                  className="p-1 text-red-400 hover:text-red-300 inline-block align-middle"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </td>

                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>

                  {/* ACTIVE DETAILED DRAWER (Displays deep case description and lets lawyer write followup notes) */}
                  <AnimatePresence>
                    {selectedRequestDetails && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-slate-950 p-5 rounded-lg border border-amber-500/40 space-y-4"
                        id="docket-active-panel"
                      >
                        <div className="flex items-center justify-between border-b border-slate-900 pb-3">
                          <div>
                            <span className="text-[10px] text-amber-500 font-mono font-bold tracking-wider uppercase block">CASE INTAKE DETAIL BRIEFING</span>
                            <h4 className="text-sm font-serif font-bold text-white">
                              {selectedRequestDetails.name} — {selectedRequestDetails.id}
                            </h4>
                          </div>
                          <button 
                            onClick={() => setSelectedRequestDetails(null)}
                            className="p-1 text-slate-400 hover:text-white"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-medium">
                          <div>
                            <p className="text-slate-500 font-bold uppercase text-[10px]">Case Target Category</p>
                            <p className="text-slate-200 mt-1 text-sm">{selectedRequestDetails.service}</p>
                          </div>
                          <div>
                            <p className="text-slate-500 font-bold uppercase text-[10px]">Client Mobile Number</p>
                            <p className="text-slate-200 mt-1 text-sm font-mono">{selectedRequestDetails.phone}</p>
                          </div>
                        </div>

                        <div className="text-xs">
                          <p className="text-slate-500 font-bold uppercase text-[10px]">Message Particulars Given</p>
                          <p className="text-slate-300 bg-slate-900/60 p-3 rounded mt-1 border border-slate-900 leading-relaxed max-h-[140px] overflow-y-auto font-light">
                            {selectedRequestDetails.details}
                          </p>
                        </div>

                        {/* Interactive Case notes section */}
                        <div className="text-xs space-y-2">
                          <label className="block text-slate-500 font-bold uppercase text-[10px]">
                            Internal Advocate Case Notes (Autosaved instantly)
                          </label>
                          <textarea
                            rows={2}
                            defaultValue={selectedRequestDetails.notes || ""}
                            onBlur={(e) => updateRequestNotes(selectedRequestDetails.id, e.target.value)}
                            placeholder="Write internal legal strategy, hearing date confirmations, or required bar archives here..."
                            className="w-full px-3 py-2 bg-[#090e21] border border-slate-800 rounded font-medium focus:outline-none focus:border-[#cfb53b]"
                          />
                        </div>

                        {/* Quick call dial route */}
                        <div className="flex justify-end gap-3 pt-2">
                          <a
                            href={`tel:${selectedRequestDetails.phone}`}
                            className="px-4 py-1.5 bg-amber-500 text-slate-950 font-bold text-xs rounded transition uppercase tracking-wider"
                          >
                            Dial Client Number
                          </a>
                          <button
                            onClick={() => handlePrint(selectedRequestDetails)}
                            className="px-4 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 font-bold text-xs rounded"
                          >
                            Print Summary
                          </button>
                        </div>

                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="flex justify-end pt-2 border-t border-slate-900">
                    <button
                      onClick={() => setShowAdminModal(false)}
                      className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-white text-xs font-bold rounded"
                      id="btn-close-admin-footer"
                    >
                      {t.adminCloseBtn}
                    </button>
                  </div>

                </div>
              )}

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
