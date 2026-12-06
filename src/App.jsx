import React, { useMemo, useState } from "react";
import {
  Search, MapPin, Menu, UserRound, Wrench, Zap, Droplets, Hammer,
  Paintbrush, Grid3X3, ArrowRight, Phone, MessageCircle, ShieldCheck,
  Star, ChevronDown, Languages, BriefcaseBusiness
} from "lucide-react";

const copy = {
  en: {
    tagline: "Local skills. Real connections.",
    find: "Find trusted workers near you",
    sub: "Connect with skilled local professionals for your home, shop and workplace.",
    work: "What work do you need?",
    place: "Choose your area",
    search: "Find workers",
    categories: "Popular services",
    viewAll: "View all",
    nearby: "Skilled workers for every need",
    verified: "Admin-reviewed profiles",
    register: "Register as a worker",
    how: "How KaamSetu works",
    step1: "Search a service",
    step2: "Compare local profiles",
    step3: "Call or WhatsApp directly",
    join: "Are you a skilled worker?",
    joinText: "Create your profile and help customers in your area discover your skills.",
    joinButton: "Join KaamSetu",
    footer: "Helping local skills find local opportunities."
  },
  as: {
    tagline: "স্থানীয় দক্ষতা। প্ৰকৃত সংযোগ।",
    find: "আপোনাৰ ওচৰত বিশ্বাসযোগ্য কৰ্মী বিচাৰক",
    sub: "ঘৰ, দোকান আৰু কৰ্মস্থলীৰ বাবে স্থানীয় দক্ষ কৰ্মীৰ সৈতে যোগাযোগ কৰক।",
    work: "আপোনাক কি কামৰ প্ৰয়োজন?",
    place: "আপোনাৰ এলেকা বাছনি কৰক",
    search: "কৰ্মী বিচাৰক",
    categories: "জনপ্ৰিয় সেৱাসমূহ",
    viewAll: "সকলো চাওক",
    nearby: "প্ৰতিটো প্ৰয়োজনৰ বাবে দক্ষ কৰ্মী",
    verified: "এডমিনে পৰীক্ষা কৰা প্ৰফাইল",
    register: "কৰ্মী হিচাপে পঞ্জীয়ন কৰক",
    how: "KaamSetu কেনেকৈ কাম কৰে",
    step1: "সেৱা বিচাৰক",
    step2: "স্থানীয় প্ৰফাইল তুলনা কৰক",
    step3: "সরাসৰি কল বা WhatsApp কৰক",
    join: "আপুনি এজন দক্ষ কৰ্মী নেকি?",
    joinText: "নিজৰ প্ৰফাইল তৈয়াৰ কৰক আৰু আপোনাৰ এলেকাৰ গ্ৰাহকক আপোনাৰ দক্ষতা চিনিবলৈ সহায় কৰক।",
    joinButton: "KaamSetu-ত যোগদান কৰক",
    footer: "স্থানীয় দক্ষতাৰ বাবে স্থানীয় সুযোগ।"
  },
  hi: {
    tagline: "स्थानीय हुनर। सीधा संपर्क।",
    find: "अपने आसपास भरोसेमंद कारीगर खोजें",
    sub: "घर, दुकान और कार्यस्थल के लिए स्थानीय कुशल कारीगरों से जुड़ें।",
    work: "आपको कौन-सा काम करवाना है?",
    place: "अपना क्षेत्र चुनें",
    search: "कारीगर खोजें",
    categories: "लोकप्रिय सेवाएँ",
    viewAll: "सभी देखें",
    nearby: "हर जरूरत के लिए कुशल कारीगर",
    verified: "एडमिन द्वारा जाँची गई प्रोफाइल",
    register: "कारीगर के रूप में रजिस्टर करें",
    how: "KaamSetu कैसे काम करता है",
    step1: "सेवा खोजें",
    step2: "स्थानीय प्रोफाइल देखें",
    step3: "सीधे Call या WhatsApp करें",
    join: "क्या आप कुशल कारीगर हैं?",
    joinText: "अपनी प्रोफाइल बनाएँ और अपने क्षेत्र के ग्राहकों तक अपना हुनर पहुँचाएँ।",
    joinButton: "KaamSetu से जुड़ें",
    footer: "स्थानीय हुनर को स्थानीय अवसरों से जोड़ना।"
  }
};

const categories = [
  { key: "mason", icon: Hammer, en: "Mason", as: "ৰাজমিস্ত্ৰী", hi: "राजमिस्त्री" },
  { key: "electrician", icon: Zap, en: "Electrician", as: "ইলেক্ট্ৰিচিয়ান", hi: "इलेक्ट्रीशियन" },
  { key: "plumber", icon: Droplets, en: "Plumber", as: "প্লাম্বাৰ", hi: "प्लंबर" },
  { key: "carpenter", icon: Wrench, en: "Carpenter", as: "কাঠমিস্ত্ৰী", hi: "बढ़ई" },
  { key: "painter", icon: Paintbrush, en: "Painter", as: "ৰং মিস্ত্ৰী", hi: "पेंटर" },
  { key: "more", icon: Grid3X3, en: "More services", as: "অন্য সেৱা", hi: "अन्य सेवाएँ" }
];

