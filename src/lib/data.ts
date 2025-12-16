// Mock data for the Workshop & Training Management System

export interface Course {
  id: string;
  title: string;
  category: string;
  description: string;
  duration: string;
  mode: 'Online' | 'Offline' | 'Hybrid';
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  outcomes: string[];
  syllabus: string[];
  trainers: string[];
  image: string;
}

export interface College {
  id: string;
  name: string;
  location: string;
  contact: string;
}

export interface Workshop {
  id: string;
  courseId: string;
  courseName: string;
  collegeId: string;
  collegeName: string;
  date: string;
  time: string;
  venue: string;
  trainer: string;
  status: 'Scheduled' | 'Ongoing' | 'Completed' | 'Cancelled';
  qrToken: string;
  qrExpiry: string;
  maxStudents: number;
  registeredCount: number;
}

export interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  collegeId: string;
  collegeName: string;
  registrationDate: string;
  workshopId: string;
  certificateId?: string;
  attendance: boolean;
}

export interface Certificate {
  id: string;
  studentId: string;
  studentName: string;
  courseId: string;
  courseName: string;
  workshopId: string;
  issueDate: string;
  verificationHash: string;
}

export interface Enquiry {
  id: string;
  name: string;
  college: string;
  email: string;
  phone: string;
  courseId: string;
  message: string;
  date: string;
  status: 'New' | 'Contacted' | 'Converted' | 'Closed';
}

