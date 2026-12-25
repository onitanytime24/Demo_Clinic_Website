/* ==========================================================================
   CarePulse Family Clinic & Hospital - LocalStorage Data Store & Dummy Seed
   ========================================================================== */

const STORAGE_KEYS = {
  AUTH: 'carepulse_doctor_auth',
  PATIENTS: 'carepulse_patients',
  APPOINTMENTS: 'carepulse_appointments',
  MESSAGES: 'carepulse_messages'
};

const DOCTORS_LIST = [
  {
    id: 'doc-1',
    name: 'Dr. Elena Rostova, MD',
    role: 'Chief Medical Officer & Internal Medicine',
    email: 'dr.elena@carepulse.org',
    experience: '14 Years',
    education: 'Johns Hopkins University School of Medicine',
    availability: 'Mon - Fri, 8:30 AM - 4:30 PM',
    initials: 'ER',
    color: '#0f766e'
  },
  {
    id: 'doc-2',
    name: 'Dr. Marcus Vance, MD',
    role: 'Senior Cardiologist',
    email: 'dr.marcus@carepulse.org',
    experience: '11 Years',
    education: 'Stanford University Medical Center',
    availability: 'Mon - Thu, 9:00 AM - 5:00 PM',
    initials: 'MV',
    color: '#0284c7'
  },
  {
    id: 'doc-3',
    name: 'Dr. Priya Nair, MD',
    role: 'Pediatrician & Family Care',
    email: 'dr.priya@carepulse.org',
    experience: '9 Years',
    education: 'Boston University Chobanian & Avedisian',
    availability: 'Tue - Sat, 9:00 AM - 5:30 PM',
    initials: 'PN',
    color: '#d97706'
  },
  {
    id: 'doc-4',
    name: 'Dr. Daniel Okafor, DDS',
    role: 'Lead Dental & Oral Surgeon',
    email: 'dr.daniel@carepulse.org',
    experience: '8 Years',
    education: 'University of Pennsylvania School of Dental Medicine',
    availability: 'Mon - Fri, 10:00 AM - 6:00 PM',
    initials: 'DO',
    color: '#7c3aed'
  }
];

const SERVICES_CATALOG = [
  {
    id: 'srv-1',
    name: 'General Physician Consultation',
    category: 'General Medicine',
    price: 65,
    duration: '30 mins',
    doctor: 'Dr. Elena Rostova',
    popular: true,
    description: 'Comprehensive primary care evaluation, vitals check, diagnosis, and personalized treatment plan.'
  },
  {
    id: 'srv-2',
    name: 'Annual Executive Health Checkup',
    category: 'General Medicine',
    price: 195,
    duration: '75 mins',
    doctor: 'Dr. Elena Rostova',
    popular: true,
    description: 'Full-body physical, CBC, lipid profile, liver & kidney panel, fasting glucose, and ECG.'
  },
  {
    id: 'srv-3',
    name: 'Cardiology Consultation & 12-Lead ECG',
    category: 'Cardiology',
    price: 145,
    duration: '45 mins',
    doctor: 'Dr. Marcus Vance',
    popular: true,
    description: 'Heart health assessment, blood pressure optimization, and instant 12-lead electrocardiogram.'
  },
  {
    id: 'srv-4',
    name: 'Echocardiogram (2D Doppler)',
    category: 'Cardiology',
    price: 240,
    duration: '45 mins',
    doctor: 'Dr. Marcus Vance',
    popular: false,
    description: 'Non-invasive ultrasound imaging of heart chambers, valves, and blood flow dynamics.'
  },
  {
    id: 'srv-5',
    name: 'Pediatric Well-Child & Immunization',
    category: 'Pediatrics',
    price: 75,
    duration: '30 mins',
    doctor: 'Dr. Priya Nair',
    popular: true,
    description: 'Growth tracking, developmental milestone screening, and CDC-recommended childhood vaccinations.'
  },
  {
    id: 'srv-6',
    name: 'Pediatric Urgent Sick Visit',
    category: 'Pediatrics',
    price: 85,
    duration: '25 mins',
    doctor: 'Dr. Priya Nair',
    popular: false,
    description: 'Same-day evaluation for fever, ear infections, respiratory symptoms, or pediatric rashes.'
  },
  {
    id: 'srv-7',
    name: 'Complete Blood Count & Metabolic Panel',
    category: 'Diagnostics & Lab',
    price: 55,
    duration: '15 mins',
    doctor: 'Lab & Pathology Team',
    popular: false,
    description: 'Fast turnaround hematology and metabolic blood work with digital doctor-reviewed results.'
  },
  {
    id: 'srv-8',
    name: 'Digital X-Ray (Chest / Extremities)',
    category: 'Diagnostics & Lab',
    price: 110,
    duration: '20 mins',
    doctor: 'Radiology Unit',
    popular: false,
    description: 'Low-dose high-resolution digital radiography with same-day radiologist interpretation.'
  },
  {
    id: 'srv-9',
    name: 'Dental Cleaning, Polish & Oral Exam',
    category: 'Dental Care',
    price: 95,
    duration: '45 mins',
    doctor: 'Dr. Daniel Okafor',
    popular: true,
    description: 'Ultrasonic scaling, stain removal, fluoride treatment, and digital cavity screening.'
  },
  {
    id: 'srv-10',
    name: '24/7 Urgent Care & Minor Trauma',
    category: 'Emergency & Urgent',
    price: 130,
    duration: '40 mins',
    doctor: 'On-Call ER Physician',
    popular: false,
    description: 'Immediate care for lacerations, sprains, IV hydration, nebulization, and acute stabilization.'
  }
];

