export interface AcademicMilestone {
  id: string;
  index: string;
  stage: string;
  institution: string;
  qualification: string;
  description: string;
  /** Optional fields — keep blank/undefined until verified */
  year?: string;
  specialization?: string;
}

export interface ExperienceMilestone {
  id: string;
  index: string;
  chapter: string;
  position: string;
  durationOrRole: string;
  sectorOrInstitution: string;
  paragraphs: string[];
  highlights?: string[];
}

export interface PhilosophyPillar {
  index: string;
  title: string;
  description: string;
}

export interface SportInterest {
  id: string;
  name: string;
  iconName: 'compass' | 'circle-dot' | 'disc' | 'target' | 'shield';
  description: string;
  imageKey?: 'football' | 'basketball' | 'tennis' | 'taekwondo';
  emphasis?: string;
}

export interface ContactInfo {
  /** Editable contact fields — populate when verified */
  email: string;
  phone: string;
  linkedin: string;
  institution: string;
  location: string;
}

export const portfolioData = {
  identity: {
    name: 'Nima Tharchen',
    subtitle: 'Educator | Lecturer',
    statusLabel: 'Lecturer | Samtse College of Education',
    location: 'Samtse, Bhutan',
    experienceYears: '11+ Years',
    experienceSubtitle: 'Of Teaching Experience',
    cvPath: '/cv/Nima_Tharchen_CV.pdf',
    cvFileName: 'Nima_Tharchen_CV.pdf',
  },

  navigation: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'journey', label: 'Journey' },
    { id: 'experience', label: 'Experience' },
    { id: 'teaching', label: 'Teaching' },
    { id: 'contact', label: 'Contact' },
  ],

  hero: {
    headingLine1: 'Educating Minds.',
    headingLine2: 'Inspiring Futures.',
    introduction:
      'I am Nima Tharchen, an educator with over 11 years of experience in secondary education, currently serving as a Lecturer at Samtse College of Education, Bhutan.',
    supportingText:
      'From shaping young minds in secondary classrooms to contributing to teacher education at the tertiary level, my journey has always been guided by a passion for teaching, learning, and lifelong development.',
    primaryCta: 'Explore My Journey',
    secondaryCta: 'Download CV',
    metricsStrip: [
      { label: 'Experience', value: '11+ Years in Secondary Education' },
      { label: 'Current Role', value: 'Lecturer · B.Ed. Arts Programme' },
      { label: 'Institution', value: 'Samtse College of Education' },
      { label: 'Location', value: 'Samtse, Bhutan' },
    ],
  },

  about: {
    label: 'About the Educator',
    heading: 'Teaching is more than a profession. It is a commitment to shaping the future.',
    paragraphs: [
      "Nima Tharchen is an experienced educator whose professional journey spans more than a decade of teaching in secondary education. After completing his higher secondary education, bachelor's degree, and master's degree, he dedicated 11 years to teaching at the secondary level.",
      'Following this extensive experience, he transitioned into higher education and joined Samtse College of Education as a Lecturer, where he teaches students pursuing the Bachelor of Education (B.Ed.) Arts programme.',
      'His professional journey reflects a continued commitment to education, knowledge sharing, and the development of future educators.',
    ],
    highlights: [
      {
        index: '01',
        title: '11+ Years of Experience',
        description: 'Over a decade of teaching experience in secondary education.',
      },
      {
        index: '02',
        title: 'Higher Education',
        description: 'Academic qualifications from Paro College and Yonphula College.',
      },
      {
        index: '03',
        title: 'Teacher Education',
        description:
          'Currently contributing to the preparation and development of future educators at Samtse College of Education.',
      },
    ],
  },

  academicJourney: {
    label: 'Educational Background',
    heading: 'The foundation behind the educator.',
    milestones: [
      {
        id: 'yhss',
        index: '01',
        stage: 'Higher Secondary Education',
        institution: 'Yangchenphug Higher Secondary School (YHSS)',
        qualification: 'Class XII',
        description:
          'Completed higher secondary education, establishing the foundation for his academic and professional journey.',
        year: undefined,
        specialization: undefined,
      },
      {
        id: 'paro',
        index: '02',
        stage: "Bachelor's Degree",
        institution: 'Paro College of Education',
        qualification: "Bachelor's Degree",
        description:
          'Pursued undergraduate studies in education and developed the foundation for his teaching career.',
        year: undefined,
        specialization: undefined,
      },
      {
        id: 'yonphula',
        index: '03',
        stage: "Master's Degree",
        institution: 'Yonphula College',
        qualification: "Master's Degree",
        description:
          'Advanced his academic knowledge and professional expertise through postgraduate studies.',
        year: undefined,
        specialization: undefined,
      },
    ] satisfies AcademicMilestone[],
  },

  experience: {
    label: 'Professional Journey',
    heading: 'Eleven years of shaping classrooms. A new chapter in shaping educators.',
    milestones: [
      {
        id: 'secondary-teacher',
        index: '01',
        chapter: 'Chapter 01: The Secondary Educator',
        position: 'Secondary School Teacher',
        durationOrRole: '11 Years',
        sectorOrInstitution: 'Secondary Education',
        paragraphs: [
          'Dedicated eleven years of professional service in secondary education, contributing to student learning, academic development, classroom engagement, and the wider educational community.',
        ],
        highlights: [
          '11 years of teaching experience',
          'Student-centred teaching',
          'Classroom management and engagement',
          'Academic guidance and mentoring',
          'Contribution to secondary education',
        ],
      },
      {
        id: 'lecturer-sce',
        index: '02',
        chapter: 'Chapter 02: The Academic Lecturer',
        position: 'Lecturer',
        durationOrRole: 'Lecturer – B.Ed. Arts',
        sectorOrInstitution: 'Samtse College of Education',
        paragraphs: [
          'After eleven years of service in secondary education, Nima Tharchen embarked on a new chapter in his professional journey by joining Samtse College of Education as a Lecturer.',
          'In his current role, he teaches students enrolled in the Bachelor of Education (B.Ed.) Arts programme, contributing to higher education and the preparation of future educators.',
        ],
      },
    ] satisfies ExperienceMilestone[],
  },

  philosophy: {
    label: 'My Approach to Education',
    heading: 'Every learner has the potential to become something extraordinary.',
    statementLabel: 'Teaching Philosophy Statement',
    statement:
      'Education is not simply about delivering knowledge; it is about inspiring curiosity, nurturing potential, and empowering individuals to shape a better future.',
    pillars: [
      {
        index: '01',
        title: 'Student-Centred Learning',
        description:
          'Creating an environment where learners are encouraged to participate, explore, and develop their abilities.',
      },
      {
        index: '02',
        title: 'Lifelong Learning',
        description:
          'Believing that education is a continuous journey of growth, reflection, and improvement.',
      },
      {
        index: '03',
        title: 'Critical Thinking',
        description:
          'Encouraging students to question, analyse, reflect, and develop independent perspectives.',
      },
      {
        index: '04',
        title: 'Mentorship & Guidance',
        description:
          'Supporting learners beyond the classroom through encouragement, guidance, and meaningful engagement.',
      },
    ] satisfies PhilosophyPillar[],
  },

  currentRole: {
    label: 'Where I Serve',
    heading: 'Contributing to the future of teacher education.',
    description:
      'Currently serving as a Lecturer at Samtse College of Education, Nima Tharchen contributes to the academic development of students pursuing the Bachelor of Education (B.Ed.) Arts programme.',
    details: [
      { label: 'Institution', value: 'Samtse College of Education' },
      { label: 'Position', value: 'Lecturer' },
      { label: 'Programme', value: 'Bachelor of Education (B.Ed.) Arts' },
      { label: 'Location', value: 'Samtse, Bhutan' },
    ],
  },

  careerStatement: {
    label: 'Personal Reflection',
    heading: 'A journey of learning, teaching, and transformation.',
    paragraphs: [
      'From the classrooms of secondary education to the lecture halls of teacher education, every chapter of my professional journey has strengthened my belief in the transformative power of education.',
      'With eleven years of teaching experience behind me, I look forward to continuing this journey by supporting the next generation of educators.',
    ],
  },

  sportsInterests: {
    label: 'Beyond the Classroom',
    heading: 'An active mind. An energetic spirit.',
    introduction:
      'Beyond his professional commitment to education, Nima Tharchen enjoys staying active and engaging in sports. He believes that sports encourage discipline, teamwork, perseverance, confidence, and a healthy lifestyle.',
    closingStatement:
      'Great educators inspire minds, while an active lifestyle keeps the spirit growing.',
    sports: [
      {
        id: 'football',
        name: 'Football',
        iconName: 'compass',
        emphasis: 'Teamwork & Competition',
        description:
          'Enjoys playing football, embracing teamwork, coordination, and the spirit of competition.',
        imageKey: 'football',
      },
      {
        id: 'basketball',
        name: 'Basketball',
        iconName: 'circle-dot',
        emphasis: 'Agility & Strategy',
        description:
          'Enjoys basketball, developing agility, strategic thinking, and team collaboration.',
        imageKey: 'basketball',
      },
      {
        id: 'table-tennis',
        name: 'Table Tennis',
        iconName: 'disc',
        emphasis: 'Focus & Precision',
        description:
          'Enjoys the fast-paced nature of table tennis, requiring focus, precision, and quick reflexes.',
      },
      {
        id: 'tennis',
        name: 'Tennis',
        iconName: 'target',
        emphasis: 'Fitness & Concentration',
        description:
          'Enjoys tennis, combining physical fitness, concentration, and individual performance.',
        imageKey: 'tennis',
      },
      {
        id: 'taekwondo',
        name: 'Taekwondo',
        iconName: 'shield',
        emphasis: 'Discipline & Respect',
        description:
          'Has an interest in Taekwondo, a martial art that emphasizes discipline, respect, focus, and self-control.',
        imageKey: 'taekwondo',
      },
    ] satisfies SportInterest[],
  },

  contact: {
    heading: "Let's connect through education.",
    supportingText:
      'For professional communication, academic collaboration, or educational discussions, feel free to get in touch.',
    info: {
      /** Populate verified direct details here when ready */
      email: '',
      phone: '',
      linkedin: '',
      institution: 'Samtse College of Education',
      location: 'Samtse, Bhutan',
    } satisfies ContactInfo,
  },

  footer: {
    name: 'Nima Tharchen',
    role: 'Educator | Lecturer',
    institution: 'Samtse College of Education, Bhutan.',
    motto: 'Dedicated to learning. Committed to teaching.',
  },
};
