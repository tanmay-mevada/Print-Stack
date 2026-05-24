"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import {
  Upload,
  Zap,
  ShieldCheck,
  ArrowRight,
  FileText,
  CreditCard,
  ChevronRight,
  MousePointer2,
  Sparkles,
  Store,
  Layers,
  Code2,
  Database,
  Smartphone,
  CheckCircle2,
  Sun,
  Moon,
  Github,
  ArrowUp,
  LogOut,
  LayoutDashboard
} from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { useTranslations } from "next-intl";
import Link from "next/link";
import LanguageSwitcher from "@/components/LanguageSwitcher";

export default function Home() {
  const t = useTranslations();
  const tHome = useTranslations("home");
  const { isDark, toggleTheme } = useTheme();
  const router = useRouter();

  const [showTop, setShowTop] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowTop(window.scrollY > 500);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Fetch user session on mount
  useEffect(() => {
    const fetchUser = async () => {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setUser(user);
      }
    };
    fetchUser();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    setUser(null);
    setIsDropdownOpen(false);
    router.refresh();
  };

  // Determine portal route based on role
  const userRole = user?.user_metadata?.role || "student";
  const portalLink = userRole === "shopkeeper" || userRole === "admin" ? "/shop/dashboard" : "/student/dashboard";

  return (
    <div className={`min-h-screen font-sans transition-colors duration-500 ${isDark ? "bg-[#0A0A0A] text-white selection:bg-white/30 selection:text-white" : "bg-[#faf9f6] text-stone-900 selection:bg-black/20 selection:text-black"}`}>

      {/* ================= NAVIGATION ================= */}
      <nav className={`fixed top-0 w-full z-50 backdrop-blur-xl border-b transition-colors duration-500 ${isDark ? "bg-[#0A0A0A]/80 border-white/10" : "bg-[#faf9f6]/80 border-black/10"}`}>
        <div className="flex justify-between items-center px-6 py-4 max-w-7xl mx-auto">

          {/* ================= LOGO ================= */}
          <a href="#home" className="flex items-center gap-3">
            <div className="w-9 h-9 flex items-center justify-center">
              <img src={isDark ? "/pblackx.png" : "/pwhitex.png"} alt="PrintStack Logo" className="w-9 h-9 object-contain" />
            </div>
            <span className={`font-bold text-xl tracking-tight transition-colors ${isDark ? "text-white" : "text-stone-900"}`}>
              PrintStack
            </span>
          </a>

          {/* ================= NAV LINKS ================= */}
          <div className={`hidden md:flex gap-8 font-semibold text-sm transition-colors ${isDark ? "text-white/50" : "text-stone-500"}`}>
            {[
              { label: tHome("nav.howItWorks"), href: "#how-it-works" },
              { label: tHome("nav.features"), href: "#features" },
              { label: tHome("nav.techStack"), href: "#tech-stack" },
            ].map((item) => (
              <a key={item.href} href={item.href} className={`transition-colors duration-200 ${isDark ? "hover:text-white" : "hover:text-stone-900"}`}>
                {item.label}
              </a>
            ))}
          </div>

          {/* ================= RIGHT SIDE ================= */}
          <div className="flex items-center gap-3 sm:gap-4">
            <LanguageSwitcher />
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-full transition-all duration-300 ${isDark ? "bg-white/10 hover:bg-white/20 text-white" : "bg-black/5 hover:bg-black/10 text-stone-900"}`}
              aria-label="Toggle Theme"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Auth Buttons / Profile Dropdown (Desktop Only) */}
            <div className="hidden sm:flex items-center gap-3">
              {!user ? (
                <>
                  <Link href="/login">
                    <span className={`text-sm font-bold transition-colors ${isDark ? "text-white/70 hover:text-white" : "text-stone-600 hover:text-stone-900"}`}>
                      {t("common.logIn")}
                    </span>
                  </Link>
                  <Link href="/signup">
                    <span className={`px-5 py-2.5 text-sm font-bold rounded-full transition-all duration-300 ${isDark ? "bg-white text-black hover:bg-gray-200" : "bg-stone-900 text-white hover:bg-stone-800"}`}>
                      {t("common.signUp")}
                    </span>
                  </Link>
                </>
              ) : (
                <div className="relative">
                  <button
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className={`w-10 h-10 border rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${isDark ? 'border-white/20 bg-[#111111] hover:bg-white/10 text-white' : 'border-stone-300 bg-white hover:bg-stone-100 text-stone-900 shadow-sm'}`}
                  >
                    {user?.user_metadata?.name ? user.user_metadata.name.charAt(0).toUpperCase() : 'U'}
                  </button>

                  {/* Dropdown Menu */}
                  {isDropdownOpen && (
                    <div className={`absolute right-0 mt-3 w-48 border rounded-2xl shadow-xl z-50 overflow-hidden transition-colors duration-300 animate-in fade-in slide-in-from-top-2 ${isDark ? 'bg-[#111111] border-white/10 shadow-black' : 'bg-white border-stone-200 shadow-stone-200/50'}`}>
                      <div className={`p-2 border-b ${isDark ? 'border-white/10' : 'border-stone-100'}`}>
                        <Link href={portalLink} className={`flex items-center gap-2 p-3 rounded-xl text-sm font-bold transition-colors ${isDark ? 'hover:bg-white/10 text-white/80 hover:text-white' : 'hover:bg-stone-50 text-stone-700 hover:text-stone-900'}`}>
                          <LayoutDashboard className="w-4 h-4" /> {t("common.goToPortal")}
                        </Link>
                      </div>
                      <div className="p-2">
                        <button onClick={handleSignOut} className={`w-full flex items-center gap-2 p-3 rounded-xl text-sm font-bold transition-colors text-left ${isDark ? 'hover:bg-red-500/10 text-red-400 hover:text-red-300' : 'hover:bg-red-50 text-red-600 hover:text-red-700'}`}>
                          <LogOut className="w-4 h-4" /> {t("common.signOut")}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      <section
        className={`relative w-full min-h-[95svh] lg:min-h-[85vh] flex flex-col items-center justify-center overflow-hidden pt-28 lg:pt-24 pb-16 lg:pb-12 transition-colors duration-500 ${isDark ? "bg-[#0A0A0A]" : "bg-[#faf9f6]"}`}
      >
        {/* --- 1. MODERN TECH GRID BACKGROUND (Fixed for Light Mode) --- */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div 
            className={`absolute inset-0 bg-[size:24px_24px] sm:bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_70%,transparent_100%)] transition-all duration-500 ${
              isDark 
                ? "bg-[linear-gradient(to_right,#ffffff0f_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0f_1px,transparent_1px)] opacity-100" 
                : "bg-[linear-gradient(to_right,#00000014_1px,transparent_1px),linear-gradient(to_bottom,#00000014_1px,transparent_1px)] opacity-100"
            }`}
          ></div>
        </div>

        {/* --- 2. AMBIENT GLOWING ORB (Fixed for Light Mode) --- */}
        <div 
          className={`absolute top-0 -translate-y-12 left-1/2 -translate-x-1/2 w-[120vw] h-[40vh] md:w-[60vw] md:h-[50vh] rounded-[100%] blur-[80px] md:blur-[120px] transition-all duration-700 pointer-events-none ${
            isDark 
              ? "bg-indigo-600/40 opacity-40 md:opacity-30" 
              : "bg-indigo-500/30 opacity-80 md:opacity-60"
          }`}
        ></div>

        {/* ------------------------------------------------------------- */}

        {/* Floating Card 1 (Desktop) */}
        <div
          className={`hidden lg:block absolute top-[25%] left-[8%] xl:left-[12%] backdrop-blur-xl border p-6 rounded-3xl w-72 -rotate-6 hover:rotate-0 hover:scale-105 transition-all duration-500 ${isDark ? "bg-[#111111]/80 border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.8)]" : "bg-white/80 border-black/10 shadow-[0_20px_60px_rgba(0,0,0,0.1)]"}`}
        >
          <div className="flex items-center gap-4 ">
            <div
              className={`w-14 h-14 rounded-2xl flex items-center justify-center border transition-colors ${isDark ? "bg-white/5 border-white/10" : "bg-black/5 border-black/10"}`}
            >
              <FileText
                className={`w-7 h-7 transition-colors ${isDark ? "text-white" : "text-stone-900"}`}
              />
            </div>
            <div>
              <p className={`text-base font-bold truncate transition-colors ${isDark ? "text-white" : "text-stone-900"}`}>Project_Thesis.pdf</p>
              <div className="flex items-center gap-2 mt-1">
                <CheckCircle2 className={`w-4 h-4 transition-colors ${isDark ? "text-white" : "text-stone-900"}`} />
                <p className={`text-xs uppercase tracking-wider transition-colors ${isDark ? "text-white/60" : "text-stone-500"}`}>{tHome("hero.projectReady")}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Floating OTP Card (Desktop) */}
        <div
          className={`hidden lg:block absolute bottom-[15%] right-[8%] xl:right-[12%] backdrop-blur-xl p-8 rounded-[2.5rem] w-64 rotate-6 hover:rotate-0 hover:scale-110 transition-all duration-500 border ${isDark ? "bg-[#111111]/90 border-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.9)] text-white" : "bg-stone-900/90 border-stone-800 shadow-[0_30px_80px_rgba(0,0,0,0.2)] text-white"}`}
        >
          <div className="flex justify-between items-center mb-5">
            <p className={`text-xs uppercase tracking-widest font-bold transition-colors ${isDark ? "text-white/50" : "text-white/60"}`}>{tHome("hero.secureOtp")}</p>
            <ShieldCheck className="w-6 h-6 text-white" />
          </div>
          <p className="text-5xl font-black tracking-tight text-white">392-817</p>
          <p className={`text-sm mt-2 transition-colors ${isDark ? "text-white/50" : "text-white/60"}`}>{tHome("hero.revealAtCounter")}</p>
        </div>

        {/* Floating Payment Chip */}
        <div className={`hidden lg:flex absolute top-[35%] right-[16%] xl:right-[20%] border px-6 py-4 rounded-full items-center gap-3 hover:scale-110 transition-all duration-400 ${isDark ? "bg-[#1A1A1A] border-white/10 shadow-[0_15px_40px_rgba(0,0,0,0.8)]" : "bg-white border-black/10 shadow-[0_15px_40px_rgba(0,0,0,0.1)]"}`}>
          <MousePointer2 className={`w-5 h-5 transition-colors ${isDark ? "text-white" : "text-stone-900"}`} />
          <span className={`text-sm font-semibold transition-colors ${isDark ? "text-white/80" : "text-stone-800"}`}>{tHome("hero.instantPayment")}</span>
        </div>

        {/* Core Content */}
        <div className="relative z-10 text-center px-4 lg:px-6 max-w-5xl">

          {/* Top Badges / Tags (Grouped in a flex container) */}
          <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 mb-12 lg:mb-10">
            {/* Custom Welcome Message (Shown when logged in) */}
            {user && (
              <span className={`inline-flex items-center gap-2 px-5 py-2 rounded-full border text-xs md:text-sm font-bold shadow-sm backdrop-blur-md transition-colors animate-in fade-in slide-in-from-bottom-4 duration-700 ${isDark ? "bg-white/10 border-white/20 text-white" : "bg-black/5 border-black/10 text-stone-800"}`}>
                Welcome back, {user.user_metadata?.name?.split(' ')[0] || "Student"}
              </span>
            )}
          </div>

          <h1 className={`text-4xl lg:text-[10rem] xl:text-[11.5rem] leading-[0.85] font-black tracking-[-0.06em] transition-colors duration-500 lg:tracking-tight tracking-widest ${isDark ? "text-white" : "text-stone-900"}`}>
            {tHome("hero.queueFree")}
            <br />
            <span className={`lg:mt-0 mt-3 block ${isDark ? "text-white/40" : "text-black/20"}`}>{tHome("hero.printing")}</span>
          </h1>

          <p className={`mt-6 md:mt-8 lg:mt-8 lg:text-xl sm:text-2xl font-medium max-w-3xl mx-auto leading-relaxed transition-colors duration-500 ${isDark ? "text-white/60" : "text-stone-600"}`}>
            {tHome("hero.tagline")}
          </p>

          <div className="mt-10 lg:mt-10 flex flex-col sm:flex-row justify-center items-center gap-6">
            
            {/* Desktop Buttons */}
            <div className="hidden lg:flex items-center gap-4">
              <Link href={portalLink}>
                <button className={`w-auto px-8 lg:px-10 py-4 lg:py-5 font-black rounded-xl lg:rounded-2xl text-md lg:text-lg hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 whitespace-nowrap ${isDark ? "bg-white text-black hover:shadow-[0_20px_60px_rgba(255,255,255,0.2)]" : "bg-stone-900 text-white hover:shadow-[0_20px_60px_rgba(0,0,0,0.2)]"}`}>
                  {t("common.goToPortal")} <ArrowRight className="w-5 h-5" />
                </button>
              </Link>

              <Link href="https://github.com/tanmay-mevada/Print-Stack" target="_blank">
                <button className={`w-auto px-8 lg:px-10 py-4 lg:py-5 font-black rounded-xl lg:rounded-2xl text-md lg:text-lg hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 whitespace-nowrap border ${isDark ? "bg-white/5 border-white/20 text-white hover:bg-white/10" : "bg-black/5 border-black/10 text-stone-900 hover:bg-black/10"}`}>
                  <Github className="w-5 h-5" /> Visit Repo
                </button>
              </Link>
            </div>

            {/* Mobile Auth/Portal Buttons */}
            <div className="flex sm:hidden gap-3 mt-4">
              {!user ? (
                <>
                  <Link href="/login">
                    <button className={`px-6 py-2.5 text-lg font-bold rounded-full transition-all duration-300 ${isDark ? "bg-white/10 text-white hover:bg-white/20" : "bg-black/5 text-stone-900 hover:bg-black/10"}`}>
                      {t("common.logIn")}
                    </button>
                  </Link>
                  <Link href="/signup">
                    <button className={`px-6 py-2.5 text-md font-bold rounded-full transition-all duration-300 ${isDark ? "bg-white text-black hover:bg-gray-200" : "bg-stone-900 text-white hover:bg-stone-800"}`}>
                      {t("common.signUp")}
                    </button>
                  </Link>
                </>
              ) : (
                <Link href={portalLink}>
                  <button className={`px-8 py-3 text-md font-bold rounded-full transition-all duration-300 ${isDark ? "bg-white text-black hover:bg-gray-200" : "bg-stone-900 text-white hover:bg-stone-800"}`}>
                    {t("common.goToPortal")}
                  </button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section id="how-it-works" className={`py-20 md:py-32 px-5 md:px-6 border-y relative z-10 transition-colors duration-500 ${isDark ? "bg-[#0A0A0A] border-white/10" : "bg-white border-black/10"}`}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14 md:mb-24 space-y-3 md:space-y-4">
            <h2 className={`text-3xl sm:text-4xl md:text-6xl font-black tracking-tight transition-colors duration-500 ${isDark ? "text-white" : "text-stone-900"}`}>{tHome("howItWorks.title")}</h2>
            <p className={`max-w-xl md:max-w-2xl mx-auto text-base sm:text-lg md:text-xl font-medium transition-colors duration-500 ${isDark ? "text-white/60" : "text-stone-600"}`}>
              {tHome("howItWorks.subtitle")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {[
              { step: "01", title: tHome("howItWorks.step1.title"), desc: tHome("howItWorks.step1.desc"), icon: Upload },
              { step: "02", title: tHome("howItWorks.step2.title"), desc: tHome("howItWorks.step2.desc"), icon: CreditCard },
              { step: "03", title: tHome("howItWorks.step3.title"), desc: tHome("howItWorks.step3.desc"), icon: ShieldCheck },
            ].map((item, idx) => (
              <div key={idx} className="relative group">
                <div className={`text-6xl md:text-8xl font-black absolute -top-6 md:-top-10 -left-4 md:-left-6 select-none z-20 transition-colors duration-500 ${isDark ? "text-white/5 group-hover:text-white/10" : "text-black/5 group-hover:text-black/10"}`}>
                  {item.step}
                </div>
                <div className={`relative rounded-2xl md:rounded-3xl p-6 md:p-10 h-full border hover:-translate-y-2 transition-all duration-500 ${isDark ? "bg-[#111111] border-white/10 hover:border-white/30 hover:shadow-[0_0_40px_rgba(255,255,255,0.05)]" : "bg-[#faf9f6] border-black/5 hover:border-black/20 hover:shadow-[0_0_40px_rgba(0,0,0,0.05)]"}`}>
                  <div className={`w-14 h-14 md:w-16 md:h-16 border rounded-xl md:rounded-2xl flex items-center justify-center mb-6 md:mb-8 transition-all duration-500 ${isDark ? "bg-white/5 border-white/10 group-hover:bg-white" : "bg-black/5 border-black/10 group-hover:bg-stone-900"}`}>
                    <item.icon className={`w-6 h-6 md:w-8 h-8 transition-colors ${isDark ? "text-white group-hover:text-black" : "text-stone-900 group-hover:text-white"}`} />
                  </div>
                  <h3 className={`text-xl md:text-2xl font-bold mb-3 md:mb-4 transition-colors ${isDark ? "text-white" : "text-stone-900"}`}>{item.title}</h3>
                  <p className={`text-sm md:text-base font-medium leading-relaxed transition-colors ${isDark ? "text-white/60" : "text-stone-600"}`}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FEATURES GRID ================= */}
      <section id="features" className={`py-16 md:py-20 px-5 md:px-6 transition-colors duration-500 ${isDark ? "bg-[#0A0A0A]" : "bg-[#faf9f6]"}`}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">

            <div className={`md:col-span-8 group rounded-2xl md:rounded-3xl p-6 md:p-8 border transition-all duration-500 overflow-hidden relative flex flex-col ${isDark ? "bg-[#111111] border-white/10 hover:border-white/30" : "bg-white border-black/10 hover:border-black/30"}`}>
              <div className={`absolute top-0 right-0 w-40 md:w-64 h-40 md:h-64 rounded-full blur-3xl -z-10 transition-transform group-hover:scale-150 duration-700 ${isDark ? "bg-white/5" : "bg-black/5"}`} />
              <div className="h-full flex flex-col justify-between min-h-[180px] md:min-h-[240px]">
                <div className={`w-12 h-12 md:w-14 md:h-14 border rounded-xl md:rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:rotate-6 ${isDark ? "bg-white/10 border-white/10 group-hover:bg-white" : "bg-black/5 border-black/10 group-hover:bg-stone-900"}`}>
                  <Store className={`w-5 h-5 md:w-6 md:h-6 transition-colors ${isDark ? "text-white group-hover:text-black" : "text-stone-900 group-hover:text-white"}`} />
                </div>
                <div className="mt-6 md:mt-8">
                  <h3 className={`text-2xl md:text-3xl font-black tracking-tight mb-2 transition-colors ${isDark ? "text-white" : "text-stone-900"}`}>{tHome("features.multiShop.title")}</h3>
                  <p className={`text-sm md:text-base font-medium leading-relaxed max-w-lg transition-colors ${isDark ? "text-white/60" : "text-stone-600"}`}>{tHome("features.multiShop.desc")}</p>
                </div>
              </div>
            </div>

            <div className={`md:col-span-4 group rounded-2xl md:rounded-3xl p-6 md:p-8 text-white border relative overflow-hidden transition-colors duration-500 flex flex-col ${isDark ? "bg-[#1A1A1A] border-white/10" : "bg-stone-900 border-stone-800"}`}>
              <div className={`absolute -top-16 md:-top-20 -right-16 md:-right-20 w-40 md:w-64 h-40 md:h-64 rounded-full blur-3xl ${isDark ? "bg-white/5" : "bg-white/10"}`} />
              <div className="relative z-10 h-full flex flex-col justify-between min-h-[180px] md:min-h-[240px]">
                <div className={`w-12 h-12 md:w-14 md:h-14 border rounded-xl md:rounded-2xl flex items-center justify-center ${isDark ? "bg-white/5 border-white/10" : "bg-white/10 border-white/20"}`}>
                  <ShieldCheck className="w-5 h-5 md:w-6 md:h-6 text-white" />
                </div>
                <div className="mt-6 md:mt-8">
                  <h3 className="text-2xl md:text-3xl font-black tracking-tight mb-2 text-white">{tHome("features.secureHandover.title")}</h3>
                  <p className={`text-sm font-medium leading-relaxed ${isDark ? "text-white/60" : "text-stone-300"}`}>{tHome("features.secureHandover.desc")}</p>
                </div>
              </div>
            </div>

            <div className={`md:col-span-4 rounded-2xl md:rounded-3xl p-6 md:p-8 hover:scale-[1.02] transition-all duration-500 border flex flex-col ${isDark ? "bg-white text-black border-transparent" : "bg-stone-900 text-white border-stone-800"}`}>
              <div className="h-full flex flex-col justify-between min-h-[200px] md:min-h-[220px]">
                <div>
                  <Layers className={`w-8 md:w-10 h-8 md:h-10 mb-4 ${isDark ? "text-black/80" : "text-white/80"}`} />
                  <h3 className="text-2xl md:text-3xl font-black tracking-tight mb-1">{tHome("features.analytics.title")}</h3>
                  <p className="text-sm font-bold tracking-wide opacity-70">{tHome("features.analytics.subtitle")}</p>
                </div>
                <div className="mt-5 pt-5 border-t border-black/10">
                  <p className="text-xs md:text-sm font-semibold leading-relaxed opacity-70">{tHome("features.analytics.desc")}</p>
                </div>
              </div>
            </div>

            <div className={`md:col-span-8 group relative rounded-2xl md:rounded-3xl p-6 md:p-8 border overflow-hidden transition-all duration-500 flex flex-col ${isDark ? "bg-[#111111] border-white/10 hover:border-white/20" : "bg-white border-black/10 hover:border-black/20"}`}>
              {/* Background ambient blob */}
              <div className={`absolute -bottom-24 -right-24 w-64 h-64 rounded-full blur-3xl -z-10 transition-transform duration-700 group-hover:scale-110 ${isDark ? "bg-blue-500/10" : "bg-blue-500/5"}`} />
              
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 h-full min-h-[200px] md:min-h-[220px]">
                <div className="space-y-2 md:space-y-3 max-w-xl z-10">
                  <h3 className={`text-2xl md:text-3xl font-black tracking-tight transition-colors ${isDark ? "text-white" : "text-stone-900"}`}>{tHome("features.bulkOrders.title")}</h3>
                  <p className={`text-sm md:text-base font-medium transition-colors ${isDark ? "text-white/60" : "text-stone-600"}`}>{tHome("features.bulkOrders.desc")}</p>
                  <div className="md:hidden mt-3">
                    <p className={`text-sm font-medium leading-relaxed ${isDark ? "text-white/60" : "text-stone-600"}`}>{tHome("features.bulkOrders.desc")}</p>
                  </div>
                </div>
                
                {/* Decorative Stacked Graphic */}
                <div className="hidden md:flex relative w-24 h-24 shrink-0 transition-transform duration-500 group-hover:-translate-y-2 group-hover:rotate-3">
                  <div className={`absolute top-0 right-0 w-12 h-12 border rounded-xl flex items-center justify-center rotate-6 ${isDark ? "bg-white/5 border-white/10" : "bg-black/5 border-black/10"}`}>
                    <FileText className={`w-6 h-6 ${isDark ? "text-white/40" : "text-stone-400"}`} />
                  </div>
                  <div className={`absolute bottom-0 left-0 w-16 h-16 border rounded-xl flex items-center justify-center -rotate-6 z-10 shadow-lg ${isDark ? "bg-[#18181b] border-white/20" : "bg-white border-black/10"}`}>
                    <Layers className={`w-7 h-7 ${isDark ? "text-white/80" : "text-stone-700"}`} />
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <section id="tech-stack" className={`py-20 md:py-24 px-5 md:px-6 border-t transition-colors duration-500 ${isDark ? "bg-[#0A0A0A] border-white/10" : "bg-[#faf9f6] border-black/10"}`}>
        <div className="max-w-5xl mx-auto text-center">
          <p className={`font-bold uppercase tracking-widest text-xs md:text-sm mb-10 md:mb-12 transition-colors ${isDark ? "text-white/40" : "text-stone-400"}`}>{tHome("techStack.title")}</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-10 gap-x-6 md:flex md:flex-wrap md:justify-center md:gap-x-16 md:gap-y-12 items-center transition-opacity duration-700">
            <div className="flex flex-col items-center justify-center text-center min-w-[110px]">
              <Code2 className={`w-7 h-7 md:w-8 md:h-8 ${isDark ? "text-white" : "text-stone-800"}`} />
              <span className={`font-bold text-sm md:text-base mt-2 ${isDark ? "text-white/80" : "text-stone-700"}`}>Next.js</span>
            </div>
            {/* <div className="flex flex-col items-center justify-center text-center min-w-[110px]">
              <Smartphone className={`w-7 h-7 md:w-8 md:h-8 ${isDark ? "text-white" : "text-stone-800"}`} />
              <span className={`font-bold text-sm md:text-base mt-2 ${isDark ? "text-white/80" : "text-stone-700"}`}>Flutter</span>
            </div> */}
            <div className="flex flex-col items-center justify-center text-center min-w-[110px]">
              <Database className={`w-7 h-7 md:w-8 md:h-8 ${isDark ? "text-white" : "text-stone-800"}`} />
              <span className={`font-bold text-sm md:text-base mt-2 ${isDark ? "text-white/80" : "text-stone-700"}`}>Supabase</span>
            </div>
            <div className="flex flex-col items-center gap-3 min-w-[110px]">
              <CreditCard className={`w-8 h-8 ${isDark ? "text-white" : "text-stone-800"}`} />
              <span className={`font-bold text-sm md:text-base  ${isDark ? "text-white/80" : "text-stone-700"}`}>Phonepe</span>
            </div>
            <div className="flex flex-col items-center justify-center text-center min-w-[110px]">
              <Zap className={`w-7 h-7 md:w-8 md:h-8 ${isDark ? "text-white" : "text-stone-800"}`} />
              <span className={`font-bold text-sm md:text-base mt-2 ${isDark ? "text-white/80" : "text-stone-700"}`}>TailwindCSS</span>
            </div>
            {/* <div className="flex flex-col items-center justify-center text-center min-w-[110px]">
              <Sparkles className={`w-7 h-7 md:w-8 md:h-8 ${isDark ? "text-white" : "text-stone-800"}`} />
              <span className={`font-bold text-sm md:text-base mt-2 ${isDark ? "text-white/80" : "text-stone-700"}`}>Vertex AI</span>
            </div> */}
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className={`py-16 px-6 border-t transition-colors duration-500 ${isDark ? "bg-[#050505] border-white/10 text-white/60" : "bg-[#faf9f6] border-black/10 text-stone-600"}`}>
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6 md:col-span-2">
            <div className="flex items-center gap-3">
              <img src={isDark ? "/pblackx.png" : "/pwhitex.png"} alt="PrintStack Logo" className="w-7 h-7 object-contain" />
              <span className={`font-black tracking-tight text-2xl ${isDark ? "text-white" : "text-stone-900"}`}>PrintStack</span>
            </div>
            <p className={`text-base font-medium leading-relaxed max-w-sm ${isDark ? "text-white/60" : "text-stone-600"}`}>
              {tHome("footer.developedBy")}{" "}
              <Link 
                href="https://tanmaymevada.vercel.app" 
                target="_blank"
                className={`font-black relative group inline-block ${isDark ? "text-white" : "text-stone-900"}`}
              >
                Turbo C++
                <span className={`absolute -bottom-1 left-0 w-0 h-[2px] transition-all duration-300 group-hover:w-full ${isDark ? "bg-white" : "bg-stone-900"}`}></span>
              </Link>
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className={`max-w-7xl mx-auto pt-8 border-t flex flex-col md:flex-row items-center justify-between gap-6 text-xs md:text-sm font-medium ${
            isDark ? "border-white/10" : "border-black/10"
          }`}
        >
          <p className="text-center md:text-left opacity-70">
            {tHome("footer.copyright")}
          </p>

          <Link
            href="https://github.com/tanmay-mevada/Print-Stack"
            target="_blank"
            className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 ${
              isDark
                ? "bg-white/5 hover:bg-white/10 text-white/70 hover:text-white"
                : "bg-black/5 hover:bg-black/10 text-stone-700 hover:text-stone-900"
            }`}
          >
            <Github className="w-4 h-4" />
            <span className="hidden sm:inline">{tHome("footer.viewSource")}</span>
            <span className="sm:hidden">{tHome("footer.githubRepo")}</span>
          </Link>
        </div>
      </footer>

      {showTop && (
        <button
          onClick={scrollToTop}
          className={`fixed bottom-6 left-1/2 -translate-x-1/2 md:left-auto md:translate-x-0 md:right-6 z-50 transition-all duration-300 hover:scale-110 p-0 md:p-3 bg-transparent md:rounded-full ${isDark ? "text-white md:bg-white md:text-black md:hover:bg-gray-200" : "text-stone-900 md:bg-stone-900 md:text-white md:hover:bg-stone-800"}`}
        >
          <ArrowUp className="w-7 h-7 md:w-5 md:h-5" />
        </button>
      )}
    </div>
  );
}