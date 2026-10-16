import React from 'react';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#0039a6] text-white pt-10 pb-8 mt-auto font-sans">
      <div className="max-w-7xl mx-auto px-6 md:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        
        {/* About Secretariat Column */}
        <div>
          <h3 className="text-base font-bold uppercase tracking-wide border-b-2 border-white/40 pb-1.5 inline-block mb-4">
            About the secretariat
          </h3>
          <ul className="space-y-3.5 text-xs font-semibold">
            <li>
              <button 
                onClick={() => onNavigate('/')} 
                className="hover:underline flex items-center gap-1.5 cursor-pointer text-left"
              >
                <span className="text-white/70">&lt;</span> About Europass
              </button>
            </li>
            <li>
              <button 
                onClick={() => onNavigate('/')} 
                className="hover:underline flex items-center gap-1.5 cursor-pointer text-left"
              >
                <span className="text-white/70">&lt;</span> Work in Europe
              </button>
            </li>
            <li>
              <button 
                onClick={() => onNavigate('/')} 
                className="hover:underline flex items-center gap-1.5 cursor-pointer text-left"
              >
                <span className="text-white/70">&lt;</span> Learn in Europe
              </button>
            </li>
            <li>
              <button 
                onClick={() => onNavigate('/')} 
                className="hover:underline flex items-center gap-1.5 cursor-pointer text-left"
              >
                <span className="text-white/70">&lt;</span> More
              </button>
            </li>
          </ul>
        </div>

        {/* Corporate Policies Column */}
        <div>
          <h3 className="text-base font-bold uppercase tracking-wide border-b-2 border-white/40 pb-1.5 inline-block mb-4">
            Corporate policies
          </h3>
          <ul className="space-y-3.5 text-xs font-semibold">
            <li>
              <button 
                onClick={() => {}} 
                className="hover:underline flex items-center gap-1.5 cursor-pointer text-left"
              >
                <span className="text-white/70">&lt;</span> Public procurement
              </button>
            </li>
            <li>
              <button 
                onClick={() => {}} 
                className="hover:underline flex items-center gap-1.5 cursor-pointer text-left"
              >
                <span className="text-white/70">&lt;</span> Careers
              </button>
            </li>
            <li>
              <button 
                onClick={() => {}} 
                className="hover:underline flex items-center gap-1.5 cursor-pointer text-left"
              >
                <span className="text-white/70">&lt;</span> Traineeships
              </button>
            </li>
          </ul>
        </div>

        {/* Contact Column */}
        <div>
          <h3 className="text-base font-bold uppercase tracking-wide border-b-2 border-white/40 pb-1.5 inline-block mb-4">
            Contact
          </h3>
          <ul className="space-y-3.5 text-xs font-semibold">
            <li>
              <button 
                onClick={() => {}} 
                className="hover:underline flex items-center gap-1.5 cursor-pointer text-left"
              >
                <span className="text-white/70">&lt;</span> Contact Us
              </button>
            </li>
            <li>
              <button 
                onClick={() => {}} 
                className="hover:underline flex items-center gap-1.5 cursor-pointer text-left"
              >
                <span className="text-white/70">&lt;</span> About Europass
              </button>
            </li>
            <li>
              <button 
                onClick={() => {}} 
                className="hover:underline flex items-center gap-1.5 cursor-pointer text-left"
              >
                <span className="text-white/70">&lt;</span> europass
              </button>
            </li>
          </ul>
        </div>

        {/* Email Subscription Column */}
        <div>
          <h3 className="text-base font-bold uppercase tracking-wide border-b-2 border-white/40 pb-1.5 inline-block mb-4">
            Email subscription
          </h3>
          <p className="text-xs font-medium leading-relaxed opacity-95">
            Sign up to receive our email and SMS alerts
          </p>
        </div>

      </div>

      {/* About this site paragraph */}
      <div className="max-w-7xl mx-auto px-6 md:px-8 mt-10 pt-6 border-t border-white/10">
        <h3 className="text-base font-bold uppercase tracking-wide border-b-2 border-white/40 pb-1.5 inline-block mb-4">
          About this site
        </h3>
        <p className="text-xs font-medium leading-relaxed max-w-5xl text-white/90">
          This website is the official website of the Council of the EU and the European Council. It is managed by the General Secretariat of the Council, the body of staff responsible for assisting the Council of the EU and the European Council.
        </p>
      </div>

      <div className="text-center mt-10 pt-4 border-t border-white/5 text-[10px] text-white/60">
        <p>© 2026 European Union. All rights reserved. Europass is an initiative of the European Commission.</p>
      </div>
    </footer>
  );
}
