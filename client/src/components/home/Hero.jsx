import { useState } from "react";
import { Link } from "react-router-dom";
import { FileText, Sparkles, ArrowRight } from "lucide-react";
import { useSelector } from "react-redux";

const Hero = () => {
  const {user} = useSelector(state => state.auth)
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main
      className="flex items-center flex-col justify-center bg-cover text-sm text-gray-800 max-md:px-4 text-center min-h-screen"
      style={{
        backgroundImage:
          "url('https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/hero/dot-pattern-bg.svg')",
      }}
    >
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 flex items-center justify-between w-full md:px-16 lg:px-24 xl:px-32 py-4">
        <a href="/">
          <svg width="200" height="50" viewBox="0 0 170 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="2" y="2" width="26" height="36" rx="3" stroke="#FF6900" strokeWidth="2.5"/>
            <path d="M8 12h14M8 18h14M8 24h10" stroke="#FF6900" strokeWidth="2.5" strokeLinecap="round"/>
            <text x="36" y="27" fontFamily="Arial, sans-serif" fontSize="22" fontWeight="600">
              <tspan fill="#343C6A">resume</tspan><tspan fill="#FF6900">.io</tspan>
            </text>
          </svg>
        </a>
        {/* Mobile Menu Overlay */}
        <div
          className={`max-md:absolute max-md:bg-white/50 max-md:h-screen max-md:transition-[width] max-md:duration-300 max-md:top-0 max-md:left-0 max-md:flex-col max-md:justify-center max-md:text-lg max-md:backdrop-blur flex items-center gap-8 font-medium overflow-hidden ${
            menuOpen ? "max-md:w-full" : "max-md:w-0"
          }`}
        >
          <a href="#" className="hover:text-slate-500">Home</a>
          <a href="#" className="hover:text-slate-500">Features</a>
          <a href="#" className="hover:text-slate-500">Templates</a>
          <a href="#" className="hover:text-slate-500">Pricing</a>
          <button
            aria-label="close menu"
            className="size-6 md:hidden"
            onClick={() => setMenuOpen(false)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="max-md:hidden flex items-center gap-3">
          {!user ? (
            <>
              <Link to="/app?state=login" className="px-6 py-2.5 text-orange-500 border border-orange-400 font-medium hover:bg-orange-50 transition active:scale-95 rounded-full">
                Login
              </Link>
              <Link to="/app?state=register" className="px-6 py-2.5 text-white bg-orange-500 font-medium hover:bg-orange-600 transition active:scale-95 rounded-full">
                Get Started
              </Link>
            </>
          ) : (
            <Link to="/app" className="px-6 py-2.5 text-white bg-orange-500 font-medium hover:bg-orange-600 transition active:scale-95 rounded-full">
              Dashboard
            </Link>
          )}
        </div>

        <button aria-label="menu burger" className="size-6 md:hidden" onClick={() => setMenuOpen(true)}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 12h18M3 18h18M3 6h18" />
          </svg>
        </button>
      </nav>

      {/* Hero Body */}
      <div className="flex flex-col items-center justify-center w-full px-4">
        <div className="flex items-center gap-2 px-4 py-1.5 bg-orange-50 border border-orange-200 rounded-full text-orange-600 text-xs font-medium mb-6">
          <Sparkles className="size-3" />
          AI-Powered Resume Builder
        </div>

        <h1 className="text-4xl md:text-6xl font-semibold text-slate-800 max-w-3xl leading-tight">
          Build a Resume That
          <span className="text-orange-500"> Gets You Hired</span>
        </h1>

        <p className="text-base md:text-lg mt-6 text-slate-500 max-w-xl">
          Create a professional, ATS-friendly resume in minutes. Pick a template, fill in your details, and land your dream job.
        </p>

        <div className="flex items-center gap-4 mt-8 flex-wrap justify-center">
          <Link to="/app?state=register" className="flex items-center gap-2 px-7 py-3 text-white bg-orange-500 font-medium hover:bg-orange-600 transition active:scale-95 rounded-full text-sm">
            Create My Resume <ArrowRight className="size-4" />
          </Link>
          <Link to="/app?state=login" className="flex items-center gap-2 px-7 py-3 text-slate-600 border border-slate-300 font-medium hover:border-slate-400 hover:bg-white/60 transition active:scale-95 rounded-full text-sm">
            <FileText className="size-4" /> View Templates
          </Link>
        </div>
      </div>
    </main>
  );
};

export default Hero;