// Mock Courses
export const courses: Course[] = [
  {
    id: 'c1',
    title: 'Full Stack Web Development',
    category: 'Web Development',
    description: 'Master modern web development with React, Node.js, and databases',
    duration: '40 hours',
    mode: 'Hybrid',
    level: 'Intermediate',
    outcomes: [
      'Build complete web applications',
      'Understand frontend and backend integration',
      'Deploy applications to production'
    ],
    syllabus: ['HTML/CSS/JavaScript', 'React.js', 'Node.js & Express', 'MongoDB', 'Deployment'],
    trainers: ['John Smith', 'Sarah Johnson'],
    image: '/api/placeholder/400/300'
  },
  {
    id: 'c2',
    title: 'Data Science with Python',
    category: 'Data Science',
    description: 'Learn data analysis, machine learning, and visualization with Python',
    duration: '35 hours',
    mode: 'Online',
    level: 'Beginner',
    outcomes: [
      'Perform data analysis',
      'Build ML models',
      'Create visualizations'
    ],
    syllabus: ['Python Basics', 'NumPy & Pandas', 'Data Visualization', 'Machine Learning', 'Projects'],
    trainers: ['Dr. Emily Chen', 'Michael Brown'],
    image: '/api/placeholder/400/300'
  },
  {
    id: 'c3',
    title: 'Mobile App Development',
    category: 'Mobile Development',
    description: 'Create cross-platform mobile apps with React Native',
    duration: '30 hours',
    mode: 'Offline',
    level: 'Intermediate',
    outcomes: [
      'Build iOS & Android apps',
      'Implement native features',
      'Publish to app stores'
    ],
    syllabus: ['React Native Setup', 'Components & Navigation', 'State Management', 'Native Modules', 'Publishing'],
    trainers: ['Alex Wong', 'Lisa Martinez'],
    image: '/api/placeholder/400/300'
  },
  {
    id: 'c4',
    title: 'Cloud Computing with AWS',
    category: 'Cloud',
    description: 'Master cloud infrastructure and services with Amazon Web Services',
    duration: '25 hours',
    mode: 'Hybrid',
    level: 'Advanced',
    outcomes: [
      'Deploy scalable applications',
      'Manage cloud infrastructure',
      'Implement security best practices'
    ],
    syllabus: ['AWS Fundamentals', 'EC2 & S3', 'Lambda & Serverless', 'Database Services', 'DevOps'],
    trainers: ['David Kim', 'Rachel Green'],
    image: '/api/placeholder/400/300'
  },
  {
    id: 'c5',
    title: 'UI/UX Design Fundamentals',
    category: 'Design',
    description: 'Learn user interface and user experience design principles',
    duration: '20 hours',
    mode: 'Online',
    level: 'Beginner',
    outcomes: [
      'Create user-centered designs',
      'Use design tools effectively',
      'Conduct user research'
    ],
    syllabus: ['Design Thinking', 'Figma Basics', 'User Research', 'Prototyping', 'Usability Testing'],
    trainers: ['Sophie Taylor', 'James Wilson'],
    image: '/api/placeholder/400/300'
  },
  {
    id: 'c6',
    title: 'Cybersecurity Essentials',
    category: 'Security',
    description: 'Understand cybersecurity threats and defense mechanisms',
    duration: '30 hours',
    mode: 'Offline',
    level: 'Intermediate',
    outcomes: [
      'Identify security vulnerabilities',
      'Implement security measures',
      'Respond to incidents'
    ],
    syllabus: ['Security Fundamentals', 'Network Security', 'Cryptography', 'Ethical Hacking', 'Incident Response'],
    trainers: ['Mark Thompson', 'Nina Patel'],
    image: '/api/placeholder/400/300'
  },
  {
    id: 'c7',
    title: 'Digital Marketing Strategy',
    category: 'Marketing',
    description: 'Master digital marketing channels and analytics',
    duration: '25 hours',
    mode: 'Hybrid',
    level: 'Beginner',
    outcomes: [
      'Create marketing campaigns',
      'Analyze campaign performance',
      'Optimize conversion rates'
    ],
    syllabus: ['Marketing Basics', 'SEO & SEM', 'Social Media', 'Email Marketing', 'Analytics'],
    trainers: ['Chris Anderson', 'Maria Rodriguez'],
    image: '/api/placeholder/400/300'
  },
  {
    id: 'c8',
    title: 'DevOps & CI/CD',
    category: 'DevOps',
    description: 'Learn continuous integration and deployment practices',
    duration: '35 hours',
    mode: 'Online',
    level: 'Advanced',
    outcomes: [
      'Automate deployment pipelines',
      'Implement containerization',
      'Monitor applications'
    ],
    syllabus: ['Git & Version Control', 'Docker & Kubernetes', 'Jenkins/GitLab CI', 'Infrastructure as Code', 'Monitoring'],
    trainers: ['Robert Lee', 'Jessica White'],
    image: '/api/placeholder/400/300'
  },
  {
    id: 'c9',
    title: 'Artificial Intelligence Basics',
    category: 'AI',
    description: 'Introduction to AI concepts and applications',
    duration: '30 hours',
    mode: 'Hybrid',
    level: 'Beginner',
    outcomes: [
      'Understand AI fundamentals',
      'Build simple AI models',
      'Apply AI to real problems'
    ],
    syllabus: ['AI Overview', 'Neural Networks', 'Computer Vision', 'NLP Basics', 'AI Ethics'],
    trainers: ['Dr. Alan Turing', 'Grace Hopper'],
    image: '/api/placeholder/400/300'
  },
  {
    id: 'c10',
    title: 'Blockchain Development',
    category: 'Blockchain',
    description: 'Build decentralized applications with blockchain technology',
    duration: '40 hours',
    mode: 'Online',
    level: 'Advanced',
    outcomes: [
      'Develop smart contracts',
      'Create DApps',
      'Understand blockchain architecture'
    ],
    syllabus: ['Blockchain Basics', 'Ethereum & Solidity', 'Smart Contracts', 'Web3.js', 'DApp Development'],
    trainers: ['Satoshi Nakamoto', 'Vitalik Buterin'],
    image: '/api/placeholder/400/300'
  }
];

// Mock Colleges
export const colleges: College[] = [
  {
    id: 'col1',
    name: 'MIT College of Engineering',
    location: 'Pune, Maharashtra',
    contact: '+91 20 2722 5000'
  },
  {
    id: 'col2',
    name: 'Anna University',
    location: 'Chennai, Tamil Nadu',
    contact: '+91 44 2235 7890'
  },
  {
    id: 'col3',
    name: 'IIT Delhi',
    location: 'New Delhi',
    contact: '+91 11 2659 1000'
  },
  {
    id: 'col4',
    name: 'VIT University',
    location: 'Vellore, Tamil Nadu',
    contact: '+91 416 220 2000'
  },
  {
    id: 'col5',
    name: 'BITS Pilani',
    location: 'Pilani, Rajasthan',
    contact: '+91 159 624 5073'
  },
  {
    id: 'col6',
    name: 'NIT Trichy',
    location: 'Tiruchirappalli, Tamil Nadu',
    contact: '+91 431 250 1801'
  }
];

