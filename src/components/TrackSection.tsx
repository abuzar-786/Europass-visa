import React, { useState } from 'react';
import { Loader2 } from 'lucide-react';

interface TrackSectionProps {
  onSearchSuccess: (appNumber: string) => void;
  selectedCountry?: string;
}

export default function TrackSection({ onSearchSuccess, selectedCountry }: TrackSectionProps) {
  const [appNumber, setAppNumber] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!appNumber.trim()) {
      setError("Please enter a valid application number.");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`https://sheetdb.io/api/v1/sekpggcwz2uhn/search?evisa_number=${encodeURIComponent(appNumber.trim())}`);
      if (!response.ok) {
        throw new Error("Unable to contact Schengen registry.");
      }
      
      const data = await response.json();
      if (Array.isArray(data) && data.length > 0) {
        onSearchSuccess(appNumber.trim());
      } else {
        throw new Error("Invalid Application Number");
      }
    } catch (err: any) {
      setError(err.message || "An unexpected lookup error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-[#0039a6] rounded-t-3xl overflow-hidden shadow-xl border border-[#003399]/40 max-w-sm mx-auto">
      {/* Header Banner - Solid Deep Blue, left-aligned, all uppercase tracking */}
      <div className="bg-[#003399] px-6 py-5 text-white">
        <h3 className="text-lg font-black uppercase tracking-wider">
          TRACK APPLICATION
        </h3>
      </div>

      {/* Body Container - Light Grey Background as per Screenshot 3 */}
      <div className="bg-[#f0f4fa] p-6 space-y-6">
        <form onSubmit={handleSearch} className="space-y-4">
          <div className="flex flex-col gap-2">
            {/* Label in black normal casing */}
            <label className="text-base font-extrabold text-black">
              Application Number
            </label>
            
            {/* Input field full-width */}
            <input
              type="text"
              value={appNumber}
              onChange={(e) => {
                setAppNumber(e.target.value);
                if (error) setError(null);
              }}
              placeholder="Enter Application Number:123456899"
              className="w-full px-4 py-3 bg-white border border-gray-300 rounded-[1px] text-sm font-semibold text-gray-800 placeholder-gray-400 font-mono tracking-wider focus:border-[#003399] focus:ring-1 focus:ring-[#003399]"
            />
          </div>

          {/* Search Button right-aligned as per Screenshot 3 */}
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isLoading}
              className="bg-[#003399] hover:bg-[#002266] disabled:bg-blue-800/60 text-white font-extrabold text-xs px-8 py-3 rounded-[1px] transition-all shadow flex items-center justify-center gap-1.5 cursor-pointer"
            >
              {isLoading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              <span>Search</span>
            </button>
          </div>
        </form>

        {/* Error notification */}
        {error && (
          <div className="p-3 bg-red-50 text-red-700 rounded-lg border border-red-200 text-xs font-semibold animate-fade-in">
            {error}
          </div>
        )}

        {/* Huge bold country name display representing the current context as per Screenshot 3 */}
        <div className="pt-2">
          <div className="text-4xl font-black text-black tracking-tight leading-none uppercase">
            {selectedCountry || "LUXEMBOURG"}
          </div>
        </div>
      </div>
    </div>
  );
}