const DEFAULT_PATIENTS = [
  {
    id: 'PT-1001',
    name: 'Sarah Jenkins',
    age: 34,
    gender: 'Female',
    bloodGroup: 'O+',
    phone: '(555) 234-8812',
    email: 'sarah.jenkins@example.com',
    status: 'Active',
    allergies: 'Penicillin',
    conditions: 'Mild Hypertension',
    lastVisit: '2026-12-20',
    doctor: 'Dr. Elena Rostova',
    vitals: { bp: '126/82', hr: '74 bpm', temp: '98.4°F', spo2: '99%', weight: '64 kg' },
    notes: 'Responding well to lifestyle modifications. Continue low-sodium diet and monitor BP twice weekly.',
    prescriptions: [
      { drug: 'Amlodipine 5mg', dosage: '1 tablet once daily (Morning)', duration: '30 days', date: '2026-12-20' }
    ],
    visits: [
      { date: '2026-12-20', reason: 'Blood Pressure Follow-up', diagnosis: 'Essential Hypertension (Controlled)', doctor: 'Dr. Elena Rostova' },
      { date: '2026-10-12', reason: 'Annual Physical Exam', diagnosis: 'Routine Health Maintenance', doctor: 'Dr. Elena Rostova' }
    ]
  },
  {
    id: 'PT-1002',
    name: 'Michael Chen',
    age: 52,
    gender: 'Male',
    bloodGroup: 'A+',
    phone: '(555) 391-4402',
    email: 'm.chen@example.com',
    status: 'Follow-up',
    allergies: 'None Known',
    conditions: 'Type 2 Diabetes, Dyslipidemia',
    lastVisit: '2026-12-22',
    doctor: 'Dr. Marcus Vance',
    vitals: { bp: '134/86', hr: '78 bpm', temp: '98.6°F', spo2: '98%', weight: '81 kg' },
    notes: 'HbA1c improved from 7.4% to 6.8%. Schedule repeat lipid panel in 6 weeks.',
    prescriptions: [
      { drug: 'Metformin 500mg', dosage: '1 tablet twice daily with meals', duration: '90 days', date: '2026-12-22' },
      { drug: 'Atorvastatin 20mg', dosage: '1 tablet at bedtime', duration: '90 days', date: '2026-12-22' }
    ],
    visits: [
      { date: '2026-12-22', reason: 'Cardiology & Metabolic Review', diagnosis: 'T2DM & Hyperlipidemia', doctor: 'Dr. Marcus Vance' }
    ]
  },
  {
    id: 'PT-1003',
    name: 'Aisha Patel',
    age: 7,
    gender: 'Female',
    bloodGroup: 'B+',
    phone: '(555) 872-1920',
    email: 'parent.patel@example.com',
    status: 'Active',
    allergies: 'Sulfa drugs',
    conditions: 'Seasonal Allergic Rhinitis',
    lastVisit: '2026-12-23',
    doctor: 'Dr. Priya Nair',
    vitals: { bp: '98/64', hr: '94 bpm', temp: '98.8°F', spo2: '99%', weight: '23 kg' },
    notes: 'Growth curve at 65th percentile. Flu vaccine administered cleanly.',
    prescriptions: [
      { drug: 'Cetirizine Syrup 5mg/5ml', dosage: '5ml once daily at night', duration: '14 days', date: '2026-12-23' }
    ],
    visits: [
      { date: '2026-12-23', reason: 'Well-Child Checkup & Flu Shot', diagnosis: 'Healthy Child / Allergic Rhinitis', doctor: 'Dr. Priya Nair' }
    ]
  },
  {
    id: 'PT-1004',
    name: 'Robert Morales',
    age: 61,
    gender: 'Male',
    bloodGroup: 'O-',
    phone: '(555) 604-7731',
    email: 'rmorales@example.com',
    status: 'Follow-up',
    allergies: 'Aspirin',
    conditions: 'Atrial Fibrillation, Osteoarthritis',
    lastVisit: '2026-12-18',
    doctor: 'Dr. Marcus Vance',
    vitals: { bp: '128/78', hr: '72 bpm', temp: '98.2°F', spo2: '97%', weight: '76 kg' },
    notes: 'ECG shows controlled rate. Continue anticoagulation and avoid NSAIDs.',
    prescriptions: [
      { drug: 'Apixaban 5mg', dosage: '1 tablet twice daily', duration: '30 days', date: '2026-12-18' }
    ],
    visits: [
      { date: '2026-12-18', reason: 'ECG & Arrhythmia Check', diagnosis: 'Rate-Controlled AFib', doctor: 'Dr. Marcus Vance' }
    ]
  },
  {
    id: 'PT-1005',
    name: 'Emily Carter',
    age: 28,
    gender: 'Female',
    bloodGroup: 'AB+',
    phone: '(555) 912-3304',
    email: 'emily.c@example.com',
    status: 'Discharged',
    allergies: 'None Known',
    conditions: 'Acute Bronchitis (Resolved)',
    lastVisit: '2026-12-15',
    doctor: 'Dr. Elena Rostova',
    vitals: { bp: '116/74', hr: '70 bpm', temp: '98.4°F', spo2: '99%', weight: '58 kg' },
    notes: 'Chest auscultation clear. Cough resolved.',
    prescriptions: [],
    visits: [
      { date: '2026-12-15', reason: 'Post-illness Clearance', diagnosis: 'Resolved Acute Bronchitis', doctor: 'Dr. Elena Rostova' }
    ]
  }
];

