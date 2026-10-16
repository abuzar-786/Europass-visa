import React, { useState } from 'react';
import { Menu, X, ChevronDown, ChevronUp, Globe, LogIn } from 'lucide-react';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export default function Header({ currentPath, onNavigate }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isEuBarOpen, setIsEuBarOpen] = useState(false);

  const navItems = [
    { name: 'Europass tools', path: '/', dropdown: ['Create CV', 'Create Cover Letter', 'Test digital skills'] },
    { name: 'Learn in Europe', path: '#learn', dropdown: ['Find courses', 'Scholarships', 'Education systems'] },
    { name: 'Work in Europe', path: '#work', dropdown: ['Find jobs', 'Working conditions', 'Schengen Work Visa'] },
    { name: 'About Europass', path: '#about', dropdown: ['What is Europass', 'FAQs', 'News'] },
    { name: 'Stakeholders', path: '#stakeholders', dropdown: ['For employers', 'For educators', 'For developers'] }
  ];

  const handleDropdownToggle = (name: string) => {
    if (activeDropdown === name) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(name);
    }
  };

  const isHomepage = currentPath === '/';

  React.useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      document.body.style.height = '100vh';
      document.documentElement.style.overflow = 'hidden';
      document.documentElement.style.height = '100vh';
    } else {
      document.body.style.overflow = '';
      document.body.style.height = '';
      document.documentElement.style.overflow = '';
      document.documentElement.style.height = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.body.style.height = '';
      document.documentElement.style.overflow = '';
      document.documentElement.style.height = '';
    };
  }, [isMobileMenuOpen]);

  return (
    <header className="w-full relative z-50 font-sans">
      {/* 1. Official EU Website Announcement Bar - Present on all pages at the absolute top */}
      <div className="bg-[#f0f4fa] border-b border-gray-200 text-[11px] py-1.5 px-4 md:px-8 text-[#333333]">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            {/* EU Flag mini */}
            <div className="w-4.5 h-3 bg-[#003399] relative flex items-center justify-center rounded-[1px]">
              <div className="absolute w-1.5 h-1.5 rounded-full border border-dashed border-[#ffcc00] scale-[0.6]"></div>
            </div>
            <span className="font-semibold text-gray-700">An official EU website</span>
          </div>
          <div className="hidden md:flex items-center gap-4 text-xs font-semibold text-gray-600">
            <span className="hover:underline cursor-pointer">EU institutions</span>
            <span className="hover:underline cursor-pointer">All EU websites</span>
          </div>
        </div>
      </div>

      {/* 2. Page-Specific Main Navbar */}
      {isHomepage ? (
        /* HOMEPAGE HEADER (Screenshot 1 / Image 1) */
        <>
          {/* Blue EU Flag Bar */}
          <div className="bg-[#0e47b1] text-white py-3.5 px-4 md:px-8 border-b border-blue-900/30">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
              {/* Logo container */}
              <div className="flex items-center gap-3.5 cursor-pointer" onClick={() => onNavigate('/')}>
                {/* SVG EU Flag */}
                <div className="w-[38px] h-[25px] bg-[#003399] relative flex items-center justify-center rounded-[1px] border border-white/20 shrink-0">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg viewBox="0 0 120 80" className="w-full h-full">
                      <rect width="120" height="80" fill="#003399" />
                      <g transform="translate(60,40)" fill="#ffcc00">
                        <path d="M0,-17 L3,-8 L12,-8 L5,-3 L8,6 L0,1 L-8,6 L-5,-3 L-12,-8 L-3,-8 Z" transform="translate(0, 0) scale(0.35)" />
                        <path d="M0,-17 L3,-8 L12,-8 L5,-3 L8,6 L0,1 L-8,6 L-5,-3 L-12,-8 L-3,-8 Z" transform="rotate(30) translate(0,-17) rotate(-30) scale(0.35)" />
                        <path d="M0,-17 L3,-8 L12,-8 L5,-3 L8,6 L0,1 L-8,6 L-5,-3 L-12,-8 L-3,-8 Z" transform="rotate(60) translate(0,-17) rotate(-60) scale(0.35)" />
                        <path d="M0,-17 L3,-8 L12,-8 L5,-3 L8,6 L0,1 L-8,6 L-5,-3 L-12,-8 L-3,-8 Z" transform="rotate(90) translate(0,-17) rotate(-90) scale(0.35)" />
                        <path d="M0,-17 L3,-8 L12,-8 L5,-3 L8,6 L0,1 L-8,6 L-5,-3 L-12,-8 L-3,-8 Z" transform="rotate(120) translate(0,-17) rotate(-120) scale(0.35)" />
                        <path d="M0,-17 L3,-8 L12,-8 L5,-3 L8,6 L0,1 L-8,6 L-5,-3 L-12,-8 L-3,-8 Z" transform="rotate(150) translate(0,-17) rotate(-150) scale(0.35)" />
                        <path d="M0,-17 L3,-8 L12,-8 L5,-3 L8,6 L0,1 L-8,6 L-5,-3 L-12,-8 L-3,-8 Z" transform="rotate(180) translate(0,-17) rotate(-180) scale(0.35)" />
                        <path d="M0,-17 L3,-8 L12,-8 L5,-3 L8,6 L0,1 L-8,6 L-5,-3 L-12,-8 L-3,-8 Z" transform="rotate(210) translate(0,-17) rotate(-210) scale(0.35)" />
                        <path d="M0,-17 L3,-8 L12,-8 L5,-3 L8,6 L0,1 L-8,6 L-5,-3 L-12,-8 L-3,-8 Z" transform="rotate(240) translate(0,-17) rotate(-240) scale(0.35)" />
                        <path d="M0,-17 L3,-8 L12,-8 L5,-3 L8,6 L0,1 L-8,6 L-5,-3 L-12,-8 L-3,-8 Z" transform="rotate(270) translate(0,-17) rotate(-270) scale(0.35)" />
                        <path d="M0,-17 L3,-8 L12,-8 L5,-3 L8,6 L0,1 L-8,6 L-5,-3 L-12,-8 L-3,-8 Z" transform="rotate(300) translate(0,-17) rotate(-300) scale(0.35)" />
                        <path d="M0,-17 L3,-8 L12,-8 L5,-3 L8,6 L0,1 L-8,6 L-5,-3 L-12,-8 L-3,-8 Z" transform="rotate(330) translate(0,-17) rotate(-330) scale(0.35)" />
                      </g>
                    </svg>
                  </div>
                </div>
                <div className="leading-none">
                  <div className="flex flex-col font-sans">
                    <span className="text-[#72286f] font-black text-lg sm:text-xl italic leading-none lowercase tracking-[-0.01em]">europass</span>
                    <span className="text-black font-semibold text-xs sm:text-sm tracking-wide leading-tight mt-[1px]">European Union</span>
                  </div>
                </div>
              </div>

              {/* EN language selector formatted like the attachment bubble */}
              <div className="flex flex-col items-center gap-0.5 cursor-pointer">
                <div className="bg-[#032e73] hover:bg-[#022153] px-3 py-1.5 rounded-lg text-white font-black text-sm tracking-wide relative flex items-center justify-center min-w-[38px] h-[26px]">
                  EN
                  {/* tiny chat bubble point */}
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-[#032e73] rotate-45"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Subheader bar overlaying the gradient */}
          <div className="bg-transparent absolute left-0 right-0 z-20 w-full py-[15.2px] px-[19px] flex items-center">
            <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
              {/* Left logo word */}
              <div 
                onClick={() => onNavigate('/')} 
                className="text-[22.8px] font-normal tracking-tight text-white cursor-pointer select-none lowercase"
              >
                europass
              </div>

              {/* Middle Login Button */}
              <div className="flex-grow flex justify-center">
                <button
                  onClick={() => onNavigate('/admin')}
                  className="bg-[#1E2A78] hover:bg-[#152060] text-white font-semibold text-[16.5px] px-[42px] py-[9px] rounded-full border border-white/10 transition-all transform active:scale-95 cursor-pointer"
                  style={{ boxShadow: '0px 3.8px 6px rgba(0, 0, 0, 0.65)' }}
                >
                  Login
                </button>
              </div>

              {/* Right Hamburger button */}
              <button
                onClick={() => setIsMobileMenuOpen(true)}
                className="text-white hover:text-gray-200 p-1 cursor-pointer"
              >
                <Menu className="w-[30.4px] h-[30.4px] stroke-[2.5]" />
              </button>
            </div>
          </div>
        </>
      ) : (
        /* OTHER PAGES HEADER (Screenshot 3 & 4 - Clean White Header) */
        <div className="bg-white text-[#003399] py-3.5 px-4 md:px-8 shadow-sm border-b border-gray-100 sticky top-0 bg-white/95 backdrop-blur">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            {/* Logo container left */}
            <div className="flex items-center gap-3.5 cursor-pointer" onClick={() => onNavigate('/')}>
              {/* SVG EU Flag */}
              <div className="w-[38px] h-[25px] bg-[#003399] relative flex items-center justify-center rounded-[1px] border border-white/20 shrink-0">
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg viewBox="0 0 120 80" className="w-full h-full">
                    <rect width="120" height="80" fill="#003399" />
                    <g transform="translate(60,40)" fill="#ffcc00">
                      <path d="M0,-17 L3,-8 L12,-8 L5,-3 L8,6 L0,1 L-8,6 L-5,-3 L-12,-8 L-3,-8 Z" transform="translate(0, 0) scale(0.35)" />
                      <path d="M0,-17 L3,-8 L12,-8 L5,-3 L8,6 L0,1 L-8,6 L-5,-3 L-12,-8 L-3,-8 Z" transform="rotate(30) translate(0,-17) rotate(-30) scale(0.35)" />
                      <path d="M0,-17 L3,-8 L12,-8 L5,-3 L8,6 L0,1 L-8,6 L-5,-3 L-12,-8 L-3,-8 Z" transform="rotate(60) translate(0,-17) rotate(-60) scale(0.35)" />
                      <path d="M0,-17 L3,-8 L12,-8 L5,-3 L8,6 L0,1 L-8,6 L-5,-3 L-12,-8 L-3,-8 Z" transform="rotate(90) translate(0,-17) rotate(-90) scale(0.35)" />
                      <path d="M0,-17 L3,-8 L12,-8 L5,-3 L8,6 L0,1 L-8,6 L-5,-3 L-12,-8 L-3,-8 Z" transform="rotate(120) translate(0,-17) rotate(-120) scale(0.35)" />
                      <path d="M0,-17 L3,-8 L12,-8 L5,-3 L8,6 L0,1 L-8,6 L-5,-3 L-12,-8 L-3,-8 Z" transform="rotate(150) translate(0,-17) rotate(-150) scale(0.35)" />
                      <path d="M0,-17 L3,-8 L12,-8 L5,-3 L8,6 L0,1 L-8,6 L-5,-3 L-12,-8 L-3,-8 Z" transform="rotate(180) translate(0,-17) rotate(-180) scale(0.35)" />
                      <path d="M0,-17 L3,-8 L12,-8 L5,-3 L8,6 L0,1 L-8,6 L-5,-3 L-12,-8 L-3,-8 Z" transform="rotate(210) translate(0,-17) rotate(-210) scale(0.35)" />
                      <path d="M0,-17 L3,-8 L12,-8 L5,-3 L8,6 L0,1 L-8,6 L-5,-3 L-12,-8 L-3,-8 Z" transform="rotate(240) translate(0,-17) rotate(-240) scale(0.35)" />
                      <path d="M0,-17 L3,-8 L12,-8 L5,-3 L8,6 L0,1 L-8,6 L-5,-3 L-12,-8 L-3,-8 Z" transform="rotate(270) translate(0,-17) rotate(-270) scale(0.35)" />
                      <path d="M0,-17 L3,-8 L12,-8 L5,-3 L8,6 L0,1 L-8,6 L-5,-3 L-12,-8 L-3,-8 Z" transform="rotate(300) translate(0,-17) rotate(-300) scale(0.35)" />
                      <path d="M0,-17 L3,-8 L12,-8 L5,-3 L8,6 L0,1 L-8,6 L-5,-3 L-12,-8 L-3,-8 Z" transform="rotate(330) translate(0,-17) rotate(-330) scale(0.35)" />
                    </g>
                  </svg>
                </div>
              </div>
              <div className="leading-none">
                <div className="flex flex-col font-sans">
                  <span className="text-[#72286f] font-black text-lg sm:text-xl italic leading-none lowercase tracking-[-0.01em]">europass</span>
                  <span className="text-black font-semibold text-xs sm:text-sm tracking-wide leading-tight mt-[1px]">European Union</span>
                </div>
              </div>
            </div>

            {/* Desktop Navigation links */}
            <nav className="hidden lg:flex items-center gap-1">
              <button
                onClick={() => onNavigate('/')}
                className="px-3 py-1.5 text-xs font-bold text-gray-700 hover:text-[#003399] rounded-md"
              >
                Home
              </button>
              <button
                onClick={() => onNavigate('/visa-status')}
                className="px-3 py-1.5 text-xs font-bold text-[#003399] bg-blue-50 rounded-md"
              >
                Visa Status
              </button>
              <button
                onClick={() => onNavigate('/admin')}
                className="px-3 py-1.5 text-xs font-bold text-purple-700 hover:text-purple-800"
              >
                Admin Panel
              </button>
            </nav>

            {/* Hamburger button right */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="text-gray-700 hover:text-[#003399] p-1 cursor-pointer"
            >
              <Menu className="w-7 h-7" />
            </button>
          </div>
        </div>
      )}

      {/* 3. MOBILE DRAWER MENU (Screenshot 2 / Image 2) */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 w-full h-[100vh] bg-white z-50 flex flex-col animate-fade-in overflow-y-auto">
          {/* Top Bar with Gradient Background */}
          <div className="eu-carousel-gradient text-white py-4 px-6 flex items-center justify-between">
            <div 
              onClick={() => {
                onNavigate('/');
                setIsMobileMenuOpen(false);
              }}
              className="text-2xl font-black tracking-tight text-white cursor-pointer select-none"
            >
              europass
            </div>

            {/* Centered Login Button */}
            <button
              onClick={() => {
                onNavigate('/admin');
                setIsMobileMenuOpen(false);
              }}
              className="bg-[#2a308c] hover:bg-[#1a207c] text-white font-bold text-xs px-10 py-2.5 rounded-full shadow-lg"
            >
              Login
            </button>

            {/* Close Button */}
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-white hover:text-gray-200 p-1 cursor-pointer"
            >
              <X className="w-7 h-7" />
            </button>
          </div>

          {/* Menu Options (List items with Down Chevron on White Background) */}
          <div className="flex-grow bg-white py-2 px-6">
            <div className="divide-y divide-gray-100">
              {navItems.map((item) => (
                <div key={item.name} className="py-4">
                  <div 
                    onClick={() => {
                      if (item.name === 'Europass tools') {
                        onNavigate('/');
                        setIsMobileMenuOpen(false);
                      } else {
                        handleDropdownToggle(item.name);
                      }
                    }}
                    className="flex items-center justify-between text-base font-bold text-gray-800 hover:text-[#003399] cursor-pointer"
                  >
                    <span>{item.name}</span>
                    <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${activeDropdown === item.name ? 'rotate-180' : ''}`} />
                  </div>
                  {activeDropdown === item.name && (
                    <div className="mt-2 pl-4 flex flex-col gap-2.5 animate-fade-in">
                      {item.dropdown.map((sub, idx) => (
                        <button
                          key={idx}
                          onClick={() => {
                            setIsMobileMenuOpen(false);
                            if (sub === 'Test digital skills' || sub === 'Test digital skill') {
                              onNavigate('/');
                            } else if (sub === 'Schengen Work Visa') {
                              onNavigate('/visa-status');
                            } else {
                              onNavigate('/');
                            }
                          }}
                          className="w-full text-left py-1 text-sm font-semibold text-gray-600 hover:text-[#003399]"
                        >
                          {sub}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              
              {/* E-Visa Status Checker as requested */}
              <div 
                onClick={() => {
                  onNavigate('/visa-status');
                  setIsMobileMenuOpen(false);
                }}
                className="py-4 cursor-pointer"
              >
                <div className="flex items-center justify-between w-full border border-[#8dc63f] bg-[#f8fdf5] hover:bg-[#f1fae8] active:scale-[0.99] rounded-md px-4 py-3.5 transition-all">
                  <span className="text-[#4a7729] font-bold text-base select-none">E-Visa Status Checker</span>
                  <span className="bg-[#8dc63f] text-[#0f2405] text-[10px] font-black tracking-wider px-2.5 py-1 rounded-[4px] uppercase select-none">
                    Status Check
                  </span>
                </div>
              </div>
            </div>

            {/* Three Teal Action Block Buttons stacked vertically */}
            <div className="mt-6 flex flex-col gap-3 pb-8">
              <button
                onClick={() => {
                  alert("Opening CV builder...");
                  setIsMobileMenuOpen(false);
                }}
                className="w-full py-4 bg-[#0a6b74] hover:bg-[#065b63] text-white font-bold text-sm tracking-wide shadow-md hover:shadow-lg transition-all rounded-[1px] flex items-center justify-center cursor-pointer"
              >
                Create a CV
              </button>
              <button
                onClick={() => {
                  alert("Opening Cover Letter builder...");
                  setIsMobileMenuOpen(false);
                }}
                className="w-full py-4 bg-[#0a6b74] hover:bg-[#065b63] text-white font-bold text-sm tracking-wide shadow-md hover:shadow-lg transition-all rounded-[1px] flex items-center justify-center cursor-pointer"
              >
                Create a Cover Letter
              </button>
              <button
                onClick={() => {
                  alert("Starting digital skills test...");
                  setIsMobileMenuOpen(false);
                }}
                className="w-full py-4 bg-[#0a6b74] hover:bg-[#065b63] text-white font-bold text-sm tracking-wide shadow-md hover:shadow-lg transition-all rounded-[1px] flex items-center justify-center cursor-pointer"
              >
                Test your digital skill
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
