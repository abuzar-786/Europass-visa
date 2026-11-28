import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { VisaApplication } from '../types';

interface VisaDetailsProps {
  application: VisaApplication;
  onBack: () => void;
}

export default function VisaDetails({ application, onBack }: VisaDetailsProps) {
  // Determine color matching status as per Screenshot 4
  let statusColor = "text-[#10b981] font-black"; // Approved
  if (application.status === 'Pending') {
    statusColor = "text-[#f5c225] font-black";
  } else if (application.status === 'Rejected') {
    statusColor = "text-[#ef4444] font-black";
  } else if (application.status === 'Under Review') {
    statusColor = "text-blue-600 font-black";
  }

  const formatSalary = (salary: number | string | undefined): string => {
    if (typeof salary === 'number') {
      return salary > 0 ? `${salary} EUR` : 'N/A';
    }
    const trimmed = String(salary ?? '').trim();
    if (!trimmed || trimmed === '0') {
      return 'N/A';
    }
    if (/^\d+([.,]\d+)?$/.test(trimmed)) {
      return `${trimmed} EUR`;
    }
    return trimmed;
  };

  const tableFields = [
    { label: 'Name', value: application.name },
    { label: 'Application Number', value: application.applicationNumber },
    { label: 'Email', value: application.email || 'N/A' },
    { label: 'Phone', value: String(application.phone ?? '').trim() || 'N/A' },
    { label: 'Issuing Authority', value: application.issuingAuthority },
    { label: 'Purpose of Visit', value: application.purposeOfVisit },
    { label: 'Date of Birth', value: application.dateOfBirth },
    { label: 'Passport Number', value: application.passportNumber },
    { label: 'Passport Issue Date', value: application.passportIssueDate },
    { label: 'Passport Expiry Date', value: application.passportExpiryDate },
    { label: 'Salary', value: formatSalary(application.salary) },
    { label: 'Status', value: application.status, isStatus: true }
  ];

  return (
    <div className="bg-white p-6 md:p-8 animate-fade-in max-w-4xl mx-auto space-y-6">
      {/* Title block - Left-aligned as per Screenshot 4 */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-gray-100">
        <h2 className="text-2xl md:text-3xl font-black text-black">
          Visa Application Details
        </h2>
        
        {/* Back navigation link */}
        <button
          onClick={onBack}
          className="text-xs font-black text-[#003399] hover:underline flex items-center gap-1 cursor-pointer self-start"
        >
          <ArrowLeft className="w-3.5 h-3.5 stroke-[3]" />
          <span>Track Another</span>
        </button>
      </div>

      {/* Grid Table styled exactly as Screenshot 4 (rectangular, crisp borders) */}
      <div className="border border-gray-300 rounded-none overflow-hidden divide-y divide-gray-300">
        {tableFields.map((field, idx) => (
          <div 
            key={idx} 
            className="grid grid-cols-12 text-sm sm:text-base"
          >
            {/* Left Column: Label Cell (Light gray background, vertical right border) */}
            <div className="col-span-5 sm:col-span-4 p-4 font-extrabold text-black bg-[#f2f4f8] border-r border-gray-300 flex items-center">
              {field.label}
            </div>
            
            {/* Right Column: Value Cell (White background) */}
            <div className="col-span-7 sm:col-span-8 p-4 bg-white flex items-center text-black font-semibold">
              {field.isStatus ? (
                <span className={statusColor}>
                  {field.value}
                </span>
              ) : (
                <span className={field.label === 'Application Number' ? 'font-mono text-[#003399] font-black' : ''}>
                  {field.value}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Simple warning disclosure banner */}
      <div className="p-4 bg-[#f0f4fa] text-[11px] text-gray-500 font-semibold leading-relaxed">
        <p className="font-extrabold text-gray-700 mb-1">OFFICIAL SECURITY STATEMENT</p>
        <p>
          This document displays authentic real-time records validated directly from the Schengen Area central server registry. Unauthorized copies or alterations represent a violation of European visa verification regulations and are subject to immediate legal prosecution.
        </p>
      </div>
    </div>
  );
}