export function App() {
  const [lang, setLang] = useState("en");
  const [service, setService] = useState("");
  const [area, setArea] = useState("Sivasagar");
  const [mobileMenu, setMobileMenu] = useState(false);
  const t = copy[lang];

  const categoryName = (c) => c[lang];
  const searchHref = useMemo(() => {
    const params = new URLSearchParams();
    if (service) params.set("service", service);
    if (area) params.set("area", area);
    return `/workers?${params.toString()}`;
  }, [service, area]);

  return (
    <div className="app-shell">
      <header className="site-header">
        <a className="brand" href="/" aria-label="KaamSetu Assam home">
          <span className="brand-mark"><Wrench size={22} /></span>
          <span><strong>KaamSetu</strong><small>ASSAM</small></span>
        </a>
        <nav className={`main-nav ${mobileMenu ? "open" : ""}`}>
          <a href="#services">{t.categories}</a>
          <a href="#how">{t.how}</a>
          <a href="#join">{t.register}</a>
        </nav>
        <div className="header-actions">
          <label className="language-picker">
            <Languages size={16}/>
            <select value={lang} onChange={(e) => setLang(e.target.value)} aria-label="Select language">
              <option value="en">English</option>
              <option value="as">অসমীয়া</option>
              <option value="hi">हिन्दी</option>
            </select>
            <ChevronDown size={14}/>
          </label>
          <a className="login-link" href="/login"><UserRound size={17}/> <span>Login</span></a>
          <button className="menu-button" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Toggle menu"><Menu/></button>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot"/> {t.tagline}</div>
            <h1>{t.find}</h1>
            <p>{t.sub}</p>
            <div className="search-panel">
              <label className="search-field">
                <span>{t.work}</span>
                <select value={service} onChange={(e) => setService(e.target.value)}>
                  <option value="">All services</option>
                  {categories.slice(0,5).map(c => <option key={c.key} value={c.key}>{categoryName(c)}</option>)}
                </select>
              </label>
              <span className="search-divider"/>
              <label className="search-field location-field">
                <span>{t.place}</span>
                <select value={area} onChange={(e) => setArea(e.target.value)}>
                  <option>Sivasagar</option>
                  <option>Amguri</option>
                  <option>Nazira</option>
                  <option>Demow</option>
                  <option>Sonari</option>
                </select>
              </label>
              <a className="search-button" href={searchHref}><Search size={18}/>{t.search}</a>
            </div>
            <div className="trust-line"><ShieldCheck size={17}/>{t.verified}<span>•</span> Sivasagar pilot</div>
          </div>
          <div className="hero-art">
            <div className="hero-orbit orbit-one"/>
            <div className="hero-orbit orbit-two"/>
            <div className="hero-card main-worker-card">
              <div className="worker-illustration"><BriefcaseBusiness size={46}/></div>
              <div><strong>Local skilled professionals</strong><span>One place. Many skills.</span></div>
              <span className="online-dot"/>
            </div>
            <div className="floating-chip chip-top"><Zap size={17}/> Electricians</div>
            <div className="floating-chip chip-bottom"><Droplets size={17}/> Plumbers</div>
            <div className="hero-stat"><strong>Assam</strong><span>Starting in Sivasagar</span></div>
          </div>
        </section>

        <section className="category-section section-wrap" id="services">
          <div className="section-heading">
            <div><span className="section-kicker">EXPLORE BY CATEGORY</span><h2>{t.categories}</h2></div>
            <a href="/workers" className="text-link">{t.viewAll} <ArrowRight size={16}/></a>
          </div>
          <div className="category-grid">
            {categories.map((c) => {
              const Icon = c.icon;
              return <a className="category-card" href={`/workers?service=${c.key}`} key={c.key}>
                <span className="category-icon"><Icon size={23}/></span>
                <strong>{categoryName(c)}</strong>
                <ArrowRight className="category-arrow" size={16}/>
              </a>;
            })}
          </div>
        </section>

        <section className="why-section section-wrap" id="how">
          <div className="section-heading">
            <div><span className="section-kicker">SIMPLE AND LOCAL</span><h2>{t.how}</h2></div>
          </div>
          <div className="steps-grid">
            {[{n:"01",icon:Search,title:t.step1},{n:"02",icon:UserRound,title:t.step2},{n:"03",icon:MessageCircle,title:t.step3}].map((s) => {
              const Icon=s.icon;
              return <article className="step-card" key={s.n}><span className="step-number">{s.n}</span><span className="step-icon"><Icon size={24}/></span><h3>{s.title}</h3></article>;
            })}
          </div>
        </section>

        <section className="join-section section-wrap" id="join">
          <div className="join-card">
            <div className="join-icon"><Wrench size={30}/></div>
            <div className="join-copy"><h2>{t.join}</h2><p>{t.joinText}</p><small>60 days free trial · Then ₹100/month</small></div>
            <a className="join-button" href="/register">{t.joinButton}<ArrowRight size={17}/></a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="/"><span className="brand-mark"><Wrench size={20}/></span><span><strong>KaamSetu</strong><small>ASSAM</small></span></a>
        <p>{t.footer}</p>
        <span>© {new Date().getFullYear()} KaamSetu Assam</span>
      </footer>

      <nav className="mobile-bottom-nav" aria-label="Mobile navigation">
        <a href="/"><Grid3X3 size={19}/><span>Home</span></a>
        <a href="/workers"><Search size={19}/><span>Find</span></a>
        <a href="/register"><UserRound size={19}/><span>Join</span></a>
        <a href="/login"><BriefcaseBusiness size={19}/><span>Account</span></a>
      </nav>
    </div>
  );
}