// Mock Workshops
export const workshops: Workshop[] = [
  {
    id: 'w1',
    courseId: 'c1',
    courseName: 'Full Stack Web Development',
    collegeId: 'col1',
    collegeName: 'MIT College of Engineering',
    date: '2024-01-15',
    time: '10:00 AM',
    venue: 'Seminar Hall A',
    trainer: 'John Smith',
    status: 'Scheduled',
    qrToken: 'ws-ft-abc123',
    qrExpiry: '2024-01-15',
    maxStudents: 50,
    registeredCount: 32
  },
  {
    id: 'w2',
    courseId: 'c2',
    courseName: 'Data Science with Python',
    collegeId: 'col2',
    collegeName: 'Anna University',
    date: '2024-01-20',
    time: '09:00 AM',
    venue: 'Computer Lab 3',
    trainer: 'Dr. Emily Chen',
    status: 'Ongoing',
    qrToken: 'ws-ds-xyz789',
    qrExpiry: '2024-01-20',
    maxStudents: 40,
    registeredCount: 40
  },
  {
    id: 'w3',
    courseId: 'c3',
    courseName: 'Mobile App Development',
    collegeId: 'col3',
    collegeName: 'IIT Delhi',
    date: '2023-12-10',
    time: '02:00 PM',
    venue: 'Innovation Hub',
    trainer: 'Alex Wong',
    status: 'Completed',
    qrToken: 'ws-mob-def456',
    qrExpiry: '2023-12-10',
    maxStudents: 35,
    registeredCount: 35
  },
  {
    id: 'w4',
    courseId: 'c4',
    courseName: 'Cloud Computing with AWS',
    collegeId: 'col4',
    collegeName: 'VIT University',
    date: '2024-02-05',
    time: '11:00 AM',
    venue: 'Tech Center',
    trainer: 'David Kim',
    status: 'Scheduled',
    qrToken: 'ws-cloud-ghi012',
    qrExpiry: '2024-02-05',
    maxStudents: 30,
    registeredCount: 18
  },
  {
    id: 'w5',
    courseId: 'c5',
    courseName: 'UI/UX Design Fundamentals',
    collegeId: 'col5',
    collegeName: 'BITS Pilani',
    date: '2023-12-20',
    time: '10:30 AM',
    venue: 'Design Studio',
    trainer: 'Sophie Taylor',
    status: 'Completed',
    qrToken: 'ws-uiux-jkl345',
    qrExpiry: '2023-12-20',
    maxStudents: 45,
    registeredCount: 42
  },
  {
    id: 'w6',
    courseId: 'c6',
    courseName: 'Cybersecurity Essentials',
    collegeId: 'col6',
    collegeName: 'NIT Trichy',
    date: '2024-01-25',
    time: '01:00 PM',
    venue: 'Security Lab',
    trainer: 'Mark Thompson',
    status: 'Scheduled',
    qrToken: 'ws-cyber-mno678',
    qrExpiry: '2024-01-25',
    maxStudents: 25,
    registeredCount: 15
  },
  {
    id: 'w7',
    courseId: 'c7',
    courseName: 'Digital Marketing Strategy',
    collegeId: 'col1',
    collegeName: 'MIT College of Engineering',
    date: '2024-01-18',
    time: '03:00 PM',
    venue: 'Marketing Lab',
    trainer: 'Chris Anderson',
    status: 'Scheduled',
    qrToken: 'ws-mkt-pqr901',
    qrExpiry: '2024-01-18',
    maxStudents: 50,
    registeredCount: 28
  },
  {
    id: 'w8',
    courseId: 'c8',
    courseName: 'DevOps & CI/CD',
    collegeId: 'col2',
    collegeName: 'Anna University',
    date: '2023-12-05',
    time: '09:30 AM',
    venue: 'DevOps Center',
    trainer: 'Robert Lee',
    status: 'Completed',
    qrToken: 'ws-devops-stu234',
    qrExpiry: '2023-12-05',
    maxStudents: 30,
    registeredCount: 30
  },
  {
    id: 'w9',
    courseId: 'c9',
    courseName: 'Artificial Intelligence Basics',
    collegeId: 'col3',
    collegeName: 'IIT Delhi',
    date: '2024-02-10',
    time: '10:00 AM',
    venue: 'AI Lab',
    trainer: 'Dr. Alan Turing',
    status: 'Scheduled',
    qrToken: 'ws-ai-vwx567',
    qrExpiry: '2024-02-10',
    maxStudents: 40,
    registeredCount: 22
  },
  {
    id: 'w10',
    courseId: 'c10',
    courseName: 'Blockchain Development',
    collegeId: 'col4',
    collegeName: 'VIT University',
    date: '2024-01-12',
    time: '02:30 PM',
    venue: 'Blockchain Lab',
    trainer: 'Satoshi Nakamoto',
    status: 'Cancelled',
    qrToken: 'ws-block-yza890',
    qrExpiry: '2024-01-12',
    maxStudents: 20,
    registeredCount: 5
  },
  {
    id: 'w11',
    courseId: 'c1',
    courseName: 'Full Stack Web Development',
    collegeId: 'col5',
    collegeName: 'BITS Pilani',
    date: '2023-11-28',
    time: '11:00 AM',
    venue: 'Tech Hall',
    trainer: 'Sarah Johnson',
    status: 'Completed',
    qrToken: 'ws-web-bcd123',
    qrExpiry: '2023-11-28',
    maxStudents: 50,
    registeredCount: 48
  },
  {
    id: 'w12',
    courseId: 'c2',
    courseName: 'Data Science with Python',
    collegeId: 'col6',
    collegeName: 'NIT Trichy',
    date: '2024-01-22',
    time: '10:00 AM',
    venue: 'Data Lab',
    trainer: 'Michael Brown',
    status: 'Ongoing',
    qrToken: 'ws-data-efg456',
    qrExpiry: '2024-01-22',
    maxStudents: 35,
    registeredCount: 33
  },
  {
    id: 'w13',
    courseId: 'c3',
    courseName: 'Mobile App Development',
    collegeId: 'col1',
    collegeName: 'MIT College of Engineering',
    date: '2024-02-15',
    time: '01:30 PM',
    venue: 'Mobile Lab',
    trainer: 'Lisa Martinez',
    status: 'Scheduled',
    qrToken: 'ws-app-hij789',
    qrExpiry: '2024-02-15',
    maxStudents: 40,
    registeredCount: 12
  },
  {
    id: 'w14',
    courseId: 'c7',
    courseName: 'Digital Marketing Strategy',
    collegeId: 'col2',
    collegeName: 'Anna University',
    date: '2023-12-15',
    time: '04:00 PM',
    venue: 'Media Center',
    trainer: 'Maria Rodriguez',
    status: 'Completed',
    qrToken: 'ws-dmkt-klm012',
    qrExpiry: '2023-12-15',
    maxStudents: 45,
    registeredCount: 40
  },
  {
    id: 'w15',
    courseId: 'c9',
    courseName: 'Artificial Intelligence Basics',
    collegeId: 'col4',
    collegeName: 'VIT University',
    date: '2024-01-30',
    time: '09:00 AM',
    venue: 'AI Research Center',
    trainer: 'Grace Hopper',
    status: 'Scheduled',
    qrToken: 'ws-ai2-nop345',
    qrExpiry: '2024-01-30',
    maxStudents: 35,
    registeredCount: 20
  }
];

