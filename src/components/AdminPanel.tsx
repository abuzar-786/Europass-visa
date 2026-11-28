import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Search, RefreshCw, CheckCircle2, AlertCircle, X, ShieldCheck } from 'lucide-react';
import { VisaApplication } from '../types';

export default function AdminPanel() {
  const [applications, setApplications] = useState<VisaApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Form states
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingAppNumber, setEditingAppNumber] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    applicationNumber: '',
    email: '',
    phone: '',
    issuingAuthority: 'Luxembourg',
    purposeOfVisit: 'Employment',
    dateOfBirth: '',
    passportNumber: '',
    passportIssueDate: '',
    passportExpiryDate: '',
    salary: 0,
    status: 'Pending' as VisaApplication['status']
  });

  const countries = [
    'Luxembourg', 'Sweden', 'Portugal', 'Switzerland', 'Spain', 
    'Ukraine', 'Turkey', 'Slovenia', 'Slovakia', 'Germany', 'France', 'Netherlands', 'Serbia'
  ];

  const purposes = [
    'Employment', 'Tourism', 'Business', 'Study', 'Family Reunion', 'Scientific Research'
  ];

  const statuses: VisaApplication['status'][] = [
    'Approved', 'Pending', 'Rejected', 'Under Review'
  ];

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/visa-applications');
      if (!response.ok) {
        throw new Error('Failed to retrieve application records.');
      }
      const data = await response.json();
      setApplications(data);
    } catch (err: any) {
      setError(err.message || 'Server connection error.');
    } finally {
      setLoading(false);
    }
  };

  const showSuccess = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => {
      setSuccessMsg(null);
    }, 4000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'salary' ? Number(value) : value
    }));
  };

  const handleOpenCreateForm = () => {
    setEditingAppNumber(null);
    setFormData({
      name: '',
      applicationNumber: 'LU' + Math.floor(1000000000 + Math.random() * 9000000000), // Random app number e.g. LU4294301640
      email: '',
      phone: '',
      issuingAuthority: 'Luxembourg',
      purposeOfVisit: 'Employment',
      dateOfBirth: '10/10/1988',
      passportNumber: 'AS' + Math.floor(100000 + Math.random() * 900000),
      passportIssueDate: '20/05/2026',
      passportExpiryDate: '19/05/2036',
      salary: 3200,
      status: 'Pending'
    });
    setIsFormOpen(true);
  };

  const handleOpenEditForm = (app: VisaApplication) => {
    setEditingAppNumber(app.applicationNumber);
    setFormData({
      name: app.name,
      applicationNumber: app.applicationNumber,
      email: app.email,
      phone: app.phone,
      issuingAuthority: app.issuingAuthority,
      purposeOfVisit: app.purposeOfVisit,
      dateOfBirth: app.dateOfBirth,
      passportNumber: app.passportNumber,
      passportIssueDate: app.passportIssueDate,
      passportExpiryDate: app.passportExpiryDate,
      salary: typeof app.salary === 'number' ? app.salary : (parseFloat(String(app.salary).replace(/[^\d.]/g, '')) || 0),
      status: app.status
    });
    setIsFormOpen(true);
  };

  const handleDelete = async (appNumber: string) => {
    if (!window.confirm(`Are you sure you want to delete visa application ${appNumber}?`)) {
      return;
    }

    try {
      const res = await fetch(`/api/visa-applications/${appNumber}`, {
        method: 'DELETE'
      });
      if (!res.ok) {
        throw new Error('Failed to delete visa record.');
      }
      showSuccess(`Application ${appNumber} was successfully deleted.`);
      fetchApplications();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const method = editingAppNumber ? 'PUT' : 'POST';
    const url = editingAppNumber 
      ? `/api/visa-applications/${editingAppNumber}` 
      : '/api/visa-applications';

    try {
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || 'Failed to persist application.');
      }

      showSuccess(
        editingAppNumber 
          ? `Application ${editingAppNumber} updated successfully!` 
          : `New Visa Application registered successfully!`
      );
      setIsFormOpen(false);
      fetchApplications();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const filteredApps = applications.filter(app => 
    app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    app.applicationNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
    app.passportNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
    app.issuingAuthority.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden animate-fade-in">
      {/* Header Banner */}
      <div className="bg-purple-900 text-white p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-white/10 p-2.5 rounded-xl border border-white/15">
            <ShieldCheck className="w-7 h-7 text-[#ffcc00]" />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-black font-display tracking-tight">Europass Secretariat Admin Console</h2>
            <p className="text-xs text-purple-200">Schengen Visa Verification Registry (Internal System Only)</p>
          </div>
        </div>

        <div>
          <button
            onClick={handleOpenCreateForm}
            className="bg-[#ffcc00] hover:bg-[#ffe066] text-[#002b80] font-black text-sm px-6 py-2.5 rounded-xl transition-all shadow-md flex items-center gap-1.5 transform active:scale-95 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Create Visa Entry</span>
          </button>
        </div>
      </div>

      {/* Main Panel Content */}
      <div className="p-6 md:p-8">
        
        {/* Alerts & Messages */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 text-red-700 border-l-4 border-red-500 rounded-r-lg flex items-center gap-2.5 text-xs animate-fade-in">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
            <div className="flex-grow font-semibold">{error}</div>
            <button onClick={() => setError(null)} className="p-1 hover:bg-red-100 rounded-full">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {successMsg && (
          <div className="mb-6 p-4 bg-emerald-50 text-emerald-800 border-l-4 border-emerald-500 rounded-r-lg flex items-center gap-2.5 text-xs animate-fade-in">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
            <div className="flex-grow font-semibold">{successMsg}</div>
            <button onClick={() => setSuccessMsg(null)} className="p-1 hover:bg-emerald-100 rounded-full">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Filters and Utilities */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-6">
          <div className="relative flex-grow max-w-md">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-gray-400">
              <Search className="w-4 h-4" />
            </div>
            <input
              type="text"
              placeholder="Search by name, application number, passport..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs focus:bg-white text-gray-800"
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={fetchApplications}
              className="p-2 border border-gray-200 rounded-xl text-gray-600 hover:text-[#003399] hover:bg-gray-50 hover:border-gray-300 transition-colors"
              title="Reload list"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <span className="text-xs font-bold text-gray-500">
              Total Applications: {filteredApps.length}
            </span>
          </div>
        </div>

        {/* Database records table */}
        {loading ? (
          <div className="text-center py-16">
            <RefreshCw className="w-8 h-8 animate-spin text-purple-700 mx-auto mb-2" />
            <p className="text-xs text-gray-500 font-semibold">Contacting Schengen database cluster...</p>
          </div>
        ) : filteredApps.length > 0 ? (
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-left text-xs text-gray-700 border-collapse">
              <thead className="bg-gray-50 text-gray-600 border-b border-gray-200 uppercase font-bold tracking-wider text-[10px]">
                <tr>
                  <th className="p-4">Applicant / Email</th>
                  <th className="p-4">Application No</th>
                  <th className="p-4">Passport No</th>
                  <th className="p-4">Issuing Authority</th>
                  <th className="p-4">Purpose</th>
                  <th className="p-4">Salary</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 font-medium">
                {filteredApps.map((app) => {
                  let statusColor = "bg-yellow-50 text-yellow-700 border-yellow-200";
                  if (app.status === 'Approved') statusColor = "bg-emerald-50 text-emerald-700 border-emerald-200";
                  if (app.status === 'Rejected') statusColor = "bg-red-50 text-red-700 border-red-200";
                  if (app.status === 'Under Review') statusColor = "bg-blue-50 text-blue-700 border-blue-200";

                  return (
                    <tr key={app.applicationNumber} className="hover:bg-gray-50 transition-colors">
                      <td className="p-4">
                        <div className="font-extrabold text-gray-900">{app.name}</div>
                        <div className="text-[10px] text-gray-500">{app.email}</div>
                      </td>
                      <td className="p-4 font-mono font-bold text-[#003399]">{app.applicationNumber}</td>
                      <td className="p-4 font-mono text-gray-600">{app.passportNumber}</td>
                      <td className="p-4">{app.issuingAuthority}</td>
                      <td className="p-4 text-gray-600">{app.purposeOfVisit}</td>
                      <td className="p-4 font-semibold text-gray-900">
                        {typeof app.salary === 'number'
                          ? (app.salary > 0 ? `€${app.salary.toLocaleString()}` : 'N/A')
                          : (app.salary || 'N/A')}
                      </td>
                      <td className="p-4">
                        <span className={`px-2 py-1 rounded border font-bold text-[10px] uppercase ${statusColor}`}>
                          {app.status}
                        </span>
                      </td>
                      <td className="p-4 text-right space-x-2">
                        <button
                          onClick={() => handleOpenEditForm(app)}
                          className="p-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-md transition-colors"
                          title="Edit application"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(app.applicationNumber)}
                          className="p-1.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-md transition-colors"
                          title="Delete application"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-12 bg-gray-50 rounded-xl border border-dashed border-gray-200 text-xs text-gray-500">
            No applicant entries matching your filter criteria.
          </div>
        )}

      </div>

      {/* Form Overlay Modal */}
      {isFormOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-fade-in">
            {/* Modal Header */}
            <div className="bg-purple-900 text-white p-5 flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold uppercase tracking-wider">
                  {editingAppNumber ? `Modify Entry: ${editingAppNumber}` : 'Register New Schengen Visa Record'}
                </h3>
                <p className="text-[10px] text-purple-200">Fill in all fields matching applicant passport info</p>
              </div>
              <button 
                onClick={() => setIsFormOpen(false)}
                className="p-1 hover:bg-white/10 rounded-full transition-colors text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                {/* Name */}
                <div className="flex flex-col gap-1">
                  <label className="font-bold text-gray-700 uppercase tracking-wider text-[10px]">Applicant Full Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="e.g. SANDEEP KUMAR MISHRA"
                    className="p-2.5 border border-gray-300 rounded-lg"
                  />
                </div>

                {/* Application Number */}
                <div className="flex flex-col gap-1">
                  <label className="font-bold text-gray-700 uppercase tracking-wider text-[10px]">Application Number</label>
                  <input
                    type="text"
                    name="applicationNumber"
                    required
                    disabled={editingAppNumber !== null}
                    value={formData.applicationNumber}
                    onChange={handleInputChange}
                    placeholder="e.g. LU4294301640"
                    className="p-2.5 border border-gray-300 rounded-lg disabled:bg-gray-100 uppercase font-mono font-bold"
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col gap-1">
                  <label className="font-bold text-gray-700 uppercase tracking-wider text-[10px]">Contact Email</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="sandeep@example.com"
                    className="p-2.5 border border-gray-300 rounded-lg"
                  />
                </div>

                {/* Phone */}
                <div className="flex flex-col gap-1">
                  <label className="font-bold text-gray-700 uppercase tracking-wider text-[10px]">Contact Phone</label>
                  <input
                    type="text"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+352 621 889 443"
                    className="p-2.5 border border-gray-300 rounded-lg"
                  />
                </div>

                {/* Issuing Authority */}
                <div className="flex flex-col gap-1">
                  <label className="font-bold text-gray-700 uppercase tracking-wider text-[10px]">Issuing Authority Country</label>
                  <select
                    name="issuingAuthority"
                    value={formData.issuingAuthority}
                    onChange={handleInputChange}
                    className="p-2.5 border border-gray-300 rounded-lg bg-white"
                  >
                    {countries.map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                {/* Purpose of Visit */}
                <div className="flex flex-col gap-1">
                  <label className="font-bold text-gray-700 uppercase tracking-wider text-[10px]">Purpose of Visit</label>
                  <select
                    name="purposeOfVisit"
                    value={formData.purposeOfVisit}
                    onChange={handleInputChange}
                    className="p-2.5 border border-gray-300 rounded-lg bg-white"
                  >
                    {purposes.map(p => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                </div>

                {/* Date of Birth */}
                <div className="flex flex-col gap-1">
                  <label className="font-bold text-gray-700 uppercase tracking-wider text-[10px]">Date of Birth (DD/MM/YYYY)</label>
                  <input
                    type="text"
                    name="dateOfBirth"
                    required
                    value={formData.dateOfBirth}
                    onChange={handleInputChange}
                    placeholder="e.g. 10/10/1988"
                    className="p-2.5 border border-gray-300 rounded-lg"
                  />
                </div>

                {/* Passport Number */}
                <div className="flex flex-col gap-1">
                  <label className="font-bold text-gray-700 uppercase tracking-wider text-[10px]">Passport Number</label>
                  <input
                    type="text"
                    name="passportNumber"
                    required
                    value={formData.passportNumber}
                    onChange={handleInputChange}
                    placeholder="AS472484"
                    className="p-2.5 border border-gray-300 rounded-lg uppercase font-mono"
                  />
                </div>

                {/* Passport Issue Date */}
                <div className="flex flex-col gap-1">
                  <label className="font-bold text-gray-700 uppercase tracking-wider text-[10px]">Passport Issue Date (DD/MM/YYYY)</label>
                  <input
                    type="text"
                    name="passportIssueDate"
                    required
                    value={formData.passportIssueDate}
                    onChange={handleInputChange}
                    placeholder="20/05/2026"
                    className="p-2.5 border border-gray-300 rounded-lg"
                  />
                </div>

                {/* Passport Expiry Date */}
                <div className="flex flex-col gap-1">
                  <label className="font-bold text-gray-700 uppercase tracking-wider text-[10px]">Passport Expiry Date (DD/MM/YYYY)</label>
                  <input
                    type="text"
                    name="passportExpiryDate"
                    required
                    value={formData.passportExpiryDate}
                    onChange={handleInputChange}
                    placeholder="19/05/2036"
                    className="p-2.5 border border-gray-300 rounded-lg"
                  />
                </div>

                {/* Salary */}
                <div className="flex flex-col gap-1">
                  <label className="font-bold text-gray-700 uppercase tracking-wider text-[10px]">Salary (EUR per Month)</label>
                  <input
                    type="number"
                    name="salary"
                    required
                    value={formData.salary}
                    onChange={handleInputChange}
                    placeholder="e.g. 3205"
                    className="p-2.5 border border-gray-300 rounded-lg font-mono font-bold"
                  />
                </div>

                {/* Status */}
                <div className="flex flex-col gap-1">
                  <label className="font-bold text-gray-700 uppercase tracking-wider text-[10px]">Visa Decision Status</label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
                    className="p-2.5 border border-gray-300 rounded-lg bg-white font-bold"
                  >
                    {statuses.map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-150 mt-6">
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="px-5 py-2.5 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 text-xs font-bold transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-8 py-2.5 rounded-lg bg-[#5c24b2] hover:bg-[#471a8a] text-white text-xs font-black transition-colors shadow-md flex items-center gap-1 cursor-pointer"
                >
                  {editingAppNumber ? 'Update Entry' : 'Register Entry'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
