import { NoticeItem, EventItem, CBSEDocument, GalleryItem, FacultyMember, FeeStructureItem, Testimonial } from '../types/school';

export const SCHOOL_INFO = {
  name: 'Jeori Public School',
  shortName: 'J.P.S. Jeori',
  tagline: 'Empowering Minds, Inspiring Character & Nurturing Excellence',
  cbseAffiliationNo: '630123',
  schoolCode: '43102',
  establishedYear: '1998',
  address: 'NH-5, Jeori, Tehsil Rampur Bhushar  District Shimla, Himachal Pradesh - 172101',
  phone: '+91 1782-263420',
  mobile: '+91 98160-54321, +91 94180-12345',
  email: 'info@jpsjeori.in',
  admissionEmail: 'admissions@jpsjeori.in',
  workingHours: 'Mon - Sat: 8:00 AM - 3:30 PM',
  principalName: 'Miss Anita Negi',
  principalQualification:' M.Ed.',
  chairmanName: 'Shri Jai Prakash Sharma',
  motto: 'Knowledge is Light (Vidya Amrutam Ashnute)',
  heroImages: [
    {
      url: '/images/jps_hero_campus_1785561571710.jpg',
      title: 'Welcome to J.P.S. Jeori',
      subtitle: 'Premier CBSE Co-Educational Institution in Shimla District',
    },
    {
      url: '/images/jps_school_life_1785561599475.jpg',
      title: '100% CBSE Board Results Year After Year',
      subtitle: 'Empowering Students with Modern Digital Classrooms & Science Labs',
    },
    {
      url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1600&auto=format&fit=crop',
      title: 'Holistic Development & Sports Excellence',
      subtitle: 'Spacious Sports Complex, Athletics Track, Football & Basketball Arenas',
    }
  ],
  principalPhoto: '/images/download.jpg',
};

export const NOTICES_DATA: NoticeItem[] = [
  {
    id: '1',
    title: 'Admissions Open for Academic Session 2026-27 (Nursery to Class XI)',
    date: '2026-07-25',
    category: 'Admission',
    isNew: true,
    description: 'Registration forms available at school administrative counter and online portal. Entrance evaluation scheduled for upcoming weekend.',
  },
  {
    id: '2',
    title: 'CBSE Class X & XII Board Exam Registration & Date Sheet 2026',
    date: '2026-07-20',
    category: 'CBSE',
    isNew: true,
    description: 'Students and parents are advised to verify details in LOC and submit passport photos as per CBSE guidelines.',
  },
  {
    id: '3',
    title: 'Annual Inter-House Sports Meet & Athletics Tournament',
    date: '2026-07-15',
    category: 'Sports',
    isNew: false,
    description: 'Track and field selections begin next Monday. Students should register with respective House Captains.',
  },
  {
    id: '4',
    title: 'Mandatory Parent-Teacher Meeting (PTM) & Quarterly Result Discussion',
    date: '2026-07-10',
    category: 'Academic',
    isNew: false,
    description: 'PTM scheduled from 9:00 AM to 1:00 PM. Progress reports and attendance logs will be shared with parents.',
  },
  {
    id: '5',
    title: 'Science Fair - Innovation Showcase',
    date: '2026-07-02',
    category: 'General',
    isNew: false,
    description: 'Students from Classes VI to XII can present working models on renewable energy and AI robotics.',
  }
];

export const EVENTS_DATA: EventItem[] = [
  {
    id: 'ev1',
    title: 'Independence Day Cultural Fest & Parade',
    date: 'Aug 15, 2026',
    time: '8:30 AM onwards',
    location: 'Main School Grounds',
    category: 'Cultural',
    description: 'Flag hoisting ceremony followed by patriotic songs, march past, and cultural performances by students.',
  },
  {
    id: 'ev2',
    title: 'CBSE Regional Science Exhibition 2026',
    date: 'Sep 05, 2026',
    time: '9:30 AM - 4:00 PM',
    location: 'Auditorium & Science Block',
    category: 'Academic',
    description: 'Exhibition showcasing eco-friendly technology, sustainable agriculture, and physics models.',
  },
  {
    id: 'ev3',
    title: 'Annual Day Celebrations "Rhythm of Jeori"',
    date: 'Oct 24, 2026',
    time: '4:00 PM - 8:30 PM',
    location: 'Open Air Amphitheatre',
    category: 'Annual Event',
    description: 'Gala evening featuring folk dances of Himachal, theatrical plays, prize distribution, and chief guest address.',
  }
];