const DEFAULT_APPOINTMENTS = [
  {
    id: 'APT-201',
    patientName: 'Sarah Jenkins',
    phone: '(555) 234-8812',
    service: 'General Physician Consultation',
    doctor: 'Dr. Elena Rostova',
    date: '2026-12-26',
    time: '09:30 AM',
    status: 'Scheduled',
    notes: 'Routine BP check'
  },
  {
    id: 'APT-202',
    patientName: 'Michael Chen',
    phone: '(555) 391-4402',
    service: 'Cardiology Consultation & 12-Lead ECG',
    doctor: 'Dr. Marcus Vance',
    date: '2026-12-26',
    time: '11:00 AM',
    status: 'Scheduled',
    notes: 'Follow-up ECG'
  },
  {
    id: 'APT-203',
    patientName: 'Liam O\'Connor',
    phone: '(555) 741-5521',
    service: 'Dental Cleaning, Polish & Oral Exam',
    doctor: 'Dr. Daniel Okafor',
    date: '2026-12-25',
    time: '02:00 PM',
    status: 'Completed',
    notes: '6-month dental hygiene'
  },
  {
    id: 'APT-204',
    patientName: 'Aisha Patel',
    phone: '(555) 872-1920',
    service: 'Pediatric Well-Child & Immunization',
    doctor: 'Dr. Priya Nair',
    date: '2026-12-27',
    time: '10:15 AM',
    status: 'Pending',
    notes: 'School physical form'
  }
];

