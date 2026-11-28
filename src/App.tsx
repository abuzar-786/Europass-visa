import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import JobSearch from './components/JobSearch';
import Carousel from './components/Carousel';
import CountryList from './components/CountryList';
import TrackSection from './components/TrackSection';
import AdminPanel from './components/AdminPanel';
import VisaDetails from './components/VisaDetails';
import VisaStatusChecker from './components/VisaStatusChecker';
import { VisaApplication } from './types';
import { ArrowRight, FileText, Award, ShieldAlert, Loader2 } from 'lucide-react';

export default function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);
  const [currentSearch, setCurrentSearch] = useState(window.location.search);
  const [selectedCountry, setSelectedCountry] = useState('Luxembourg');

  // Lookup details state for /visa-status?app=XXXXX
  const [lookupAppNumber, setLookupAppNumber] = useState<string | null>(null);
  const [lookupApplication, setLookupApplication] = useState<VisaApplication | null>(null);
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);

  // Sync state with URL routing
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
      setCurrentSearch(window.location.search);
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  // Parse query params to fetch application details if in url
  useEffect(() => {
    const queryParams = new URLSearchParams(currentSearch);
    const appId = queryParams.get('app');

    if (currentPath.startsWith('/visa-status') && appId) {
      setLookupAppNumber(appId);
      fetchVisaDetails(appId);
    } else {
      setLookupAppNumber(null);
      setLookupApplication(null);
    }
  }, [currentPath, currentSearch]);

  const fetchVisaDetails = async (appNumber: string) => {
    setLookupLoading(true);
    setLookupError(null);
    try {
      const response = await fetch(`https://sheetdb.io/api/v1/sekpggcwz2uhn/search?evisa_number=${encodeURIComponent(appNumber.trim())}`);
      if (!response.ok) {
        throw new Error("Unable to contact Schengen verification system.");
      }
      const data = await response.json();
      if (Array.isArray(data) && data.length > 0) {
        const record = data[0];
        const getPhoneFromRecord = (rec: Record<string, any>): string => {
          const aliases = ['phone', 'phone_number', 'phonenumber', 'mobile', 'mobilenumber', 'contact', 'contactnumber'];
          for (const [key, val] of Object.entries(rec)) {
            const normKey = key.trim().toLowerCase().replace(/[\s_-]+/g, '');
            if (aliases.includes(normKey) && val !== undefined && val !== null && String(val).trim() !== '') {
              return String(val).trim();
            }
          }
          return '';
        };
        const mappedApp: VisaApplication = {
          name: record.applicant_name || record.name || 'N/A',
          applicationNumber: record.evisa_number || record.applicationNumber || appNumber,
          email: record.email || 'N/A',
          phone: getPhoneFromRecord(record) || 'N/A',
          issuingAuthority: record.issuing_authority || record.issuingAuthority || 'European Commission',
          purposeOfVisit: record.purpose_of_visit || record.purposeOfVisit || 'Employment',
          dateOfBirth: record.date_of_birth || record.dateOfBirth || 'N/A',
          passportNumber: record.passport_number || record.passportNumber || 'N/A',
          passportIssueDate: record.passport_issue_date || record.passportIssueDate || 'N/A',
          passportExpiryDate: record.passport_expiry_date || record.passportExpiryDate || 'N/A',
          salary: typeof record.salary === 'string' ? record.salary.trim() : (record.salary ?? record.Salary ?? ''),
          status: record.status || 'Pending'
        };
        setLookupApplication(mappedApp);
      } else {
        throw new Error("Invalid Application Number");
      }
    } catch (err: any) {
      setLookupError(err.message || "Registry lookup failure.");
    } finally {
      setLookupLoading(false);
    }
  };

  const handleNavigate = (pathWithSearch: string) => {
    window.history.pushState(null, '', pathWithSearch);
    
    // Split pathname and search
    const [path, search] = pathWithSearch.split('?');
    setCurrentPath(path);
    setCurrentSearch(search ? `?${search}` : '');
    
    // Scroll smoothly to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTrackSearchSuccess = (appNumber: string) => {
    handleNavigate(`/visa-status?app=${appNumber}`);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      
      {/* Shared Header Navigation */}
      <Header currentPath={currentPath} onNavigate={handleNavigate} />

      {/* Main Page Layout Wrapper */}
      <main className="flex-grow">
        
        {/* HOMEPAGE VIEW */}
        {currentPath === '/' && (
          <div className="space-y-12 pb-16">
            
            {/* Europass Hero Section with Sharp Slashed/Skewed Gradient Block */}
            <section className="relative bg-gradient-to-r from-[#232686] via-[#7b248b] to-[#be2b85] min-h-[100vh] w-full pt-16 pb-16 overflow-hidden flex flex-col items-center justify-start">
              
              {/* Slanted background container - crooked content card narrow enough to leave visible strip on right */}
              <div 
                className="absolute inset-y-0 left-0 right-0 bg-white pointer-events-none"
                style={{ clipPath: 'polygon(0% 24%, 94% 12%, 100% 85%, 100% 100%, 0% 100%)', width: '100%' }}
              ></div>

              {/* Hero content container */}
              <div className="relative z-10 w-full px-6 pr-6 sm:pr-12 md:pr-16 flex flex-col items-end text-right pt-28 md:pt-36 pb-8">
                
                {/* italicized, lowercase europass in deep indigo color matching the screenshot */}
                <h1 className="text-[42px] sm:text-[50px] md:text-[56px] font-bold italic text-[#2B3990] tracking-[-0.03em] leading-none select-none mt-[40px] md:mt-[60px] lowercase w-full text-right">
                  europass
                </h1>
                
                {/* "Take the next step" title in navy blue bold text */}
                <h2 className="text-[24px] sm:text-[30px] md:text-[34px] font-bold italic text-[#1E2A78] tracking-tight leading-none mt-2 md:mt-3 w-full text-right">
                  Take the next step
                </h2>
                
                {/* Grey / dark subtext wrapping nicely like the screenshot */}
                <p className="text-[17px] sm:text-[20px] text-[#424242] font-normal leading-relaxed max-w-[340px] mt-4 md:mt-6 text-right ml-auto pr-1">
                  Your free, personal tool for learning and working in Europe
                </p>
                
                {/* Completely flat Golden rounded button with absolutely no drop shadow */}
                <div className="pt-6 md:pt-8 w-full flex justify-center mt-8 md:mt-10 pr-2 sm:pr-8">
                  <button
                    onClick={() => handleNavigate('/visa-status')}
                    className="bg-[#FCD116] hover:bg-[#E2BB0C] text-[#1A237E] font-bold text-[14px] sm:text-[18px] px-5 sm:px-8 py-3 sm:py-4 rounded-full transition-all cursor-pointer whitespace-nowrap shadow-none hover:shadow-none active:scale-95 border-none outline-none"
                  >
                    Create your free Europass profile
                  </button>
                </div>
              </div>
            </section>

            {/* INTERACTIVE SEARCH COMPONENT */}
            <section className="max-w-7xl mx-auto px-4 md:px-8 relative z-20">
              <JobSearch />
            </section>

            {/* QUICK ACTIONS SECTION (Bento Style Cards as seen in Image 2) */}
            <section className="max-w-md mx-auto px-4 md:px-8">
              <div className="grid grid-cols-1 gap-6">
                
                {/* CV Card */}
                <div className="bg-gradient-to-br from-[#0c59cf] to-[#003399] text-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-all flex flex-col justify-between min-h-[160px]">
                  <div>
                    <h3 className="font-extrabold text-lg mb-1.5 flex items-center gap-2">
                      <FileText className="w-5.5 h-5.5 text-[#ffcc00]" />
                      <span>Create a CV</span>
                    </h3>
                    <p className="text-xs text-blue-100/90 leading-relaxed">
                      Build your standard European curriculum vitae in minutes. Download PDF copies to apply for Schengen postings.
                    </p>
                  </div>
                  <button 
                    onClick={() => alert("Launching official Europass PDF CV Editor...")}
                    className="mt-4 text-xs font-bold text-[#ffcc00] hover:underline flex items-center gap-1 self-start cursor-pointer"
                  >
                    <span>Build your CV</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Cover Letter Card */}
                <div className="bg-gradient-to-br from-[#003399] to-[#5104a3] text-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-all flex flex-col justify-between min-h-[160px]">
                  <div>
                    <h3 className="font-extrabold text-lg mb-1.5 flex items-center gap-2">
                      <FileText className="w-5.5 h-5.5 text-[#ffcc00]" />
                      <span>Create a Cover Letter</span>
                    </h3>
                    <p className="text-xs text-indigo-100/90 leading-relaxed">
                      Write professional introductory statements matching European recruitment standards and company policies.
                    </p>
                  </div>
                  <button 
                    onClick={() => alert("Launching official Cover Letter drafting tool...")}
                    className="mt-4 text-xs font-bold text-[#ffcc00] hover:underline flex items-center gap-1 self-start cursor-pointer"
                  >
                    <span>Draft cover letter</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Digital Skill Card */}
                <div className="bg-gradient-to-br from-[#5104a3] to-purple-800 text-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-all flex flex-col justify-between min-h-[160px]">
                  <div>
                    <h3 className="font-extrabold text-lg mb-1.5 flex items-center gap-2">
                      <Award className="w-5.5 h-5.5 text-[#ffcc00]" />
                      <span>Test your digital skill</span>
                    </h3>
                    <p className="text-xs text-purple-100/90 leading-relaxed">
                      Complete our free interactive digital diagnostic to gauge your average technological competency score.
                    </p>
                  </div>
                  <button 
                    onClick={() => alert("Opening Digital Skills Diagnostic framework...")}
                    className="mt-4 text-xs font-bold text-[#ffcc00] hover:underline flex items-center gap-1 self-start cursor-pointer"
                  >
                    <span>Start assessment</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            </section>

            {/* INTERACTIVE CAROUSEL */}
            <section className="max-w-md mx-auto px-4 md:px-8">
              <Carousel />
            </section>

          </div>
        )}

        {/* VISA STATUS PAGE VIEW */}
        {currentPath.startsWith('/visa-status') && (
          <div className="space-y-12 pb-16">
            
            {/* Europass Hero Section with Sharp Slashed/Skewed Gradient Block as per Screenshot 3 */}
            <section className="eu-hero-slant text-white py-12 md:py-20 relative overflow-hidden min-h-[380px] flex items-center">
              <div className="max-w-7xl mx-auto px-6 md:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
                
                {/* Empty column representing the purple gradient portion */}
                <div className="lg:col-span-5 hidden lg:block"></div>
                
                {/* Content container on white portion of slant */}
                <div className="lg:col-span-7 space-y-4 text-left">
                  
                  {/* Header page name label */}
                  <h1 className="text-3xl md:text-4.5xl font-black tracking-tight text-[#992595] capitalize leading-none select-none">
                    {lookupAppNumber ? 'visa lookup' : 'Application Status'}
                  </h1>
                  
                  {/* Take next step subtitle */}
                  <p className="text-xl md:text-2xl font-black text-[#003399]">
                    Take the next step
                  </p>
                </div>

              </div>
            </section>

            {/* Sub content (Details view OR Entry Form View) */}
            <section className="max-w-7xl mx-auto px-6 md:px-8 relative z-20">
              {lookupAppNumber ? (
                /* Application details lookup mode */
                lookupLoading ? (
                  <div className="bg-white rounded-2xl shadow-xl p-16 text-center border border-gray-100 max-w-2xl mx-auto">
                    <Loader2 className="w-10 h-10 animate-spin text-[#003399] mx-auto mb-3" />
                    <p className="text-sm text-gray-500 font-semibold">Contacting Schengen Security Registry...</p>
                  </div>
                ) : lookupError ? (
                  <div className="bg-white rounded-2xl shadow-xl p-10 max-w-xl mx-auto border border-red-100 text-center space-y-4">
                    <ShieldAlert className="w-12 h-12 text-red-600 mx-auto" />
                    <h3 className="text-lg font-bold text-gray-900">Search Verification Error</h3>
                    <p className="text-xs text-gray-600 leading-relaxed">{lookupError}</p>
                    <button
                      onClick={() => handleNavigate('/visa-status')}
                      className="bg-[#003399] hover:bg-[#002266] text-white text-xs font-bold px-6 py-2.5 rounded-lg transition-colors cursor-pointer"
                    >
                      Return to Tracking
                    </button>
                  </div>
                ) : lookupApplication ? (
                  <VisaDetails 
                    application={lookupApplication} 
                    onBack={() => handleNavigate('/visa-status')} 
                  />
                ) : null
              ) : (
                /* Primary Visa Tracking Form with Countries */
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start max-w-4xl mx-auto">
                  {/* Column 1: Country Select Bullet Points (Screenshot 3) */}
                  <div className="order-1">
                    <CountryList 
                      selectedCountry={selectedCountry} 
                      onSelectCountry={setSelectedCountry} 
                    />
                  </div>

                  {/* Column 2: Tracking Search Module */}
                  <div className="order-2">
                    <TrackSection 
                      onSearchSuccess={handleTrackSearchSuccess} 
                      selectedCountry={selectedCountry}
                    />
                  </div>
                </div>
              )}
            </section>

          </div>
        )}

        {/* ADMIN PANEL VIEW */}
        {currentPath.startsWith('/admin') && (
          <div className="max-w-7xl mx-auto px-4 md:px-8 py-10">
            <AdminPanel />
          </div>
        )}

      </main>

      {/* Shared Footer */}
      <Footer onNavigate={handleNavigate} />

    </div>
  );
}
