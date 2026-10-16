import React, { useState } from 'react';
import { Search, MapPin, Briefcase, GraduationCap, Info, ArrowRight, CheckCircle } from 'lucide-react';
import { Job, Course } from '../types';

export default function JobSearch() {
  const [activeTab, setActiveTab] = useState<'Jobs' | 'Courses' | 'Information'>('Jobs');
  const [keyword, setKeyword] = useState('');
  const [location, setLocation] = useState('');
  const [searched, setSearched] = useState(false);
  const [searchResults, setSearchResults] = useState<{ jobs: Job[]; courses: Course[] }>({ jobs: [], courses: [] });

  const DEFAULT_JOBS: Job[] = [
    {
      id: "j1",
      title: "Senior Full Stack Engineer",
      company: "Nordic Tech Solutions AB",
      location: "Stockholm, Sweden",
      type: "Full-time",
      description: "Build next-generation digital tools for European education networks. Experienced in React, TypeScript, and Node.js. Remote-friendly.",
      url: "#apply"
    },
    {
      id: "j2",
      title: "Research Scientist - Artificial Intelligence",
      company: "Max Planck Institute",
      location: "Munich, Germany",
      type: "Full-time (Contract)",
      description: "Join the core AI research department exploring deep learning, neural networks, and public safety datasets.",
      url: "#apply"
    },
    {
      id: "j3",
      title: "EU Public Relations Associate",
      company: "European Secretariat Advisory Group",
      location: "Luxembourg City, Luxembourg",
      type: "Full-time",
      description: "Manage stakeholder relations and direct communications of the digital skills initiative across Schengen countries.",
      url: "#apply"
    },
    {
      id: "j4",
      title: "Junior Software Developer",
      company: "AeroSpace Portugal",
      location: "Lisbon, Portugal",
      type: "Contract",
      description: "Develop avionics and communications web portals for satellite tracking under the European Space Agency protocols.",
      url: "#apply"
    },
    {
      id: "j5",
      title: "Lead Digital Designer",
      company: "Creative Studio Amsterdam",
      location: "Amsterdam, Netherlands",
      type: "Full-time",
      description: "Re-imagining interfaces for public utility applications in Western Europe. Strong knowledge of Figma and Tailwind CSS required.",
      url: "#apply"
    }
  ];

  const DEFAULT_COURSES: Course[] = [
    {
      id: "c1",
      title: "Master of Science in Digital Transformation",
      institution: "KTH Royal Institute of Technology",
      location: "Stockholm, Sweden",
      duration: "2 Years",
      description: "Comprehensive graduate curriculum covering smart networks, cloud systems, cyber-security, and European digital governance."
    },
    {
      id: "c2",
      title: "European International Law & Schengen Framework",
      institution: "University of Luxembourg",
      location: "Luxembourg City, Luxembourg",
      duration: "1 Year (MSc)",
      description: "Advanced legal training covering immigration frameworks, labor regulations, work visa standards, and European Court of Justice rulings."
    },
    {
      id: "c3",
      title: "Advanced React & Modern Web Architectures",
      institution: "Sorbonne Université",
      location: "Paris, France",
      duration: "6 Months",
      description: "Professional certification program in frontend engineering, state machinery, high-performance layouts, and responsive interfaces."
    }
  ];

  const handleFind = (e: React.FormEvent) => {
    e.preventDefault();
    setSearched(true);

    const kLower = keyword.toLowerCase();
    const lLower = location.toLowerCase();

    const filteredJobs = DEFAULT_JOBS.filter(job => 
      (job.title.toLowerCase().includes(kLower) || job.company.toLowerCase().includes(kLower) || job.description.toLowerCase().includes(kLower)) &&
      (job.location.toLowerCase().includes(lLower))
    );

    const filteredCourses = DEFAULT_COURSES.filter(course => 
      (course.title.toLowerCase().includes(kLower) || course.institution.toLowerCase().includes(kLower) || course.description.toLowerCase().includes(kLower)) &&
      (course.location.toLowerCase().includes(lLower))
    );

    setSearchResults({ jobs: filteredJobs, courses: filteredCourses });
  };

  const resetSearch = () => {
    setKeyword('');
    setLocation('');
    setSearched(false);
  };

  return (
    <div className="w-full bg-white py-12 px-6 md:px-8">
      {/* "find" Title */}
      <div className="text-center mb-8">
        <h2 className="text-[52px] font-black tracking-tight text-[#003399] font-sans">
          find
        </h2>
      </div>

      {/* Tabs */}
      <div className="flex flex-col items-center justify-center mb-8 max-w-sm mx-auto">
        <div className="flex gap-8 border-b-2 border-gray-100 pb-3 w-full justify-center">
          <button
            onClick={() => { setActiveTab('Jobs'); setSearched(false); }}
            className={`text-lg font-extrabold pb-1 transition-colors relative ${
              activeTab === 'Jobs'
                ? 'text-[#003399]'
                : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            Jobs
            {activeTab === 'Jobs' && (
              <div className="absolute left-0 right-0 -bottom-[14px] h-1.5 bg-[#f5c225] rounded-full"></div>
            )}
          </button>
          <button
            onClick={() => { setActiveTab('Courses'); setSearched(false); }}
            className={`text-lg font-extrabold pb-1 transition-colors relative ${
              activeTab === 'Courses'
                ? 'text-[#003399]'
                : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            Courses
            {activeTab === 'Courses' && (
              <div className="absolute left-0 right-0 -bottom-[14px] h-1.5 bg-[#f5c225] rounded-full"></div>
            )}
          </button>
          <button
            onClick={() => { setActiveTab('Information'); setSearched(false); }}
            className={`text-lg font-extrabold pb-1 transition-colors relative ${
              activeTab === 'Information'
                ? 'text-[#003399]'
                : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            Information
            {activeTab === 'Information' && (
              <div className="absolute left-0 right-0 -bottom-[14px] h-1.5 bg-[#f5c225] rounded-full"></div>
            )}
          </button>
        </div>
      </div>

      {/* Search inputs styled as rounded-full as per Screenshot 1 */}
      {activeTab !== 'Information' ? (
        <form onSubmit={handleFind} className="space-y-4 max-w-lg mx-auto">
          {/* Keyword Field */}
          <div className="relative">
            <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-[#003399]/70">
              <Search className="w-5 h-5 stroke-[2.5]" />
            </div>
            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Keyword"
              className="w-full pl-13 pr-6 py-3.5 bg-[#f4f7fa] border border-gray-300 rounded-full text-base font-semibold text-gray-800 placeholder-gray-500 focus:bg-white focus:border-[#003399] focus:ring-1 focus:ring-[#003399]"
            />
          </div>

          {/* Location Field */}
          <div className="relative">
            <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-[#003399]/70">
              <MapPin className="w-5 h-5 stroke-[2.5]" />
            </div>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Location"
              className="w-full pl-13 pr-6 py-3.5 bg-[#f4f7fa] border border-gray-300 rounded-full text-base font-semibold text-gray-800 placeholder-gray-500 focus:bg-white focus:border-[#003399] focus:ring-1 focus:ring-[#003399]"
            />
          </div>

          {/* Find Button */}
          <div className="pt-2">
            <button
              type="submit"
              className="w-full bg-[#1c5082] hover:bg-[#123e69] text-white font-extrabold py-3.5 rounded-full text-base transition-all shadow-md transform active:scale-95 cursor-pointer"
            >
              Find
            </button>
          </div>
        </form>
      ) : (
        /* Information Tab Content */
        <div className="max-w-md mx-auto bg-blue-50/50 p-6 rounded-2xl border border-blue-100 text-sm leading-relaxed text-gray-700 animate-fade-in">
          <h3 className="font-bold text-[#003399] text-base mb-2">Europass Information Hub</h3>
          <p className="mb-4">
            Europass helps you share your credentials clearly across Europe. Build your free profile to highlight your education history, language skills, and work accomplishments in a standard format recognized by all European institutions.
          </p>
          <div className="grid grid-cols-1 gap-3 text-xs font-semibold text-gray-800">
            <div className="flex items-center gap-2 bg-white p-3 rounded-lg border border-gray-100 shadow-sm">
              <CheckCircle className="w-4 h-4 text-emerald-600" />
              <span>Schengen Work Visa Standards</span>
            </div>
            <div className="flex items-center gap-2 bg-white p-3 rounded-lg border border-gray-100 shadow-sm">
              <CheckCircle className="w-4 h-4 text-emerald-600" />
              <span>Recognized Educational Frameworks</span>
            </div>
            <div className="flex items-center gap-2 bg-white p-3 rounded-lg border border-gray-100 shadow-sm">
              <CheckCircle className="w-4 h-4 text-emerald-600" />
              <span>Free CV & Cover Letter Builders</span>
            </div>
          </div>
        </div>
      )}

      {/* Search Results Display */}
      {searched && (
        <div className="mt-8 border-t border-gray-100 pt-8 animate-fade-in max-w-lg mx-auto">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-extrabold text-gray-900 text-base">
              {activeTab === 'Jobs' ? 'Available Jobs' : 'Available Courses'}
              <span className="text-xs font-medium text-gray-500 ml-2">
                ({activeTab === 'Jobs' ? searchResults.jobs.length : searchResults.courses.length} matches)
              </span>
            </h3>
            <button 
              onClick={resetSearch}
              className="text-xs text-[#003399] hover:underline font-semibold"
            >
              Clear filter
            </button>
          </div>

          {activeTab === 'Jobs' ? (
            searchResults.jobs.length > 0 ? (
              <div className="space-y-4">
                {searchResults.jobs.map(job => (
                  <div key={job.id} className="bg-white border border-gray-200 hover:border-[#003399] p-5 rounded-2xl transition-all shadow-sm hover:shadow-md flex flex-col gap-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-50 text-[#003399] border border-blue-100 uppercase">
                          {job.type}
                        </span>
                        <span className="text-xs text-gray-500 flex items-center gap-1 font-medium">
                          <MapPin className="w-3.5 h-3.5" />
                          {job.location}
                        </span>
                      </div>
                      <h4 className="font-extrabold text-[#003399] text-sm hover:underline cursor-pointer">{job.title}</h4>
                      <p className="text-xs font-bold text-gray-700 mb-1">{job.company}</p>
                      <p className="text-xs text-gray-600 leading-relaxed">{job.description}</p>
                    </div>
                    <div>
                      <button 
                        onClick={() => alert(`Starting application process for ${job.title}`)}
                        className="bg-[#003399] hover:bg-[#002266] text-white text-xs font-bold py-2 px-4 rounded-full transition-colors flex items-center gap-1 cursor-pointer"
                      >
                        <span>Apply</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-10 bg-gray-50 rounded-2xl border border-dashed border-gray-200 text-xs text-gray-500">
                No jobs found matching your criteria.
              </div>
            )
          ) : (
            searchResults.courses.length > 0 ? (
              <div className="space-y-4">
                {searchResults.courses.map(course => (
                  <div key={course.id} className="bg-white border border-gray-200 hover:border-[#003399] p-5 rounded-2xl transition-all shadow-sm">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-teal-50 text-teal-700 border border-teal-100 uppercase">
                        {course.duration}
                      </span>
                      <span className="text-xs text-gray-500 flex items-center gap-1 font-medium">
                        <MapPin className="w-3.5 h-3.5" />
                        {course.location}
                      </span>
                    </div>
                    <h4 className="font-extrabold text-[#003399] text-sm hover:underline cursor-pointer">{course.title}</h4>
                    <p className="text-xs font-bold text-gray-700 mb-1">{course.institution}</p>
                    <p className="text-xs text-gray-600 leading-relaxed mb-2">{course.description}</p>
                    <button 
                      onClick={() => alert(`Inquiring about ${course.title}`)}
                      className="text-xs font-bold text-[#003399] hover:underline flex items-center gap-1"
                    >
                      <span>Inquire now</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-10 bg-gray-50 rounded-2xl border border-dashed border-gray-200 text-xs text-gray-500">
                No courses found matching your criteria.
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
}