// Helper function to generate student data
const generateStudents = (): Student[] => {
  const firstNames = ['Rahul', 'Priya', 'Amit', 'Sneha', 'Vikram', 'Ananya', 'Karan', 'Divya', 'Rohan', 'Pooja'];
  const lastNames = ['Sharma', 'Patel', 'Kumar', 'Singh', 'Reddy', 'Gupta', 'Verma', 'Agarwal', 'Joshi', 'Nair'];
  const students: Student[] = [];
  
  // Generate ~15 students per completed workshop
  const completedWorkshops = workshops.filter(w => w.status === 'Completed');
  
  completedWorkshops.forEach(workshop => {
    const count = workshop.registeredCount;
    for (let i = 0; i < count; i++) {
      const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
      const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
      const college = colleges.find(c => c.id === workshop.collegeId)!;
      
      students.push({
        id: `s${students.length + 1}`,
        name: `${firstName} ${lastName}`,
        email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@${college.name.split(' ')[0].toLowerCase()}.edu`,
        phone: `+91 ${Math.floor(Math.random() * 9000000000) + 1000000000}`,
        collegeId: workshop.collegeId,
        collegeName: workshop.collegeName,
        registrationDate: workshop.date,
        workshopId: workshop.id,
        certificateId: `cert-${students.length + 1}`,
        attendance: true
      });
    }
  });
  
  return students;
};

export const students = generateStudents();

// Generate certificates for completed workshops
export const certificates: Certificate[] = students
  .filter(s => s.certificateId)
  .map(student => {
    const workshop = workshops.find(w => w.id === student.workshopId)!;
    return {
      id: student.certificateId!,
      studentId: student.id,
      studentName: student.name,
      courseId: workshop.courseId,
      courseName: workshop.courseName,
      workshopId: workshop.id,
      issueDate: workshop.date,
      verificationHash: `VERIFY-${student.certificateId?.toUpperCase()}-${Date.now()}`
    };
  });