export const CBSE_DOCUMENTS: CBSEDocument[] = [
  {
    id: 'doc1',
    title: 'CBSE Formal Affiliation Grant Letter (Up to Sr. Secondary Level)',
    docNumber: 'CBSE/AFF/630123/2024-29',
    fileSize: '1.8 MB',
    uploadDate: '2024-04-01',
    category: 'Governance',
    downloadUrl: '#',
  },
  {
    id: 'doc2',
    title: 'Trust / Society Registration Certificate (Jai Prakash Education Society)',
    docNumber: 'SOC/HP/1998/142',
    fileSize: '1.2 MB',
    uploadDate: '2024-04-01',
    category: 'Governance',
    downloadUrl: '#',
  },
  {
    id: 'doc3',
    title: 'No Objection Certificate (NOC) from H.P. State Education Department',
    docNumber: 'EDN-H(21)B(15)-08/2012',
    fileSize: '950 KB',
    uploadDate: '2024-04-01',
    category: 'Governance',
    downloadUrl: '#',
  },
  {
    id: 'doc4',
    title: 'Building Safety Certificate from Executive Engineer PWD',
    docNumber: 'PWD/JRI/BS/2025/88',
    fileSize: '1.4 MB',
    uploadDate: '2025-05-10',
    category: 'Safety',
    downloadUrl: '#',
  },
  {
    id: 'doc5',
    title: 'Fire Safety Certificate from Fire Services Department H.P.',
    docNumber: 'FS/HP/SHM/2025/312',
    fileSize: '1.1 MB',
    uploadDate: '2025-06-12',
    category: 'Safety',
    downloadUrl: '#',
  },
  {
    id: 'doc6',
    title: 'Safe Drinking Water & Sanitary Health Condition Certificate',
    docNumber: 'JSV/JRI/WATER/2025/45',
    fileSize: '820 KB',
    uploadDate: '2025-04-18',
    category: 'Safety',
    downloadUrl: '#',
  },
  {
    id: 'doc7',
    title: 'Fee Structure approved by School Management Committee (2026-27)',
    docNumber: 'JPS/FEE/2026-27/01',
    fileSize: '650 KB',
    uploadDate: '2026-03-15',
    category: 'Academic',
    downloadUrl: '#',
  },
  {
    id: 'doc8',
    title: 'Academic Calendar & List of School Holidays (Session 2026-27)',
    docNumber: 'JPS/AC/2026/02',
    fileSize: '780 KB',
    uploadDate: '2026-03-20',
    category: 'Academic',
    downloadUrl: '#',
  },
  {
    id: 'doc9',
    title: 'School Management Committee (SMC) & PTA Executive Members',
    docNumber: 'JPS/SMC/2025-27',
    fileSize: '540 KB',
    uploadDate: '2025-04-05',
    category: 'Staff',
    downloadUrl: '#',
  },
  {
    id: 'doc10',
    title: 'Last 3-Year CBSE Board Examination Result Summary (Class X & XII)',
    docNumber: 'CBSE/RES/2023-25',
    fileSize: '890 KB',
    uploadDate: '2025-06-01',
    category: 'Academic',
    downloadUrl: '#',
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Scenic Campus View & Mountain Foothills',
    category: 'Campus',
    imageUrl: '/images/jps_hero_campus_1785561571710.jpg',
    description: 'Spacious 5-acre campus surrounded by lush green pine hills in Jeori, Shimla district.',
  },
  {
    id: 'g2',
    title: 'Modern Interactive Smart Classroom',
    category: 'Academics',
    imageUrl: '/images/jps_school_life_1785561599475.jpg',
    description: 'Digital smart boards equipped with visual animation learning for clear concept comprehension.',
  },
  {
    id: 'g3',
    title: 'Physics & Chemistry Research Laboratory',
    category: 'Academics',
    imageUrl: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=1000&auto=format&fit=crop',
    description: 'Fully equipped laboratory with precision instruments and safety standards.',
  },
  {
    id: 'g4',
    title: 'Annual Sports Day Track & Field Competitions',
    category: 'Sports',
    imageUrl: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=1000&auto=format&fit=crop',
    description: 'Students competing in 100m sprint, relay race, and high jump events.',
  },
  {
    id: 'g5',
    title: 'Himachali Traditional Folk Dance Performance',
    category: 'Cultural',
    imageUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1000&auto=format&fit=crop',
    description: 'Colorful cultural heritage showcases on School Foundation Day celebrations.',
  },
  {
    id: 'g6',
    title: 'Science Fair Exhibition',
    category: 'Events',
    imageUrl: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=1000&auto=format&fit=crop',
    description: 'Students presenting working prototypes of automated solar trackers and sensors.',
  },
  {
    id: 'g7',
    title: 'Central Library & Reading Lounge',
    category: 'Campus',
    imageUrl: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=1000&auto=format&fit=crop',
    description: 'Over 10,000 volumes, encyclopedias, national journals, and digital e-readers.',
  },
  {
    id: 'g8',
    title: 'Inter-House Basketball Tournament Final',
    category: 'Sports',
    imageUrl: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=1000&auto=format&fit=crop',
    description: 'Tagore House vs Raman House in a thrilling final match.',
  }
];

