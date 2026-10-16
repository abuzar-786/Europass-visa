import React, { useState } from 'react';
import { ArrowRight, Info, CheckCircle } from 'lucide-react';

interface CountryListProps {
  selectedCountry: string;
  onSelectCountry: (country: string) => void;
}

export default function CountryList({ selectedCountry, onSelectCountry }: CountryListProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const initialCountries = [
    'Austria',
    'Belgium',
    'Bulgaria',
    'Croatia',
    'Cyprus',
    'Czech Republic',
    'Denmark',
    'Estonia',
    'Finland',
    'Serbia'
  ];

  const extraCountries = [
    'France',
    'Germany',
    'Greece',
    'Hungary',
    'Iceland',
    'Italy',
    'Latvia',
    'Lithuania',
    'Luxembourg',
    'Malta',
    'Netherlands',
    'Norway',
    'Poland',
    'Portugal',
    'Slovakia',
    'Slovenia',
    'Spain',
    'Sweden',
    'Switzerland',
    'Turkey',
    'Ukraine'
  ];

  const currentList = isExpanded 
    ? [...initialCountries, ...extraCountries].sort((a, b) => a.localeCompare(b)) 
    : initialCountries;

  return (
    <div className="space-y-6 max-w-sm mx-auto">
      {/* Mini introductory label */}
      <div className="space-y-1">
        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Schengen Member States</h3>
        <p className="text-[11px] font-semibold text-gray-500 leading-relaxed">
          Select your target country to view application details and processing desks.
        </p>
      </div>

      {/* Bullet points country list styled exactly as Screenshot 3 */}
      <div className="flex flex-col gap-3.5 pl-2">
        {currentList.map((country) => {
          const isSelected = selectedCountry === country;
          return (
            <button
              key={country}
              onClick={() => onSelectCountry(country)}
              className="flex items-center gap-4 text-left group cursor-pointer focus:outline-none"
            >
              {/* Thick solid dot bullet */}
              <span className={`w-3.5 h-3.5 rounded-full flex-shrink-0 transition-all ${
                isSelected 
                  ? 'bg-[#003399] scale-110 shadow-sm' 
                  : 'bg-black'
              }`}></span>
              
              <span className={`text-base font-extrabold tracking-tight transition-colors ${
                isSelected 
                  ? 'text-[#003399]' 
                  : 'text-black group-hover:text-[#003399]/70'
              }`}>
                {country}
              </span>
            </button>
          );
        })}
      </div>

      {/* "More Countries" Expand Button styled exactly as Screenshot 3 */}
      <div className="pt-2">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="bg-[#003399] hover:bg-[#002266] text-white text-xs font-black px-6 py-3.5 rounded-[1px] transition-all flex items-center justify-between gap-3 shadow-md active:scale-95 cursor-pointer max-w-[200px]"
        >
          <span>{isExpanded ? 'Show Fewer' : 'More Countries'}</span>
          <div className="bg-white rounded-full p-0.5 text-[#003399]">
            <ArrowRight className="w-3.5 h-3.5 stroke-[3]" />
          </div>
        </button>
      </div>

      {/* Mini info banner for selected country */}
      {selectedCountry && (
        <div className="mt-4 bg-blue-50/50 rounded-2xl p-4 border border-blue-100 flex items-start gap-3 text-xs text-blue-800 animate-fade-in max-w-sm">
          <Info className="w-4.5 h-4.5 text-[#003399] flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-extrabold text-[#003399] mb-0.5">{selectedCountry} Embassy Advisory</p>
            <p className="leading-relaxed font-semibold">
              Applications are prioritized for critical digital technology roles, full-time academic courses, and verified job offers. Average decision period is 14 days.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
