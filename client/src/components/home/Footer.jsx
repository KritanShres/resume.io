export default function Footer() {
  const navLinks = ["Home", "About", "Features", "Templates", "Pricing", "Help"];

  return (
    <footer className="flex flex-col bg-slate-50 border-t border-slate-200 items-center py-12 px-8 gap-8 text-sm">
      <a href="/" className="mx-auto">
        <svg width="160" height="36" viewBox="0 0 170 36" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="2" y="2" width="20" height="28" rx="3" stroke="#FF6900" strokeWidth="2"/>
          <path d="M6 10h12M6 16h12M6 22h8" stroke="#FF6900" strokeWidth="2" strokeLinecap="round"/>
          <text x="28" y="24" fontFamily="Arial, sans-serif" fontSize="20" fontWeight="600">
            <tspan fill="#343C6A">resume</tspan><tspan fill="#FF6900">.io</tspan>
          </text>
        </svg>
      </a>

      <div className="flex items-center gap-3">
        <a href="#" className="w-9 h-9 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-400 hover:border-orange-400 hover:text-orange-500 transition-all">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
        <a href="#" className="w-9 h-9 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-400 hover:border-orange-400 hover:text-orange-500 transition-all">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M17 2H7a5 5 0 0 0-5 5v10a5 5 0 0 0 5 5h10a5 5 0 0 0 5-5V7a5 5 0 0 0-5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M16 11.37a4 4 0 1 1-7.914 1.173A4 4 0 0 1 16 11.37m1.5-4.87h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
        <a href="#" className="w-9 h-9 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-400 hover:border-orange-400 hover:text-orange-500 transition-all">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>

      <div className="w-full max-w-sm h-px bg-slate-200" />

      <p className="text-xs text-slate-400 text-center">
        Copyright © 2026{" "}
        <span className="text-orange-500 font-medium">resume.io</span>
        . All rights reserved.
      </p>

    </footer>
  );
}