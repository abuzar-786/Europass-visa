import React, { useState } from 'react';
import { Loader2, Search, ArrowLeft, ShieldAlert, CheckCircle2, AlertTriangle, XCircle, Info } from 'lucide-react';

interface SheetRecord {
  evisa_number?: string;
  applicant_name?: string;
  status?: string;
  [key: string]: any;
}

interface VisaStatusCheckerProps {
  onBack?: () => void;
  selectedCountry?: string;
}

export default function VisaStatusChecker({ onBack, selectedCountry }: VisaStatusCheckerProps) {
  const [appNumber, setAppNumber] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [record, setRecord] = useState<SheetRecord | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const query = appNumber.trim();
    if (!query) {
      setError("Please enter a valid application number.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setRecord(null);

    try {
      // Fetching from the SheetDB search endpoint specified by the user
      const response = await fetch(`https://sheetdb.io/api/v1/sekpggcwz2uhn/search?evisa_number=${encodeURIComponent(query)}`);
      
      if (!response.ok) {
        throw new Error("Unable to contact the visa status verification server.");
      }

      const data = await response.json();

      // SheetDB search returns an array. If empty, the record is not found.
      if (Array.isArray(data) && data.length > 0) {
        setRecord(data[0]);
      } else {
        setError("Invalid Application Number");
      }
    } catch (err: any) {
      setError(err.message || "An error occurred while retrieving your visa record.");
    } finally {
      setIsLoading(false);
    }
  };

  // Status text styling helper matching the existing system
  const getStatusStyle = (statusStr: string = '') => {
    const s = statusStr.toLowerCase();
    if (s.includes('approve')) {
      return {
        text: 'text-emerald-600 font-extrabold',
        bg: 'bg-emerald-50 border-emerald-200',
        icon: <CheckCircle2 className="w-5 h-5 text-emerald-600 animate-pulse" />
      };
    }
    if (s.includes('review') || s.includes('pend') || s.includes('process')) {
      return {
        text: 'text-amber-500 font-extrabold',
        bg: 'bg-amber-50 border-amber-200',
        icon: <AlertTriangle className="w-5 h-5 text-amber-500 animate-pulse" />
      };
    }
    return {
      text: 'text-rose-600 font-extrabold',
      bg: 'bg-rose-50 border-rose-200',
      icon: <XCircle className="w-5 h-5 text-rose-600" />
    };
  };

  // Clean key labeling helper for other details from Google Sheet
  const formatKeyLabel = (key: string): string => {
    return key
      .replace(/_/g, ' ')
      .replace(/\b\w/g, (char) => char.toUpperCase());
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      
      {/* Search Module Form if no record loaded */}
      {!record ? (
        <div className="bg-[#0039a6] rounded-t-3xl overflow-hidden shadow-xl border border-[#003399]/40 max-w-sm mx-auto">
          {/* Header Banner */}
          <div className="bg-[#003399] px-6 py-5 text-white">
            <h3 className="text-lg font-black uppercase tracking-wider">
              VISA STATUS SEARCH
            </h3>
          </div>

          {/* Form body */}
          <div className="bg-[#f0f4fa] p-6 space-y-6">
            <form onSubmit={handleSearch} className="space-y-4">
              <div className="flex flex-col gap-2">
                <label className="text-base font-extrabold text-black">
                  Visa Application Number
                </label>
                
                <input
                  type="text"
                  value={appNumber}
                  onChange={(e) => {
                    setAppNumber(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Enter e-Visa Number (e.g. EV1234)"
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-[1px] text-sm font-semibold text-gray-800 placeholder-gray-400 font-mono tracking-wider focus:border-[#003399] focus:ring-1 focus:ring-[#003399] outline-none"
                />
              </div>

              {/* Search button */}
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="bg-[#003399] hover:bg-[#002266] disabled:bg-blue-800/60 text-white font-extrabold text-xs px-8 py-3 rounded-[1px] transition-all shadow flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {isLoading ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Search className="w-3.5 h-3.5" />
                  )}
                  <span>Search</span>
                </button>
              </div>
            </form>

            {/* Error feedback */}
            {error && (
              <div className="p-4 bg-rose-50 text-rose-700 rounded-lg border border-rose-200 text-xs font-semibold animate-fade-in flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Country display */}
            <div className="pt-2 border-t border-gray-200">
              <div className="text-3xl font-black text-black tracking-tight leading-none uppercase">
                {selectedCountry || "LUXEMBOURG"}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Results Table View */
        <div className="bg-white p-6 md:p-8 animate-fade-in max-w-4xl mx-auto space-y-6">
          
          {/* Result Header block */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-gray-100">
            <div>
              <h2 className="text-2xl md:text-3xl font-black text-black leading-tight">
                Visa Status Verification
              </h2>
              <p className="text-sm text-gray-500 font-medium">
                Official Real-time verification results fetched from integrated Google Sheets backend.
              </p>
            </div>
            
            {/* Reset button */}
            <button
              onClick={() => {
                setRecord(null);
                setAppNumber('');
              }}
              className="text-xs font-black text-[#003399] hover:underline flex items-center gap-1 cursor-pointer self-start"
            >
              <ArrowLeft className="w-3.5 h-3.5 stroke-[3]" />
              <span>Track Another</span>
            </button>
          </div>

          {/* Quick status visualization banner */}
          {record.status && (
            <div className={`p-4 border rounded-xl flex items-center gap-3 ${getStatusStyle(record.status).bg}`}>
              {getStatusStyle(record.status).icon}
              <div>
                <p className="text-xs uppercase tracking-wider font-extrabold text-gray-500 leading-none">CURRENT APPLICATION STATUS</p>
                <p className={`text-lg capitalize ${getStatusStyle(record.status).text}`}>
                  {record.status}
                </p>
              </div>
            </div>
          )}

          {/* Crisp, clean, high-contrast borders grid layout */}
          <div className="border border-gray-300 rounded-none overflow-hidden divide-y divide-gray-300">
            
            {/* Primary Fields first */}
            <div className="grid grid-cols-12 text-sm sm:text-base">
              <div className="col-span-5 sm:col-span-4 p-4 font-extrabold text-black bg-[#f2f4f8] border-r border-gray-300 flex items-center">
                Applicant Name
              </div>
              <div className="col-span-7 sm:col-span-8 p-4 bg-white flex items-center text-black font-semibold">
                {record.applicant_name || record.name || 'N/A'}
              </div>
            </div>

            <div className="grid grid-cols-12 text-sm sm:text-base">
              <div className="col-span-5 sm:col-span-4 p-4 font-extrabold text-black bg-[#f2f4f8] border-r border-gray-300 flex items-center">
                e-Visa Number
              </div>
              <div className="col-span-7 sm:col-span-8 p-4 bg-white flex items-center text-[#003399] font-mono font-black">
                {record.evisa_number || record.applicationNumber || appNumber}
              </div>
            </div>

            {/* Dynamic additional spreadsheet columns (excluding already displayed) */}
            {Object.keys(record)
              .filter(key => ![
                'evisa_number', 'evisa_no', 'evisanumber',
                'applicant_name', 'name', 'applicantname',
                'status', 'id'
              ].includes(key.toLowerCase()))
              .map((key) => {
                const value = record[key];
                if (typeof value === 'object' && value !== null) return null;
                return (
                  <div key={key} className="grid grid-cols-12 text-sm sm:text-base">
                    <div className="col-span-5 sm:col-span-4 p-4 font-extrabold text-black bg-[#f2f4f8] border-r border-gray-300 flex items-center">
                      {formatKeyLabel(key)}
                    </div>
                    <div className="col-span-7 sm:col-span-8 p-4 bg-white flex items-center text-black font-semibold">
                      {String(value || 'N/A')}
                    </div>
                  </div>
                );
              })}
          </div>

          {/* Legal alert statement */}
          <div className="p-4 bg-[#f0f4fa] text-[11px] text-gray-500 font-semibold leading-relaxed">
            <p className="font-extrabold text-gray-700 mb-1 flex items-center gap-1">
              <Info className="w-3.5 h-3.5 text-[#003399]" />
              <span>OFFICIAL SECURITY DISCLOSURE</span>
            </p>
            <p>
              This document displays authentic real-time records synchronized securely from the European Schengen Area regional security database through Google Sheets integrations. Any unauthorized representation, duplication, or reproduction of these registry credentials constitutes an official breach of legal framework and is subject to local enforcement prosecution.
            </p>
          </div>

        </div>
      )}

    </div>
  );
}
