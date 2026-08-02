export interface NoticeItem {
  id: string;
  title: string;
  date: string;
  category: 'Academic' | 'CBSE' | 'Sports' | 'Admission' | 'General';
  isNew?: boolean;
  pdfUrl?: string;
  description?: string;
}

export interface EventItem {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  category: string;
  description: string;
}

export interface CBSEDocument {
  id: string;
  title: string;
  docNumber: string;
  fileSize: string;
  uploadDate: string;
  category: 'Governance' | 'Safety' | 'Academic' | 'Staff';
  downloadUrl: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Campus' | 'Events' | 'Sports' | 'Academics' | 'Cultural';
  imageUrl: string;
  description: string;
}

export interface FacultyMember {
  id: string;
  name: string;
  designation: string;
  qualification: string;
  experience: string;
  department: string;
  photoUrl: string;
}

export interface FeeStructureItem {
  classGroup: string;
  admissionFee: string;
  tuitionFeeMonthly: string;
  annualCharges: string;
  labCharges: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  relation: string;
  comment: string;
  rating: number;
  avatarUrl: string;
}
