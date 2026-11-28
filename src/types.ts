export interface VisaApplication {
  id?: string;
  name: string;
  applicationNumber: string;
  email: string;
  phone: string;
  issuingAuthority: string;
  purposeOfVisit: string;
  dateOfBirth: string; // e.g. "10/10/1988"
  passportNumber: string;
  passportIssueDate: string; // e.g. "20/05/2026"
  passportExpiryDate: string; // e.g. "19/05/2036"
  salary: number | string; // e.g. 3205 or "2640 Euro"
  status: 'Approved' | 'Pending' | 'Rejected' | 'Under Review';
  createdAt?: string;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string; // Full-time, Contract, etc.
  description: string;
  url: string;
}

export interface Course {
  id: string;
  title: string;
  institution: string;
  location: string;
  duration: string;
  description: string;
}