const DEFAULT_MESSAGES = [
  {
    id: 'MSG-1',
    name: 'Hannah Abbott',
    email: 'hannah.a@example.com',
    phone: '(555) 412-9088',
    subject: 'Insurance Coverage Inquiry',
    message: 'Do you accept BlueCross PPO for the Annual Executive Health Checkup?',
    date: '2026-12-24',
    read: false
  }
];

const CLINICAL_REFERENCE = {
  vitalsRanges: [
    { parameter: 'Blood Pressure (Adult)', normal: '90/60 – 120/80 mmHg', alert: '≥ 140/90 or < 90/60 mmHg' },
    { parameter: 'Heart Rate (Adult)', normal: '60 – 100 bpm', alert: '< 50 or > 110 bpm' },
    { parameter: 'Respiratory Rate', normal: '12 – 20 breaths/min', alert: '< 10 or > 24 breaths/min' },
    { parameter: 'SpO2 (Oxygen Saturation)', normal: '95% – 100%', alert: '< 92% (urgent O2 assessment)' },
    { parameter: 'Body Temperature', normal: '97.8°F – 99.1°F (36.5–37.3°C)', alert: '≥ 100.4°F (38°C) Fever' },
    { parameter: 'Fasting Blood Glucose', normal: '70 – 99 mg/dL', alert: '< 70 (Hypo) or ≥ 126 mg/dL' },
    { parameter: 'HbA1c (Non-diabetic)', normal: '< 5.7%', alert: '≥ 6.5% (Diabetes range)' }
  ],
  medications: [
    { name: 'Amoxicillin', class: 'Antibiotic (Penicillin)', adultDose: '500 mg PO every 8 hrs', notes: 'Check penicillin allergy first' },
    { name: 'Amlodipine', class: 'CCB Antihypertensive', adultDose: '5–10 mg PO once daily', notes: 'Monitor ankle edema & BP' },
    { name: 'Metformin', class: 'Biguanide', adultDose: '500–1000 mg PO BID w/ meals', notes: 'Check eGFR before prescribing' },
    { name: 'Azithromycin', class: 'Macrolide Antibiotic', adultDose: '500 mg Day 1, then 250 mg Days 2–5', notes: 'Caution in QT prolongation' },
    { name: 'Ibuprofen', class: 'NSAID Analgesic', adultDose: '400–600 mg PO q6–8h PRN', notes: 'Avoid in CKD, GI ulcer, or Aspirin allergy' },
    { name: 'Albuterol Inhaler', class: 'SABA Bronchodilator', adultDose: '2 puffs q4–6h PRN', notes: 'Acute bronchospasm / asthma rescue' }
  ]
};

