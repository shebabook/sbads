import { motion } from "motion/react";
import { 
  ArrowRight, 
  CheckCircle2, 
  Mail, 
  ExternalLink,
  Menu,
  X,
  MapPin,
  Phone,
  Globe
} from "lucide-react";
import { FormEvent, useEffect, useState } from "react";
import { AgencyContent, Language } from "./types";
import { LOCALIZED_CONTENT } from "./content";

export default function App({ content: customContent }: { content?: AgencyContent }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [lang, setLang] = useState<Language>("en");
  const [formSubmitted, setFormSubmitted] = useState(false);

  const content = customContent ?? LOCALIZED_CONTENT[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const handleLanguageChange = (nextLang: Language) => {
    setLang(nextLang);
    setFormSubmitted(false);
  };

  const scrollToSection = (id: string) => {
    setIsMenuOpen(false);
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleFormSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-brand-navy/90 backdrop-blur-md border-b border-white/5">
        <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            {content.brand?.logoText && (
              <div className="w-10 h-10 bg-brand-orange flex items-center justify-center rounded">
                <span className="text-white font-heading font-extrabold text-xl">{content.brand.logoText}</span>
              </div>
            )}
            {(content.brand?.shortName || content.brand?.name) && (
              <span className="text-white font-heading font-bold text-xl tracking-tight hidden sm:block">
                {content.brand.shortName || content.brand.name?.split(" ")[0]}
              </span>
            )}
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {content.nav?.links?.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-white/80 hover:text-brand-orange transition-colors font-medium text-sm"
              >
                {link.name}
              </a>
            ))}

            {/* Language Switcher */}
            {!customContent && (
              <div
                className="inline-flex items-center bg-white/5 border border-white/15 rounded p-0.5"
                role="group"
                aria-label="Language switcher"
              >
                <Globe size={14} className="text-white/50 ml-2 mr-1.5" />
                <button
                  type="button"
                  onClick={() => handleLanguageChange("en")}
                  className={`px-2.5 py-1 rounded text-xs font-bold transition-all cursor-pointer ${
                    lang === "en"
                      ? "bg-brand-orange text-white"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => handleLanguageChange("bn")}
                  className={`px-2.5 py-1 rounded text-xs font-bold transition-all cursor-pointer ${
                    lang === "bn"
                      ? "bg-brand-orange text-white"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  বাংলা
                </button>
              </div>
            )}

            {content.nav?.cta && (
              <button
                id="nav-cta"
                type="button"
                onClick={() => scrollToSection("#contact")}
                className="bg-brand-orange text-white px-6 py-2.5 rounded hover:bg-brand-orange/90 transition-all font-bold text-sm tracking-wide cursor-pointer"
              >
                {content.nav.cta}
              </button>
            )}
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-3 md:hidden">
            {!customContent && (
              <div
                className="inline-flex items-center bg-white/5 border border-white/15 rounded p-0.5"
                role="group"
                aria-label="Language switcher"
              >
                <button
                  type="button"
                  onClick={() => handleLanguageChange("en")}
                  className={`px-2 py-1 rounded text-xs font-bold transition-all ${
                    lang === "en"
                      ? "bg-brand-orange text-white"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => handleLanguageChange("bn")}
                  className={`px-2 py-1 rounded text-xs font-bold transition-all ${
                    lang === "bn"
                      ? "bg-brand-orange text-white"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  বাংলা
                </button>
              </div>
            )}
            <button 
              type="button"
              className="text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </nav>

        {/* Mobile Nav Overlay */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-full left-0 right-0 bg-brand-navy border-b border-white/10 p-6 flex flex-col gap-6 md:hidden"
          >
            {content.nav?.links?.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-white text-lg font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            {content.nav?.cta && (
              <button
                type="button"
                onClick={() => scrollToSection("#contact")}
                className="bg-brand-orange text-white px-6 py-3 rounded font-bold"
              >
                {content.nav.cta}
              </button>
            )}
          </motion.div>
        )}
      </header>

      {/* SECTION 1 — HERO */}
      {content.hero && (
        <section className="relative min-h-screen flex items-center bg-brand-navy pt-20 overflow-hidden">
          <div className="absolute top-1/4 -right-1/4 w-[600px] h-[600px] bg-brand-orange/10 rounded-full blur-[120px]" />
          <div className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] bg-brand-blue/10 rounded-full blur-[120px]" />
          <div className="container mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center gap-16">
            <div className="w-full lg:w-3/5 text-left">
              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-white text-5xl md:text-7xl lg:text-[72px] font-heading font-extrabold leading-[1.1] mb-6"
              >
                {content.hero.headline} <br />
                {content.hero.headlineAccent && (
                  <span className="text-brand-orange italic">{content.hero.headlineAccent}</span>
                )}{" "}
                {content.hero.headlineSuffix ?? "to Ignore."}
              </motion.h1>
              {content.hero.subheadline && (
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="text-white/70 text-lg md:text-xl max-w-2xl mb-10 leading-relaxed"
                >
                  {content.hero.subheadline}
                </motion.p>
              )}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                {content.hero.ctaPrimary && (
                  <button
                    id="hero-cta-primary"
                    type="button"
                    onClick={() => scrollToSection("#contact")}
                    className="h-12 px-8 bg-brand-orange text-white font-bold rounded hover:bg-brand-orange/90 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {content.hero.ctaPrimary} <ArrowRight size={18} />
                  </button>
                )}
                {content.hero.ctaSecondary && (
                  <button
                    id="hero-cta-secondary"
                    type="button"
                    onClick={() => scrollToSection("#case-studies")}
                    className="h-12 px-8 bg-transparent text-white border border-white/20 font-bold rounded hover:bg-white/5 transition-all cursor-pointer"
                  >
                    {content.hero.ctaSecondary}
                  </button>
                )}
              </motion.div>
            </div>
            <div className="w-full lg:w-2/5 relative">
              <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative aspect-square">
                <div className="absolute inset-0 bg-gradient-to-br from-brand-orange/20 to-brand-blue/20 rounded-2xl rotate-3" />
                <div className="absolute inset-0 border border-white/10 rounded-2xl -rotate-3 backdrop-blur-sm flex items-center justify-center overflow-hidden">
                  <svg viewBox="0 0 200 200" className="w-full h-full opacity-30">
                    <path fill="none" stroke="currentColor" strokeWidth="0.5" className="text-brand-orange" d="M0,100 Q50,0 100,100 T200,100" />
                    <path fill="none" stroke="currentColor" strokeWidth="0.5" className="text-brand-blue" d="M0,80 Q50,180 100,80 T200,80" />
                    <circle cx="100" cy="100" r="50" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-white" />
                    <rect x="50" y="50" width="100" height="100" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-brand-orange" transform="rotate(45 100 100)" />
                  </svg>
                </div>
              </motion.div>
            </div>
          </div>
          {content.ticker && content.ticker.length > 0 && (
            <div className="absolute bottom-0 left-0 right-0 bg-brand-orange/10 backdrop-blur-sm border-t border-white/5 py-4 overflow-hidden">
              <div className="flex animate-marquee whitespace-nowrap gap-12">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="flex gap-12 text-white/40 font-heading font-black text-sm uppercase tracking-widest items-center">
                    {content.ticker?.map((item, index) => (
                      <span key={index} className="flex items-center gap-12">
                        {item} <span className="w-1 h-1 bg-brand-orange rounded-full"></span>
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* SECTION 2 — SOCIAL PROOF */}
      {content.socialProof && (
        <section className="bg-[#F5F5F5] py-12">
          <div className="container mx-auto px-6 text-center">
            {content.socialProof.label && (
              <p className="text-brand-navy/60 font-medium mb-8 uppercase tracking-widest text-xs">{content.socialProof.label}</p>
            )}
            <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-40 grayscale transition-all hover:grayscale-0">
              {content.socialProof.brands?.map((brand) => (
                <div key={brand} className="font-heading font-black text-2xl tracking-tighter text-brand-navy">{brand}</div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SECTION 3 — SERVICES */}
      {content.services && (
        <section id="services" className="bg-brand-navy section-padding relative overflow-hidden">
          <div className="container mx-auto px-6 relative z-10">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
              <div>
                {content.services.label && <p className="text-brand-orange font-bold uppercase tracking-widest text-sm mb-4">{content.services.label}</p>}
                {content.services.heading && <h2 className="text-white text-4xl md:text-5xl font-heading font-extrabold">{content.services.heading}</h2>}
              </div>
              {content.services.description && <p className="text-white/50 max-w-sm text-right hidden md:block">{content.services.description}</p>}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {content.services.items?.map((service, index) => (
                <motion.div key={index} whileHover={{ y: -10 }} className="group p-8 bg-white/5 border border-white/10 rounded hover:border-brand-orange/50 transition-all relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-0 bg-brand-orange transition-all duration-300 group-hover:h-full" />
                  <div className="w-14 h-14 border border-white/10 rounded flex items-center justify-center text-brand-orange mb-6 group-hover:bg-brand-orange group-hover:text-white transition-colors">{service.icon}</div>
                  <h3 className="text-white text-xl font-heading font-bold mb-4">{service.title}</h3>
                  <p className="text-white/60 mb-6 text-sm">{service.description}</p>
                  <a href={service.href || "#contact"} className="text-brand-orange font-bold text-sm inline-flex items-center gap-2 hover:gap-3 transition-all">{content.services?.learnMoreText || "Learn More"} <ArrowRight size={16} /></a>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SECTION 4 — WHY CHOOSE US */}
      {content.whyChooseUs && (
        <section className="bg-white section-padding">
          <div className="container mx-auto px-6">
            <div className="flex flex-col lg:flex-row items-center gap-20">
              <div className="w-full lg:w-1/2">
                {content.whyChooseUs.heading && <h2 className="text-brand-navy text-4xl md:text-5xl font-heading font-extrabold leading-tight mb-8">{content.whyChooseUs.heading}</h2>}
                <ul className="space-y-6">
                  {content.whyChooseUs.bullets?.map((item, i) => (
                    <li key={i} className="flex items-center gap-4 text-brand-navy/80 font-medium">
                      <div className="w-6 h-6 rounded-full bg-brand-orange/10 flex items-center justify-center text-brand-orange shrink-0"><CheckCircle2 size={16} /></div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="w-full lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-12">
                {content.whyChooseUs.stats?.map((stat, i) => (
                  <div key={i} className={`p-8 rounded ${i === 0 ? 'sm:col-span-2 bg-brand-navy text-white' : 'bg-[#F5F5F5] text-brand-navy'}`}>
                    <p className="text-5xl md:text-6xl font-heading font-black mb-2 text-brand-orange">{stat.value}</p>
                    <p className="font-bold uppercase tracking-widest text-xs opacity-70">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* SECTION 5 — PROCESS */}
      {content.process && (
        <section id="process" className="bg-[#F5F5F5] section-padding">
          <div className="container mx-auto px-6 text-center">
            {content.process.label && <p className="text-brand-orange font-bold uppercase tracking-widest text-sm mb-4">{content.process.label}</p>}
            {content.process.heading && <h2 className="text-brand-navy text-4xl md:text-5xl font-heading font-extrabold mb-12">{content.process.heading}</h2>}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
              <div className="hidden md:block absolute top-12 left-10 right-10 h-0.5 border-t-2 border-dashed border-brand-orange/20 z-0" />
              {content.process.steps?.map((step, i) => (
                <div key={i} className="relative z-10 flex flex-col items-center md:items-start group">
                  <div className="w-16 h-16 bg-white border-4 border-[#F5F5F5] ring-1 ring-brand-orange/20 rounded-full flex items-center justify-center text-brand-orange font-heading font-black text-xl mb-6 shadow-xl group-hover:bg-brand-orange group-hover:text-white transition-all duration-300">{step.number}</div>
                  <h3 className="text-brand-navy text-xl font-heading font-bold mb-2">{step.title}</h3>
                  <p className="text-brand-navy/60 text-sm">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SECTION 6 — CASE STUDIES */}
      {content.caseStudies && (
        <section id="case-studies" className="bg-brand-navy section-padding">
          <div className="container mx-auto px-6 text-center">
            {content.caseStudies.heading && <h2 className="text-white text-4xl md:text-5xl font-heading font-extrabold mb-4">{content.caseStudies.heading}</h2>}
            {content.caseStudies.subheadline && <p className="text-white/50 mb-16">{content.caseStudies.subheadline}</p>}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {content.caseStudies.items?.map((caseStudy, i) => (
                <motion.div key={i} whileHover={{ y: -5 }} className="group p-8 bg-white/5 border border-white/10 rounded flex flex-col h-full text-left">
                  <div className="flex justify-between items-start mb-10">
                    {caseStudy.tag && <span className="text-[10px] font-bold uppercase tracking-[0.2em] bg-brand-orange text-white px-2 py-1 rounded">{caseStudy.tag}</span>}
                    {caseStudy.type && <span className="text-white/30 text-xs font-medium">{caseStudy.type}</span>}
                  </div>
                  <h3 className="text-white text-2xl font-heading font-black mb-4 group-hover:text-brand-orange transition-colors">{caseStudy.result}</h3>
                  <p className="text-white/60 text-sm mb-10 flex-grow">{caseStudy.description}</p>
                  <a href={caseStudy.href || "#contact"} className="inline-flex items-center gap-2 text-white/50 group-hover:text-white font-bold text-sm">{content.caseStudies?.readMoreText || "Read Case Study"} <ExternalLink size={14} /></a>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SECTION 7 — TESTIMONIALS */}
      {content.testimonials && (
        <section className="bg-white section-padding">
          <div className="container mx-auto px-6 text-center">
            {content.testimonials.heading && <h2 className="text-brand-navy text-4xl md:text-5xl font-heading font-extrabold mb-16">{content.testimonials.heading}</h2>}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
              {content.testimonials.items?.map((t, i) => (
                <div key={i} className="p-10 bg-white border border-brand-navy/5 shadow-sm hover:shadow-xl transition-all rounded">
                  <div className="flex gap-1 text-brand-orange mb-6 text-sm">
                    {[...Array(t.rating || 5)].map((_, j) => <span key={j}>★</span>)}
                  </div>
                  <blockquote className="text-brand-navy/80 italic mb-10 leading-relaxed text-lg">"{t.text}"</blockquote>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-brand-navy/10 rounded-full flex items-center justify-center font-bold text-brand-navy">{t.name ? t.name[0] : "?"}</div>
                    <div>
                      <h4 className="text-brand-navy font-bold">{t.name}</h4>
                      <p className="text-brand-navy/50 text-xs font-medium uppercase tracking-wider">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SECTION 8 — CONTACT */}
      {content.contact && (
        <section id="contact" className="bg-white section-padding">
          <div className="container mx-auto px-6">
            <div className="flex flex-col lg:flex-row gap-20">
              <div className="w-full lg:w-1/2">
                <div className="flex flex-wrap gap-2 mb-8">
                  {content.contact.pills?.map(pill => (
                    <span key={pill} className="bg-brand-navy text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">{pill}</span>
                  ))}
                </div>
                {content.contact.heading && <h2 className="text-brand-navy text-4xl md:text-6xl font-heading font-extrabold mb-6">{content.contact.heading}</h2>}
                {content.contact.description && <p className="text-brand-navy/60 text-lg mb-12">{content.contact.description}</p>}
                
                <div className="space-y-8">
                  {content.contact.address && (
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-[#F5F5F5] rounded flex items-center justify-center text-brand-orange shrink-0"><MapPin size={20}/></div>
                      <div><h4 className="font-bold text-brand-navy">{content.contact.officeLabel || "Office"}</h4><p className="text-brand-navy/60">{content.contact.address}</p></div>
                    </div>
                  )}
                  {content.contact.email && (
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-[#F5F5F5] rounded flex items-center justify-center text-brand-orange shrink-0"><Mail size={20}/></div>
                      <div><h4 className="font-bold text-brand-navy">{content.contact.emailLabel || "Email"}</h4><p className="text-brand-navy/60">{content.contact.email}</p></div>
                    </div>
                  )}
                  {content.contact.phone && (
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-[#F5F5F5] rounded flex items-center justify-center text-brand-orange shrink-0"><Phone size={20}/></div>
                      <div><h4 className="font-bold text-brand-navy">{content.contact.phoneLabel || "Phone"}</h4><p className="text-brand-navy/60">{content.contact.phone}</p></div>
                    </div>
                  )}
                </div>
              </div>
              <div className="w-full lg:w-1/2">
                <div className="bg-white border border-brand-navy/10 p-8 md:p-12 rounded shadow-2xl">
                  <form className="space-y-6" onSubmit={handleFormSubmit}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-brand-navy/60">{content.contact.form?.nameLabel || "Your Name (Optional)"}</label>
                        <input type="text" className="w-full h-12 border border-brand-navy/10 rounded px-4 focus:outline-none focus:border-brand-orange" placeholder={content.contact.form?.namePlaceholder || "John Doe"} />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-brand-navy/60">{content.contact.form?.emailLabel || "Email (Optional)"}</label>
                        <input type="email" className="w-full h-12 border border-brand-navy/10 rounded px-4 focus:outline-none focus:border-brand-orange" placeholder={content.contact.form?.emailPlaceholder || "john@example.com"} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-brand-navy/60">{content.contact.form?.interestLabel || "Interest (Optional)"}</label>
                      <select className="w-full h-12 border border-brand-navy/10 rounded px-4 focus:outline-none focus:border-brand-orange bg-white appearance-none">
                        {(content.contact.form?.interestOptions || ["SEO & Organic Growth", "Paid Ads", "Social Media", "Web Design"]).map((opt) => (
                          <option key={opt}>{opt}</option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-brand-navy/60">{content.contact.form?.messageLabel || "Message (Optional)"}</label>
                      <textarea className="w-full h-32 border border-brand-navy/10 rounded p-4 focus:outline-none focus:border-brand-orange resize-none" placeholder={content.contact.form?.messagePlaceholder || "Tell us about your goals..."}></textarea>
                    </div>
                    <button type="submit" className="w-full h-14 bg-brand-orange text-white font-black rounded hover:translate-y-[-2px] transition-all shadow-lg cursor-pointer">{content.contact.form?.submitText || "Send My Message"}</button>
                    {formSubmitted && (
                      <p className="text-sm font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 rounded px-4 py-3">
                        {content.contact.form?.successMessage || "Thank you! We received your message and will get back to you within 24 hours."}
                      </p>
                    )}
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* CTA BANNER */}
      {content.ctaBanner && (
        <section className="bg-brand-orange py-20">
          <div className="container mx-auto px-6 text-center">
            {content.ctaBanner.heading && <h2 className="text-white text-4xl md:text-6xl font-heading font-black mb-6">{content.ctaBanner.heading}</h2>}
            {content.ctaBanner.subheadline && <p className="text-white/90 text-lg mb-10 max-w-2xl mx-auto">{content.ctaBanner.subheadline}</p>}
            {content.ctaBanner.ctaText && (
              <button
                type="button"
                onClick={() => scrollToSection("#contact")}
                className="h-14 px-10 bg-brand-navy text-white font-black rounded shadow-2xl hover:translate-y-[-2px] transition-all cursor-pointer"
              >
                {content.ctaBanner.ctaText}
              </button>
            )}
          </div>
        </section>
      )}

      {/* FOOTER */}
      <footer className="bg-brand-navy text-white py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
            <div>
              <div className="flex items-center gap-2 mb-6">
                {content.brand?.logoText && <div className="w-8 h-8 bg-brand-orange flex items-center justify-center rounded"><span className="text-white font-heading font-extrabold text-lg">{content.brand.logoText}</span></div>}
                <span className="text-white font-heading font-bold text-xl">{content.brand?.name}</span>
              </div>
              <p className="text-white/50 text-sm leading-relaxed">{content.footer?.description}</p>
            </div>
            <div>
              <h4 className="font-heading font-bold mb-6 text-sm uppercase tracking-widest text-brand-orange">{content.footer?.servicesHeading || "Services"}</h4>
              <ul className="space-y-4 text-sm text-white/50">
                {(content.footer?.serviceLinks || ["SEO & Growth", "Paid Ads", "Social Media", "Content", "Email"]).map(s => <li key={s}><a href="#services" className="hover:text-white">{s}</a></li>)}
              </ul>
            </div>
            <div>
              <h4 className="font-heading font-bold mb-6 text-sm uppercase tracking-widest text-brand-orange">{content.footer?.companyHeading || "Company"}</h4>
              <ul className="space-y-4 text-sm text-white/50">
                {(content.footer?.companyLinks || ["About Us", "Case Studies", "Contact Us", "Careers"]).map(c => <li key={c}><a href="#contact" className="hover:text-white">{c}</a></li>)}
              </ul>
            </div>
            <div>
              <h4 className="font-heading font-bold mb-6 text-sm uppercase tracking-widest text-brand-orange">{content.footer?.contactHeading || "Contact Info"}</h4>
              <div className="space-y-4 text-sm text-white/50">
                {content.contact?.email && <p>{content.contact.email}</p>}
                {content.contact?.phone && <p>{content.contact.phone}</p>}
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-white/5 text-[10px] font-bold uppercase tracking-widest text-white/20">
            <p>{content.footer?.copyright || `© 2024 ${content.brand?.name}. All Rights Reserved.`}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