export const FACULTY_DATA: FacultyMember[] = [
  {
    id: 'f1',
    name: 'Dr. R. K. Sharma',
    designation: 'Principal',
    qualification: 'M.Sc., Ph.D. (Physics), M.Ed.',
    experience: '24+ Years',
    department: 'Administration & Physics',
    photoUrl: '/images/jps_principal_portrait_1785561585111.jpg',
  },
  {
    id: 'f2',
    name: 'Mrs. Sunita Verma',
    designation: 'Vice Principal & PGT English',
    qualification: 'M.A. (English Lit), B.Ed.',
    experience: '18 Years',
    department: 'English & Humanities',
    photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop',
  },
  {
    id: 'f3',
    name: 'Mr. Anil Kumar Negi',
    designation: 'Head of Mathematics (PGT)',
    qualification: 'M.Sc. (Mathematics), B.Ed.',
    experience: '15 Years',
    department: 'Mathematics',
    photoUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop',
  },
  {
    id: 'f4',
    name: 'Dr. Meenakshi Chauhan',
    designation: 'PGT Chemistry',
    qualification: 'M.Sc., Ph.D. (Chemistry)',
    experience: '12 Years',
    department: 'Sciences',
    photoUrl: 'https://images.unsplash.com/photo-1580894732413-802c6764d7df?q=80&w=400&auto=format&fit=crop',
  },
  {
    id: 'f5',
    name: 'Mr. Vikram Singh',
    designation: 'Computer Science & AI Educator',
    qualification: 'M.Tech (CS), B.Ed.',
    experience: '10 Years',
    department: 'Information Technology',
    photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop',
  }
];

export const FEE_STRUCTURE_DATA: FeeStructureItem[] = [
  {
    classGroup: 'Pre-Primary (Nursery, LKG, UKG)',
    admissionFee: '₹ 5,000 (One-time)',
    tuitionFeeMonthly: '₹ 1,800',
    annualCharges: '₹ 3,500',
    labCharges: 'N/A',
  },
  {
    classGroup: 'Primary Wing (Classes I to V)',
    admissionFee: '₹ 6,000 (One-time)',
    tuitionFeeMonthly: '₹ 2,200',
    annualCharges: '₹ 4,200',
    labCharges: '₹ 500 / year',
  },
  {
    classGroup: 'Middle Wing (Classes VI to VIII)',
    admissionFee: '₹ 7,000 (One-time)',
    tuitionFeeMonthly: '₹ 2,600',
    annualCharges: '₹ 4,800',
    labCharges: '₹ 800 / year',
  },
  {
    classGroup: 'Secondary Wing (Classes IX & X)',
    admissionFee: '₹ 8,500 (One-time)',
    tuitionFeeMonthly: '₹ 3,100',
    annualCharges: '₹ 5,500',
    labCharges: '₹ 1,200 / year',
  },
  {
    classGroup: 'Senior Secondary (Science Stream - XI & XII)',
    admissionFee: '₹ 10,000 (One-time)',
    tuitionFeeMonthly: '₹ 3,800',
    annualCharges: '₹ 6,500',
    labCharges: '₹ 2,500 / year',
  },
  {
    classGroup: 'Senior Secondary (Commerce & Arts Stream - XI & XII)',
    admissionFee: '₹ 10,000 (One-time)',
    tuitionFeeMonthly: '₹ 3,500',
    annualCharges: '₹ 6,000',
    labCharges: '₹ 1,000 / year',
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 't1',
    name: 'Suresh Kumar Sharma',
    role: 'Parent of Arnav Sharma (Class X)',
    relation: 'Parent',
    comment: 'JPS Jeori has provided a fantastic disciplined environment with top-notch faculties. My son scored 96% in Class X mid-terms thanks to the personalized attention by teachers.',
    rating: 5,
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
  },
  {
    id: 't2',
    name: 'Pooja Mehta',
    role: 'Alumna (Batch of 2022) - MBBS Student at IGMC Shimla',
    relation: 'Alumni',
    comment: 'The strong foundation in Physics and Biology labs at JPS Jeori helped me clear NEET in my very first attempt. Grateful to Principal Sir and all my school mentors.',
    rating: 5,
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop',
  },
  {
    id: 't3',
    name: 'Rajesh Negi',
    role: 'Parent of Ananya Negi (Class VII)',
    relation: 'Parent',
    comment: 'The focus on sports, public speaking, and robotics along with traditional Indian ethical values makes JPS Jeori the best school in the Rampur-Jeori belt.',
    rating: 5,
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop',
  }
];