const ClinicStore = {
  init() {
    if (!localStorage.getItem(STORAGE_KEYS.PATIENTS)) {
      localStorage.setItem(STORAGE_KEYS.PATIENTS, JSON.stringify(DEFAULT_PATIENTS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.APPOINTMENTS)) {
      localStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify(DEFAULT_APPOINTMENTS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.MESSAGES)) {
      localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(DEFAULT_MESSAGES));
    }
  },

  // Auth
  login(email, password) {
    const validAccounts = [
      { email: 'dr.elena@carepulse.org', pass: 'doctor123', name: 'Dr. Elena Rostova, MD', role: 'Chief Medical Officer' },
      { email: 'dr.marcus@carepulse.org', pass: 'doctor123', name: 'Dr. Marcus Vance, MD', role: 'Senior Cardiologist' },
      { email: 'admin@carepulse.org', pass: 'admin123', name: 'Dr. Elena Rostova, MD', role: 'Clinic Admin' }
    ];
    const match = validAccounts.find(
      (a) => a.email.toLowerCase() === email.trim().toLowerCase() && a.pass === password
    );
    if (match) {
      const session = { email: match.email, name: match.name, role: match.role, loggedInAt: new Date().toISOString() };
      localStorage.setItem(STORAGE_KEYS.AUTH, JSON.stringify(session));
      return { ok: true, user: session };
    }
    return { ok: false, error: 'Invalid doctor email or password.' };
  },

  logout() {
    localStorage.removeItem(STORAGE_KEYS.AUTH);
  },

  getAuth() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.AUTH));
    } catch {
      return null;
    }
  },

  // Patients
  getPatients() {
    this.init();
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.PATIENTS)) || [];
  },

  savePatients(list) {
    localStorage.setItem(STORAGE_KEYS.PATIENTS, JSON.stringify(list));
  },

  addPatient(patient) {
    const list = this.getPatients();
    const nextNum = 1001 + list.length + Math.floor(Math.random() * 50);
    const newPatient = {
      id: patient.id || `PT-${nextNum}`,
      ...patient,
      vitals: patient.vitals || { bp: '120/80', hr: '72 bpm', temp: '98.6°F', spo2: '99%', weight: '70 kg' },
      prescriptions: patient.prescriptions || [],
      visits: patient.visits || [
        {
          date: patient.lastVisit || new Date().toISOString().slice(0, 10),
          reason: 'Initial Registration',
          diagnosis: patient.conditions || 'General Evaluation',
          doctor: patient.doctor || 'Dr. Elena Rostova'
        }
      ]
    };
    list.unshift(newPatient);
    this.savePatients(list);
    return newPatient;
  },

  updatePatient(id, updates) {
    const list = this.getPatients();
    const idx = list.findIndex((p) => p.id === id);
    if (idx !== -1) {
      list[idx] = { ...list[idx], ...updates };
      this.savePatients(list);
      return list[idx];
    }
    return null;
  },

  deletePatient(id) {
    const list = this.getPatients().filter((p) => p.id !== id);
    this.savePatients(list);
  },

  // Appointments
  getAppointments() {
    this.init();
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.APPOINTMENTS)) || [];
  },

  saveAppointments(list) {
    localStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify(list));
  },

  addAppointment(apt) {
    const list = this.getAppointments();
    const newApt = {
      id: `APT-${201 + list.length + Math.floor(Math.random() * 50)}`,
      status: 'Scheduled',
      ...apt
    };
    list.unshift(newApt);
    this.saveAppointments(list);
    return newApt;
  },

  updateAppointmentStatus(id, status) {
    const list = this.getAppointments();
    const idx = list.findIndex((a) => a.id === id);
    if (idx !== -1) {
      list[idx].status = status;
      this.saveAppointments(list);
    }
  },

  // Messages
  getMessages() {
    this.init();
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.MESSAGES)) || [];
  },

  addMessage(msg) {
    const list = this.getMessages();
    list.unshift({
      id: `MSG-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
      read: false,
      ...msg
    });
    localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(list));
  },

  resetDemoData() {
    localStorage.setItem(STORAGE_KEYS.PATIENTS, JSON.stringify(DEFAULT_PATIENTS));
    localStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify(DEFAULT_APPOINTMENTS));
    localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(DEFAULT_MESSAGES));
  }
};

ClinicStore.init();
