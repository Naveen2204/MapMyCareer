// Student Career Guidance & Mentorship Portal
// Main Application JavaScript

class CareerPortalApp {
    constructor() {
        this.currentUser = null;
        this.currentRoute = 'home';
        this.initializeData();
        this.setupEventListeners();
        this.checkAuthentication();
        this.renderNavigation();
        this.router();
    }

    // Initialize application data
    initializeData() {
        // Exams (IDs 1 - 34)
        this.exams = [
            {
                id: '1',
                name: 'JEE Main',
                category: 'Engineering',
                eligibility: '12th Pass with PCM (Physics, Chemistry, Mathematics)',
                examDate: '2025-04-01',
                syllabus: 'Physics: Mechanics, Thermodynamics, Electrodynamics, Optics, Modern Physics. Chemistry: Physical, Organic, Inorganic Chemistry. Mathematics: Algebra, Calculus, Coordinate Geometry, Trigonometry, Vectors, 3D Geometry',
                examPattern: '3 sections (Physics, Chemistry, Maths), 75 questions total, 300 marks, 3 hours, MCQs and numerical questions',
                officialLink: 'https://jeemain.nta.nic.in'
            },
            {
                id: '2',
                name: 'NEET UG',
                category: 'Medical',
                eligibility: '12th Pass with PCB (Physics, Chemistry, Biology)',
                examDate: '2025-05-05',
                syllabus: 'Physics: Mechanics, Thermodynamics, Electrodynamics, Optics. Chemistry: Physical, Organic, Inorganic Chemistry. Biology: Botany and Zoology (NCERT 11th and 12th)',
                examPattern: '3 sections (Physics, Chemistry, Biology), 180 questions, 720 marks, 3 hours, MCQs',
                officialLink: 'https://neet.nta.nic.in'
            },
            {
                id: '3',
                name: 'UPSC Civil Services Exam (CSE)',
                category: 'Civil Services',
                eligibility: 'Bachelor\'s Degree in any discipline',
                examDate: '2025-06-02',
                syllabus: 'Prelims: GS Paper I (Indian Polity, Economy, History, Geography, Environment, Science & Tech), GS Paper II (CSAT). Mains: Essay, GS Papers 1-4, Optional Subject, Language Papers. Interview',
                examPattern: 'Prelims: 2 papers (objective), Mains: 9 papers (descriptive), Interview',
                officialLink: 'https://upsc.gov.in'
            },
            {
                id: '4',
                name: 'RRB NTPC',
                category: 'Railway',
                eligibility: '12th Pass or Graduate (depending on post)',
                examDate: '2025-09-10',
                syllabus: 'General Awareness, Mathematics, General Intelligence & Reasoning',
                examPattern: 'Stage 1 CBT, Stage 2 CBT, Typing/Skill Test (if applicable), Document Verification',
                officialLink: 'https://indianrailways.gov.in'
            },
            {
                id: '5',
                name: 'RRB Group D',
                category: 'Railway',
                eligibility: '10th Pass or ITI equivalent',
                examDate: '2025-10-15',
                syllabus: 'Mathematics, General Science, Reasoning, General Awareness',
                examPattern: 'Single CBT + Physical Efficiency Test (PET) + Document Verification',
                officialLink: 'https://indianrailways.gov.in'
            },
            {
                id: '6',
                name: 'IBPS PO',
                category: 'Banking',
                eligibility: 'Graduate in any discipline',
                examDate: '2025-08-01',
                syllabus: 'English, Quantitative Aptitude, Reasoning, General Awareness, Computer Knowledge',
                examPattern: 'Prelims + Mains + Interview',
                officialLink: 'https://www.ibps.in'
            },
            {
                id: '7',
                name: 'SBI Clerk',
                category: 'Banking',
                eligibility: 'Graduate in any discipline',
                examDate: '2025-07-15',
                syllabus: 'English Language, Quantitative Aptitude, Reasoning Ability',
                examPattern: 'Prelims + Mains',
                officialLink: 'https://www.sbi.co.in'
            },
            {
                id: '8',
                name: 'NDA (National Defence Academy)',
                category: 'Defense',
                eligibility: '12th Pass with PCM (for Air Force & Navy)',
                examDate: '2025-04-21',
                syllabus: 'Mathematics and General Ability Test (English, GK, Science, History, Geography)',
                examPattern: 'Written Exam + SSB Interview + Medical Test',
                officialLink: 'https://www.upsc.gov.in'
            },
            {
                id: '9',
                name: 'CDS (Combined Defence Services)',
                category: 'Defense',
                eligibility: 'Graduate in any discipline',
                examDate: '2025-11-05',
                syllabus: 'English, General Knowledge, Elementary Mathematics',
                examPattern: 'Written Exam + SSB Interview + Medical Test',
                officialLink: 'https://www.upsc.gov.in'
            },
            {
                id: '10',
                name: 'SSC CGL',
                category: 'Staff Selection Commission',
                eligibility: 'Bachelor’s Degree in any discipline',
                examDate: '2025-07-01',
                syllabus: 'Quantitative Aptitude, General Awareness, English, Reasoning',
                examPattern: 'Tier 1 & 2 (Objective) + Document Verification',
                officialLink: 'https://ssc.gov.in'
            },
            {
                id: '11',
                name: 'SSC CHSL',
                category: 'Staff Selection Commission',
                eligibility: '12th Pass from any recognized board',
                examDate: '2025-08-10',
                syllabus: 'General Awareness, Quantitative Aptitude, English, Reasoning',
                examPattern: 'Tier 1 (Online) + Tier 2 (Descriptive/Typing)',
                officialLink: 'https://ssc.gov.in'
            },
            {
                id: '12',
                name: 'CTET (Central Teacher Eligibility Test)',
                category: 'Teaching',
                eligibility: 'B.Ed or D.El.Ed qualification required',
                examDate: '2025-12-01',
                syllabus: 'Child Development & Pedagogy, Language I & II, Mathematics, Environmental Studies',
                examPattern: 'Paper 1 & 2 (MCQ format)',
                officialLink: 'https://ctet.nic.in'
            },
            {
                id: '13',
                name: 'CAPF (Assistant Commandant)',
                category: 'Defense',
                eligibility: 'Bachelor’s Degree in any discipline',
                examDate: '2025-08-20',
                syllabus: 'General Ability, Intelligence, Essay, Comprehension, General Studies',
                examPattern: 'Written Exam + Physical Test + Interview',
                officialLink: 'https://upsc.gov.in'
            },
            {
                id: '14',
                name: 'KPSC (State Civil Services)',
                category: 'State Government',
                eligibility: 'Bachelor’s Degree in any discipline',
                examDate: '2025-06-25',
                syllabus: 'General Studies, Aptitude, Optional Subject',
                examPattern: 'Prelims + Mains + Interview',
                officialLink: 'https://kpsc.kar.nic.in'
            },
            {
                id: '15',
                name: 'RBI Grade B',
                category: 'Banking',
                eligibility: 'Graduate in any discipline with minimum 60% marks',
                examDate: '2025-09-15',
                syllabus: 'Economics, Finance, English Writing, General Awareness',
                examPattern: 'Prelims + Mains + Interview',
                officialLink: 'https://rbi.org.in'
            },
            {
                id: '16',
                name: 'LIC AAO (Assistant Administrative Officer)',
                category: 'Insurance',
                eligibility: 'Graduate in any discipline',
                examDate: '2025-07-30',
                syllabus: 'Quantitative Aptitude, Reasoning, GK, English, Insurance Awareness',
                examPattern: 'Prelims + Mains + Interview',
                officialLink: 'https://licindia.in'
            },
            {
                id: '17',
                name: 'ESIC UDC (Upper Division Clerk)',
                category: 'Insurance',
                eligibility: 'Graduate with working knowledge of computers',
                examDate: '2025-10-10',
                syllabus: 'Reasoning, General Awareness, English, Quantitative Aptitude',
                examPattern: 'Prelims + Mains + Skill Test',
                officialLink: 'https://www.esic.gov.in'
            },
            {
                id: '18',
                name: 'FCI Manager / Assistant Grade',
                category: 'Public Sector',
                eligibility: 'Graduate in any discipline',
                examDate: '2025-05-25',
                syllabus: 'Quantitative Aptitude, English, Reasoning, General Studies, Management',
                examPattern: 'Phase 1 & 2 CBT + Interview',
                officialLink: 'https://fci.gov.in'
            },
            {
                id: '19',
                name: 'ISRO Scientist/Engineer',
                category: 'PSU',
                eligibility: 'B.E./B.Tech in relevant discipline with minimum 65% marks',
                examDate: '2025-04-18',
                syllabus: 'Engineering core subjects, Aptitude, Reasoning',
                examPattern: 'Written Test + Interview',
                officialLink: 'https://isro.gov.in'
            },
            {
                id: '20',
                name: 'DRDO Scientist B',
                category: 'PSU',
                eligibility: 'Engineering Graduate with valid GATE score',
                examDate: '2025-08-05',
                syllabus: 'Engineering subjects, General Awareness, Reasoning',
                examPattern: 'Written Test + Interview',
                officialLink: 'https://drdo.gov.in'
            },
            {
                id: '21',
                name: 'BARC OCES/DGFS',
                category: 'Research & PSU',
                eligibility: 'Engineering Graduate or Science Postgraduate',
                examDate: '2025-03-15',
                syllabus: 'Core subject knowledge + Aptitude',
                examPattern: 'Online Exam + Interview',
                officialLink: 'https://barc.gov.in'
            },
            {
                id: '22',
                name: 'NABARD Grade A (Assistant Manager)',
                category: 'Agriculture & Rural Development',
                eligibility: 'Graduate in Agriculture, Economics, or related discipline',
                examDate: '2025-09-10',
                syllabus: 'Economic & Social Issues, Agriculture, Reasoning, English',
                examPattern: 'Prelims + Mains + Interview',
                officialLink: 'https://nabard.org'
            },
            {
                id: '23',
                name: 'SEBI Grade A Officer',
                category: 'Finance & Regulatory',
                eligibility: 'Graduate in Finance, Law, or Engineering',
                examDate: '2025-07-01',
                syllabus: 'Finance, Economics, English, Quant, Reasoning',
                examPattern: 'Prelims + Mains + Interview',
                officialLink: 'https://sebi.gov.in'
            },
            {
                id: '24',
                name: 'Indian Coast Guard (Assistant Commandant)',
                category: 'Defense',
                eligibility: 'Graduate or B.Tech depending on branch',
                examDate: '2025-05-12',
                syllabus: 'Maths, Science, General Awareness, Reasoning, English',
                examPattern: 'Written Exam + Interview + Physical Test',
                officialLink: 'https://joinindiancoastguard.cdac.in'
            },
            {
                id: '25',
                name: 'Indian Forest Service (IFS)',
                category: 'Environment & Civil Services',
                eligibility: 'Graduate in Agriculture, Forestry, or Science',
                examDate: '2025-06-02',
                syllabus: 'Prelims (same as UPSC CSE) + Mains (Optional Science Subjects)',
                examPattern: 'Prelims + Mains + Interview',
                officialLink: 'https://upsc.gov.in'
            },
            {
                id: '26',
                name: 'UPPSC (Uttar Pradesh PSC)',
                category: 'State Government',
                eligibility: 'Graduate in any discipline',
                examDate: '2025-07-05',
                syllabus: 'General Studies, Aptitude, Optional Subject',
                examPattern: 'Prelims + Mains + Interview',
                officialLink: 'https://uppsc.up.nic.in'
            },
            {
                id: '27',
                name: 'TNPSC Group 1',
                category: 'State Government',
                eligibility: 'Graduate in any discipline',
                examDate: '2025-06-10',
                syllabus: 'General Studies, Aptitude, Tamil Language',
                examPattern: 'Prelims + Mains + Interview',
                officialLink: 'https://tnpsc.gov.in'
            },
            {
                id: '28',
                name: 'MPSC Rajyaseva',
                category: 'State Government',
                eligibility: 'Graduate in any discipline',
                examDate: '2025-07-12',
                syllabus: 'General Studies, Current Affairs, Aptitude, Marathi Language',
                examPattern: 'Prelims + Mains + Interview',
                officialLink: 'https://mpsc.gov.in'
            },
            {
                id: '29',
                name: 'SSC JE (Junior Engineer)',
                category: 'Engineering',
                eligibility: 'Diploma/B.E./B.Tech in Civil, Electrical, Mechanical',
                examDate: '2025-09-02',
                syllabus: 'Technical Subject, Reasoning, General Awareness',
                examPattern: 'Paper I (Objective) + Paper II (Descriptive)',
                officialLink: 'https://ssc.gov.in'
            },
            {
                id: '30',
                name: 'Indian Statistical Service (ISS)',
                category: 'Statistics & Research',
                eligibility: 'Bachelor’s Degree in Statistics/Mathematics',
                examDate: '2025-06-15',
                syllabus: 'Statistics I-IV, General Studies, English',
                examPattern: 'Written Test + Interview',
                officialLink: 'https://upsc.gov.in'
            },
            {
                id: '31',
                name: 'Indian Economic Service (IES)',
                category: 'Economics & Policy',
                eligibility: 'Postgraduate in Economics/Applied Economics/Business Economics',
                examDate: '2025-06-20',
                syllabus: 'General Studies, English, Economics Papers I–IV',
                examPattern: 'Written Test + Interview',
                officialLink: 'https://upsc.gov.in'
            },
            {
                id: '32',
                name: 'NIC Scientist B',
                category: 'Information Technology',
                eligibility: 'B.E./B.Tech/MCA in Computer Science or related field',
                examDate: '2025-08-25',
                syllabus: 'Technical IT Subjects, Reasoning, Aptitude, General Awareness',
                examPattern: 'Written Test + Interview',
                officialLink: 'https://nic.in'
            },
            {
                id: '33',
                name: 'Coal India Management Trainee (CIL MT)',
                category: 'PSU',
                eligibility: 'Engineering Graduate or MBA with GATE/CBT',
                examDate: '2025-09-05',
                syllabus: 'Technical Discipline, Aptitude, General Knowledge',
                examPattern: 'Online CBT + Interview',
                officialLink: 'https://coalindia.in'
            },
            {
                id: '34',
                name: 'BEL Probationary Engineer',
                category: 'PSU',
                eligibility: 'B.E./B.Tech in relevant branch',
                examDate: '2025-10-02',
                syllabus: 'Engineering Discipline, Reasoning, English, GK',
                examPattern: 'Written Test + Interview',
                officialLink: 'https://bel-india.in'
            }
        ];

        // Sample users (passwords updated to follow 6-8 char rule)
        this.users = [
            {
                id: '1',
                email: 'admin@portal.com',
                password: 'Admin123', // 8 chars
                name: 'Admin User',
                role: 'admin',
                educationLevel: 'PG',
                savedRecommendations: [],
                bookmarkedExams: []
            },
            {
                id: '2',
                email: 'student@example.com',
                password: 'Stud123', // 7 chars
                name: 'John Doe',
                role: 'user',
                educationLevel: '12th',
                savedRecommendations: [],
                bookmarkedExams: []
            }
        ];

        // Recommendations data
        this.recommendations = {
            '10th': [
                {
                    title: 'Science Stream (PCM)',
                    interests: ['Mathematics', 'Physics', 'Technology'],
                    description: 'Physics, Chemistry, Mathematics stream for students interested in engineering and technology',
                    careerScope: 'Engineering (B.Tech), Architecture, Pure Sciences, Research',
                    requiredSkills: ['Analytical thinking', 'Problem-solving', 'Mathematical aptitude'],
                    relevantExams: ['JEE Main', 'JEE Advanced', 'BITSAT', 'State Engineering Entrance Exams']
                },
                {
                    title: 'Science Stream (PCB)',
                    interests: ['Biology', 'Healthcare', 'Medicine'],
                    description: 'Physics, Chemistry, Biology stream for medical and life sciences aspirants',
                    careerScope: 'Medical (MBBS, BDS), Biotechnology, Pharmacy, Nursing, Life Sciences',
                    requiredSkills: ['Scientific temperament', 'Memorization', 'Attention to detail'],
                    relevantExams: ['NEET UG', 'AIIMS', 'JIPMER']
                },
                {
                    title: 'Commerce Stream',
                    interests: ['Business', 'Economics', 'Accounting'],
                    description: 'Commerce stream with subjects like Accountancy, Business Studies, Economics',
                    careerScope: 'CA, CS, CMA, B.Com, BBA, Economics, Finance',
                    requiredSkills: ['Numerical ability', 'Business acumen', 'Analytical skills'],
                    relevantExams: ['CA Foundation', 'CS Foundation', 'CLAT (Law)']
                },
                {
                    title: 'Arts/Humanities Stream',
                    interests: ['Literature', 'History', 'Social Sciences'],
                    description: 'Humanities stream with subjects like History, Political Science, Sociology, Psychology',
                    careerScope: 'BA, Journalism, Law, Social Work, Civil Services, Teaching',
                    requiredSkills: ['Communication', 'Critical thinking', 'Writing skills'],
                    relevantExams: ['CLAT', 'UPSC CSE', 'University Entrance Exams']
                }
            ],
            '12th': [
                {
                    title: 'B.Tech Computer Science',
                    interests: ['Technology', 'Programming', 'Mathematics'],
                    description: 'Undergraduate engineering degree specializing in computer science and software',
                    careerScope: 'Software Developer, Data Scientist, AI/ML Engineer, Web Developer, System Architect',
                    requiredSkills: ['Programming', 'Logical thinking', 'Problem-solving'],
                    relevantExams: ['JEE Main', 'State Entrance Exams']
                },
                {
                    title: 'MBBS',
                    interests: ['Medicine', 'Healthcare', 'Biology'],
                    description: 'Bachelor of Medicine and Bachelor of Surgery - professional medical degree',
                    careerScope: 'Doctor, Surgeon, Medical Researcher, Healthcare Administrator',
                    requiredSkills: ['Medical knowledge', 'Empathy', 'Decision-making'],
                    relevantExams: ['NEET UG']
                },
                {
                    title: 'BBA (Bachelor of Business Administration)',
                    interests: ['Business', 'Management', 'Entrepreneurship'],
                    description: 'Undergraduate business degree focusing on management principles',
                    careerScope: 'Business Manager, Marketing Professional, HR Manager, Entrepreneur',
                    requiredSkills: ['Leadership', 'Communication', 'Strategic thinking'],
                    relevantExams: ['University Entrance Exams', 'IPM']
                }
            ],
            'UG': [
                {
                    title: 'MBA',
                    interests: ['Business', 'Management', 'Leadership'],
                    description: 'Master of Business Administration - advanced management degree',
                    careerScope: 'Senior Manager, Business Consultant, Product Manager, Entrepreneur',
                    requiredSkills: ['Leadership', 'Strategic thinking', 'Business acumen'],
                    relevantExams: ['CAT', 'XAT', 'GMAT', 'MAT']
                },
                {
                    title: 'M.Tech',
                    interests: ['Technology', 'Research', 'Specialization'],
                    description: 'Master of Technology in specialized engineering fields',
                    careerScope: 'Senior Engineer, Research Scientist, Technical Lead, Professor',
                    requiredSkills: ['Technical expertise', 'Research abilities', 'Innovation'],
                    relevantExams: ['GATE']
                }
            ],
            // Government Jobs as part of recommendations
            'Government Jobs': [
                {
                    title: 'Indian Railways (RRB Exams)',
                    interests: ['Engineering', 'Mechanical', 'Administration'],
                    description: 'Railway Recruitment Boards (RRBs) conduct various exams for technical and non-technical positions in Indian Railways.',
                    careerScope: 'Junior Engineer, Loco Pilot, Station Master, Clerk, Technician, Group D Staff',
                    requiredSkills: ['Technical knowledge', 'Discipline', 'Problem-solving', 'Safety awareness'],
                    relevantExams: ['RRB NTPC', 'RRB JE', 'RRB Group D', 'RPF Constable']
                },
                {
                    title: 'Banking Sector',
                    interests: ['Finance', 'Mathematics', 'Business'],
                    description: 'Public Sector Banks offer stable and well-paying career options through exams conducted by IBPS and SBI.',
                    careerScope: 'Probationary Officer (PO), Clerk, Specialist Officer, Manager',
                    requiredSkills: ['Numerical ability', 'Reasoning', 'Communication', 'Customer Service'],
                    relevantExams: ['IBPS PO', 'IBPS Clerk', 'SBI PO', 'SBI Clerk']
                },
                {
                    title: 'Defense Services',
                    interests: ['Discipline', 'Leadership', 'Physical Fitness'],
                    description: 'Join Indian Army, Navy, or Air Force through various national-level exams.',
                    careerScope: 'Officer, Soldier, Technical Branch, Pilot, Naval Officer',
                    requiredSkills: ['Leadership', 'Teamwork', 'Courage', 'Strategic Thinking'],
                    relevantExams: ['NDA', 'CDS', 'AFCAT', 'INET']
                },
                {
                    title: 'Public Sector Units (PSUs)',
                    interests: ['Engineering', 'Research', 'Technology'],
                    description: 'Government-owned corporations offer engineering and management roles through GATE or direct exams.',
                    careerScope: 'Engineer, Scientist, Manager, Executive',
                    requiredSkills: ['Technical expertise', 'Analytical skills', 'Project management'],
                    relevantExams: ['GATE (for PSUs)', 'ISRO', 'DRDO', 'BARC']
                },
                {
                    title: 'Staff Selection Commission (SSC)',
                    interests: ['Administration', 'Clerical Work', 'Government Service'],
                    description: 'SSC conducts multiple exams for central government ministries and departments.',
                    careerScope: 'Assistant, Clerk, Inspector, Income Tax Officer, CBI Officer',
                    requiredSkills: ['Quantitative aptitude', 'Reasoning', 'General awareness', 'Typing'],
                    relevantExams: ['SSC CGL', 'SSC CHSL', 'SSC MTS', 'SSC JE']
                },
                {
                    title: 'Teaching and Education (CTET/UGC NET)',
                    interests: ['Teaching', 'Education', 'Research'],
                    description: 'For those passionate about education, teaching in schools or universities is a respected profession.',
                    careerScope: 'School Teacher, Lecturer, Assistant Professor, Education Officer',
                    requiredSkills: ['Communication', 'Subject expertise', 'Patience', 'Mentoring'],
                    relevantExams: ['CTET', 'UPTET', 'UGC NET', 'State TET']
                },
                {
                    title: 'Police and Paramilitary Forces',
                    interests: ['Public Service', 'Law Enforcement', 'Discipline'],
                    description: 'Law enforcement and paramilitary organizations recruit through SSC, UPSC, and state-level exams.',
                    careerScope: 'Sub-Inspector, Assistant Commandant, Constable, Intelligence Officer',
                    requiredSkills: ['Fitness', 'Decision making', 'Discipline', 'Crisis management'],
                    relevantExams: ['SSC CPO', 'CAPF AC', 'State Police Exams']
                },
                {
                    title: 'Indian Post and Other Clerical Jobs',
                    interests: ['Administration', 'Public Service'],
                    description: 'Postal and clerical jobs provide stable government careers with administrative responsibilities.',
                    careerScope: 'Postal Assistant, Sorting Assistant, MTS, Clerk, Administrative Officer',
                    requiredSkills: ['Organization', 'Typing', 'Basic computer knowledge'],
                    relevantExams: ['India Post GDS', 'SSC CHSL', 'Postal Department Exams']
                },
                {
                    title: 'State Government Jobs',
                    interests: ['Local Governance', 'Administration'],
                    description: 'Each state conducts recruitment exams for various administrative and clerical positions.',
                    careerScope: 'State Civil Services Officer, Panchayat Officer, Clerk, Assistant',
                    requiredSkills: ['Public administration', 'Communication', 'Analytical ability'],
                    relevantExams: ['KPSC', 'TNPSC', 'MPSC', 'UPPSC']
                },
                {
                    title: 'Judiciary and Legal Services',
                    interests: ['Law', 'Justice', 'Legal Studies'],
                    description: 'Law graduates can join the judiciary or legal departments through competitive exams.',
                    careerScope: 'Civil Judge, Legal Advisor, Public Prosecutor, Judicial Magistrate',
                    requiredSkills: ['Legal knowledge', 'Critical thinking', 'Decision making'],
                    relevantExams: ['Judicial Services Exam', 'CLAT PG', 'Law Officer Exams']
                }
            ]
        };

        // Chat is intentionally removed from the app (no chatHistory, no chatbotResponses).
        // Current recommendation state
        this.recommendationState = {
            step: 1,
            educationLevel: null,
            interests: [],
            results: []
        };
    }

    // Setup event listeners
    setupEventListeners() {
        // Hash change for routing
        window.addEventListener('hashchange', () => this.router());

        // Initialize icons
        setTimeout(() => {
            if (window.lucide) {
                lucide.createIcons();
            }
        }, 100);
    }

    // Check authentication (placeholder - demo only)
    checkAuthentication() {
        // In a production app, you'd check localStorage/session or call backend
        // For this demo we keep the user logged out initially
    }

    // Simple router
    router() {
        const hash = window.location.hash.slice(1) || 'home';
        this.currentRoute = hash;
        this.renderPage();
    }

    // Navigate to a route
    navigate(route) {
        window.location.hash = route;
    }

    // Render navigation
    renderNavigation() {
        const navMenu = document.getElementById('nav-menu');

        if (!this.currentUser) {
            // Public navigation
            navMenu.innerHTML = `
                <div class="nav-link" onclick="app.navigate('home')">Home</div>
                <div class="nav-link" onclick="app.navigate('login')">Login</div>
                <button class="btn btn--primary btn--sm" onclick="app.navigate('register')">Get Started</button>
            `;
        } else {
            // Authenticated navigation
            const adminLink = this.currentUser.role === 'admin' ?
                '<div class="nav-link" onclick="app.navigate(\'admin\')" data-lucide="settings"></div>' : '';

            navMenu.innerHTML = `
                <div class="nav-link" onclick="app.navigate('dashboard')">Dashboard</div>
                <div class="nav-link" onclick="app.navigate('recommendations')">Career Guidance</div>
                <div class="nav-link" onclick="app.navigate('exams')">Government Exams</div>
                <div class="nav-link" onclick="app.navigate('profile')">Profile</div>
                ${adminLink}
                <div class="nav-link" onclick="app.logout()">Logout</div>
            `;
        }

        // Update active nav link
        setTimeout(() => {
            const navLinks = navMenu.querySelectorAll('.nav-link');
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.textContent.toLowerCase().includes(this.currentRoute) ||
                    (this.currentRoute === 'home' && link.textContent === 'Home') ||
                    (this.currentRoute === 'dashboard' && link.textContent === 'Dashboard')) {
                    link.classList.add('active');
                }
            });

            if (window.lucide) {
                lucide.createIcons();
            }
        }, 50);
    }

    // Render pages
    renderPage() {
        const mainContent = document.getElementById('main-content');

        switch (this.currentRoute) {
            case 'home':
                this.renderHomePage(mainContent);
                break;
            case 'login':
                this.renderLoginPage(mainContent);
                break;
            case 'register':
                this.renderRegisterPage(mainContent);
                break;
            case 'dashboard':
                this.requireAuth(() => this.renderDashboard(mainContent));
                break;
            case 'recommendations':
                this.requireAuth(() => this.renderRecommendations(mainContent));
                break;
            case 'exams':
                this.requireAuth(() => this.renderExams(mainContent));
                break;
            case 'profile':
                this.requireAuth(() => this.renderProfile(mainContent));
                break;
            case 'admin':
                this.requireAdmin(() => this.renderAdmin(mainContent));
                break;
            default:
                this.renderHomePage(mainContent);
        }

        // Re-initialize icons after content change
        setTimeout(() => {
            if (window.lucide) {
                lucide.createIcons();
            }
        }, 100);
    }

    requireAuth(callback) {
        if (!this.currentUser) {
            this.navigate('login');
            return;
        }
        callback();
    }

    requireAdmin(callback) {
        if (!this.currentUser || this.currentUser.role !== 'admin') {
            this.navigate('dashboard');
            this.showToast('Access denied. Admin privileges required.', 'error');
            return;
        }
        callback();
    }

    // Render home page
    renderHomePage(container) {
        container.innerHTML = `
            <section class="hero">
                <div class="container">
                    <div class="hero-content">
                        <h1 class="hero-title">Your Future Starts Here</h1>
                        <p class="hero-subtitle">Get personalized career guidance, explore government exams, and plan your next steps.</p>
                        <div class="hero-actions">
                            <button class="btn hero-btn hero-btn--primary" onclick="app.navigate('register')">Get Started</button>
                            <button class="btn hero-btn hero-btn--secondary" onclick="app.navigate('login')">Login</button>
                        </div>
                    </div>
                </div>
            </section>

            <section class="features">
                <div class="container">
                    <div class="text-center">
                        <h2>Why Choose MapMyCareer</h2>
                        <p>Comprehensive guidance for every step of your academic and career journey</p>
                    </div>
                    <div class="features-grid">
                        <div class="feature-card">
                            <div class="feature-icon"><i data-lucide="compass" style="width: 32px; height: 32px;"></i></div>
                            <h3 class="feature-title">Personalized Career Guidance</h3>
                            <p>Get tailored recommendations based on your education level, interests, and career aspirations.</p>
                        </div>
                        <div class="feature-card">
                            <div class="feature-icon"><i data-lucide="book-open" style="width: 32px; height: 32px;"></i></div>
                            <h3 class="feature-title">Government Exam Resources</h3>
                            <p>Comprehensive information about government exams, eligibility, syllabus, and preparation tips.</p>
                        </div>
                        <div class="feature-card">
                            <div class="feature-icon"><i data-lucide="briefcase" style="width: 32px; height: 32px;"></i></div>
                            <h3 class="feature-title">Career Opportunities</h3>
                            <p>Explore career paths across sectors: Engineering, Medical, Banking, Defense, PSU and more.</p>
                        </div>
                    </div>
                </div>
            </section>
        `;
    }

    // Render login page
    renderLoginPage(container) {
        container.innerHTML = `
            <section class="dashboard">
                <div class="container">
                    <div class="card" style="max-width: 400px; margin: 0 auto;">
                        <div class="card__body">
                            <div class="text-center mb-16">
                                <h2>Welcome Back</h2>
                                <p>Sign in to your account</p>
                            </div>
                            <form id="login-form">
                                <div class="form-group">
                                    <label class="form-label">Email</label>
                                    <input type="email" class="form-control" id="login-email" required>
                                </div>
                                <div class="form-group">
                                    <label class="form-label">Password</label>
                                    <input type="password" class="form-control" id="login-password" required>
                                    <small style="display:block;margin-top:6px;color:var(--color-text-secondary)">Password must be 6-8 characters.</small>
                                </div>
                                <button type="submit" class="btn btn--primary btn--full-width">Sign In</button>
                            </form>
                            <div class="text-center mt-16">
                                <p>Don't have an account? <a href="#register">Sign up here</a></p>
                                <div class="mt-16">
                                    <p style="font-size: 12px; color: var(--color-text-secondary);">Demo Credentials:</p>
                                    <p style="font-size: 12px; color: var(--color-text-secondary);">Admin: admin@portal.com / Admin123</p>
                                    <p style="font-size: 12px; color: var(--color-text-secondary);">Student: student@example.com / Stud123</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        `;

        // Setup login form
        const loginForm = document.getElementById('login-form');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleLogin();
            });
        }
    }

    // Render register page
    renderRegisterPage(container) {
        container.innerHTML = `
            <section class="dashboard">
                <div class="container">
                    <div class="card" style="max-width: 400px; margin: 0 auto;">
                        <div class="card__body">
                            <div class="text-center mb-16">
                                <h2>Create Account</h2>
                                <p>Join our career guidance community</p>
                            </div>
                            <form id="register-form">
                                <div class="form-group">
                                    <label class="form-label">Full Name</label>
                                    <input type="text" class="form-control" id="register-name" required>
                                </div>
                                <div class="form-group">
                                    <label class="form-label">Email</label>
                                    <input type="email" class="form-control" id="register-email" required>
                                </div>
                                <div class="form-group">
                                    <label class="form-label">Password</label>
                                    <input type="password" class="form-control" id="register-password" required>
                                    <small style="display:block;margin-top:6px;color:var(--color-text-secondary)">Password must be 6-8 characters.</small>
                                </div>
                                <div class="form-group">
                                    <label class="form-label">Education Level</label>
                                    <select class="form-control" id="register-education" required>
                                        <option value="">Select your education level</option>
                                        <option value="10th">10th Standard</option>
                                        <option value="12th">12th Standard</option>
                                        <option value="UG">Undergraduate</option>
                                        
                                    </select>
                                </div>
                                <button type="submit" class="btn btn--primary btn--full-width">Create Account</button>
                            </form>
                            <div class="text-center mt-16">
                                <p>Already have an account? <a href="#login">Sign in here</a></p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        `;

        // Setup register form
        const registerForm = document.getElementById('register-form');
        if (registerForm) {
            registerForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleRegister();
            });
        }
    }

    // Render dashboard
    renderDashboard(container) {
        const savedRecommendations = this.currentUser.savedRecommendations || [];
        const bookmarkedExams = this.currentUser.bookmarkedExams || [];

        container.innerHTML = `
            <section class="dashboard">
                <div class="container">
                    <div class="dashboard-header">
                        <h1 class="welcome-message">Welcome back, ${this.currentUser.name}!</h1>
                        <p>Ready to explore your career path today?</p>
                    </div>

                    <div class="stats-grid">
                        <div class="stat-card">
                            <div class="stat-icon bg-blue">
                                <i data-lucide="graduation-cap"></i>
                            </div>
                            <div class="stat-info">
                                <h3>${this.currentUser.educationLevel}</h3>
                                <p>Education Level</p>
                            </div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-icon bg-green">
                                <i data-lucide="bookmark"></i>
                            </div>
                            <div class="stat-info">
                                <h3>${savedRecommendations.length}</h3>
                                <p>Saved Recommendations</p>
                            </div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-icon bg-orange">
                                <i data-lucide="book-open"></i>
                            </div>
                            <div class="stat-info">
                                <h3>${bookmarkedExams.length}</h3>
                                <p>Bookmarked Exams</p>
                            </div>
                        </div>
                    </div>

                    <div class="quick-actions">
                        <div class="action-card" onclick="app.navigate('recommendations')">
                            <i class="action-icon" data-lucide="compass"></i>
                            <h4>Explore Career Paths</h4>
                            <p>Get personalized recommendations</p>
                        </div>
                        <div class="action-card" onclick="app.navigate('exams')">
                            <i class="action-icon" data-lucide="book-open"></i>
                            <h4>Browse Exams</h4>
                            <p>Find government job opportunities</p>
                        </div>
                        <div class="action-card" onclick="app.navigate('profile')">
                            <i class="action-icon" data-lucide="user"></i>
                            <h4>My Profile</h4>
                            <p>Manage your account</p>
                        </div>
                    </div>
                </div>
            </section>
        `;
    }

    // Handle login (enforced password length 6-8)
    handleLogin() {
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value.trim();

    if (!email.endsWith('@gmail.com')) {
        this.showToast('Please use a valid @gmail.com email', 'error');
        return;
    }

    if (password.length < 6 || password.length > 8) {
        this.showToast('Password must be 6–8 characters long.', 'error');
        return;
    }

    const user = this.users.find(u => u.email === email && u.password === password);

    if (user) {
        this.currentUser = user;
        this.renderNavigation();
        this.navigate('dashboard');
        this.showToast('Welcome back!', 'success');
    } else {
        this.showToast('Invalid email or password', 'error');
    }
}



    // Handle registration (enforced password length 6-8)
   handleRegister() {
    const name = document.getElementById('register-name').value.trim();
    const email = document.getElementById('register-email').value.trim().toLowerCase();
    const password = document.getElementById('register-password').value.trim();
    const educationLevel = document.getElementById('register-education').value;

    const gmailRegex = /^[a-z0-9._%+-]+@gmail\.com$/;

    if (!gmailRegex.test(email)) {
        this.showToast('Please enter a valid Gmail address', 'error');
        return;
    }

    if (password.length < 6 || password.length > 8) {
        this.showToast('Password must be 6–8 characters long.', 'error');
        return;
    }

    if (this.users.find(u => u.email === email)) {
        this.showToast('User already exists', 'error');
        return;
    }

    this.users.push({
        name,
        email,
        password,
        educationLevel
    });

    localStorage.setItem('users', JSON.stringify(this.users));

    this.showToast('Account created successfully!', 'success');
    this.navigate('login');
}



    // Logout
    logout() {
        this.currentUser = null;
        this.renderNavigation();
        this.navigate('home');
        this.showToast('Logged out successfully', 'info');
    }

    // Show toast notification
    showToast(message, type = 'info') {
        const toastContainer = document.getElementById('toast-container');
        if (!toastContainer) return;
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;

        toastContainer.appendChild(toast);

        setTimeout(() => {
            if (toast.parentNode) toast.parentNode.removeChild(toast);
        }, 3000);
    }

    // Recommendation flow
    renderRecommendations(container) {
        if (this.recommendationState.step === 1) {
            this.renderEducationLevelSelection(container);
        } else if (this.recommendationState.step === 2) {
            this.renderInterestsSelection(container);
        } else if (this.recommendationState.step === 3) {
            this.renderRecommendationResults(container);
        }
    }

    renderEducationLevelSelection(container) {
        container.innerHTML = `
            <section class="recommendations">
                <div class="container">
                    <div class="text-center mb-16">
                        <h1>Career Recommendations</h1>
                        <p>Let's find the perfect career path for you</p>
                    </div>

                    <div class="step-indicator">
                        <div class="step active">
                            <div class="step-number">1</div>
                            <span>Education Level</span>
                        </div>
                        <div class="step">
                            <div class="step-number">2</div>
                            <span>Interests</span>
                        </div>
                        <div class="step">
                            <div class="step-number">3</div>
                            <span>Results</span>
                        </div>
                    </div>

                    <div class="text-center mb-16">
                        <h2>What's your current education level?</h2>
                        <p>This helps us provide more relevant career guidance</p>
                    </div>

                    <div class="education-levels">
                        <div class="education-card" onclick="app.selectEducationLevel('10th')">
                            <i data-lucide="book" style="width: 48px; height: 48px;"></i>
                            <h3>10th Standard</h3>
                            <p>Just completed 10th grade and choosing streams</p>
                        </div>
                        <div class="education-card" onclick="app.selectEducationLevel('12th')">
                            <i data-lucide="graduation-cap" style="width: 48px; height: 48px;"></i>
                            <h3>12th Standard</h3>
                            <p>Completed 12th and looking for degree options</p>
                        </div>
                        <div class="education-card" onclick="app.selectEducationLevel('UG')">
                            <i data-lucide="users" style="width: 48px; height: 48px;"></i>
                            <h3>Undergraduate</h3>
                            <p>Pursuing or completed bachelor's degree</p>
                        </div>
                        <div class="education-card" onclick="app.selectEducationLevel('PG')">
                            <i data-lucide="award" style="width: 48px; height: 48px;"></i>
                            <h3>Postgraduate</h3>
                            <p>Completed master's and exploring career options</p>
                        </div>
                        <div class="education-card" onclick="app.selectEducationLevel('Government Jobs')">
                            <i data-lucide="briefcase" style="width: 48px; height: 48px;"></i>
                            <h3>Government Jobs</h3>
                            <p>Explore careers and exams for central/state government roles</p>
                        </div>
                    </div>
                </div>
            </section>
        `;
    }

    selectEducationLevel(level) {
        this.recommendationState.educationLevel = level;
        this.recommendationState.step = 2;
        this.renderInterestsSelection(document.getElementById('main-content'));
    }

   renderInterestsSelection(container) {
    // ✅ Special case for 10th
    if (this.recommendationState.educationLevel === '10th') {
        container.innerHTML = `
            <section class="recommendations">
                <div class="container">
                    <div class="step-indicator">
                        <div class="step completed">
                            <div class="step-number">1</div>
                            <span>Education Level</span>
                        </div>
                        <div class="step active">
                            <div class="step-number">2</div>
                            <span>Interest</span>
                        </div>
                        <div class="step">
                            <div class="step-number">3</div>
                            <span>Results</span>
                        </div>
                    </div>

                    <div class="text-center mb-16">
                        <h2>Select your stream interest</h2>
                        <p>This helps us suggest the right stream after 10th</p>
                    </div>

                    <div class="form-group">
                        <label class="form-label">Choose Stream</label>
                        <select class="form-control" id="tenth-interest">
                            <option value="">Select</option>
                            <option value="Science">Science</option>
                            <option value="Commerce">Commerce</option>
                            <option value="Arts">Arts</option>
                        </select>
                    </div>

                    <div class="text-center mt-16">
                        <button class="btn btn--secondary" onclick="app.goBackToEducationLevel()">Back</button>
                        <button class="btn btn--primary" onclick="app.generateRecommendations()">Get Recommendations</button>
                    </div>
                </div>
            </section>
        `;
        return;
    }

    // ✅ For other education levels (same as before)
    const interests = [
        'Mathematics', 'Physics', 'Chemistry', 'Biology', 'Technology', 'Programming',
        'Business', 'Economics', 'Accounting', 'Literature', 'History', 'Psychology',
        'Art & Design', 'Music', 'Sports', 'Healthcare', 'Teaching', 'Research',
        'Engineering', 'Law', 'Social Work', 'Environment', 'Politics', 'Media'
    ];

    container.innerHTML = `
        <section class="recommendations">
            <div class="container">
                <div class="step-indicator">
                    <div class="step completed">
                        <div class="step-number">1</div>
                        <span>Education Level</span>
                    </div>
                    <div class="step active">
                        <div class="step-number">2</div>
                        <span>Interests</span>
                    </div>
                    <div class="step">
                        <div class="step-number">3</div>
                        <span>Results</span>
                    </div>
                </div>

                <div class="text-center mb-16">
                    <h2>What are your interests?</h2>
                    <p>Select all that apply</p>
                </div>

                <div class="interests-grid">
                    ${interests.map(i => `
                        <div class="interest-item">
                            <input type="checkbox" id="interest-${i}" value="${i}">
                            <label for="interest-${i}">${i}</label>
                        </div>
                    `).join('')}
                </div>

                <div class="text-center mt-16">
                    <button class="btn btn--secondary" onclick="app.goBackToEducationLevel()">Back</button>
                    <button class="btn btn--primary" onclick="app.generateRecommendations()">Get Recommendations</button>
                </div>
            </div>
        </section>
    `;
}


    goBackToEducationLevel() {
        this.recommendationState.step = 1;
        this.renderEducationLevelSelection(document.getElementById('main-content'));
    }

    generateRecommendations() {

    // ✅ FIX for 10th dropdown
    if (this.recommendationState.educationLevel === '10th') {
        const selected = document.getElementById('tenth-interest').value;

        if (!selected) {
            this.showToast('Please select a stream', 'error');
            return;
        }

        this.recommendationState.interests = [selected];

        const recommendations = this.recommendations['10th'];
        this.recommendationState.results = recommendations.filter(rec =>
            rec.title.toLowerCase().includes(selected.toLowerCase())
        );

        this.recommendationState.step = 3;
        this.renderRecommendationResults(document.getElementById('main-content'));
        return; // 🔥 VERY IMPORTANT
    }

    // ✅ Existing logic for 12th, UG, PG
    const checkboxes = document.querySelectorAll('input[type="checkbox"]:checked');
    this.recommendationState.interests = Array.from(checkboxes).map(cb => cb.value);

    if (this.recommendationState.interests.length === 0) {
        this.showToast('Please select at least one interest', 'error');
        return;
    }

    const recommendations = this.recommendations[this.recommendationState.educationLevel] || [];

    this.recommendationState.results = recommendations.filter(rec =>
        rec.interests.some(interest =>
            this.recommendationState.interests.includes(interest)
        )
    );

    if (this.recommendationState.results.length === 0) {
        this.recommendationState.results = recommendations;
    }

    this.recommendationState.step = 3;
    this.renderRecommendationResults(document.getElementById('main-content'));
}


    renderRecommendationResults(container) {
        container.innerHTML = `
            <section class="recommendations">
                <div class="container">
                    <div class="step-indicator">
                        <div class="step completed">
                            <div class="step-number">1</div>
                            <span>Education Level</span>
                        </div>
                        <div class="step completed">
                            <div class="step-number">2</div>
                            <span>Interests</span>
                        </div>
                        <div class="step active">
                            <div class="step-number">3</div>
                            <span>Results</span>
                        </div>
                    </div>

                    <div class="text-center mb-16">
                        <h2>Your Personalized Recommendations</h2>
                        <p>Based on your education level: ${this.recommendationState.educationLevel} and interests</p>
                    </div>

                    <div class="results-grid">
                        ${this.recommendationState.results.map(rec => `
                            <div class="recommendation-card">
                                <div class="recommendation-header">
                                    <h3 class="recommendation-title">${rec.title}</h3>
                                </div>
                                <div class="recommendation-body">
                                    <div class="recommendation-section">
                                        <h4>Description</h4>
                                        <p>${rec.description}</p>
                                    </div>
                                    <div class="recommendation-section">
                                        <h4>Career Scope</h4>
                                        <p>${rec.careerScope}</p>
                                    </div>
                                    <div class="recommendation-section">
                                        <h4>Required Skills</h4>
                                        <div class="skills-list">
                                            ${rec.requiredSkills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                                        </div>
                                    </div>
                                    <div class="recommendation-section">
                                        <h4>Relevant Exams</h4>
                                        <div class="exams-list">
                                            ${rec.relevantExams.map(exam => `<span class="exam-tag">${exam}</span>`).join('')}
                                        </div>
                                    </div>
                                    <button class="btn btn--primary btn--full-width mt-16" onclick="app.saveRecommendation('${rec.title}')">
                                        Save Recommendation
                                    </button>
                                </div>
                            </div>
                        `).join('')}
                    </div>

                    <div class="text-center mt-16">
                        <button class="btn btn--secondary" onclick="app.startNewRecommendation()">Start Over</button>
                        <button class="btn btn--primary" onclick="app.navigate('exams')">Explore Exams</button>
                    </div>
                </div>
            </section>
        `;
    }

    saveRecommendation(title) {
        if (!this.currentUser.savedRecommendations.includes(title)) {
            this.currentUser.savedRecommendations.push(title);
            this.showToast('Recommendation saved!', 'success');
        } else {
            this.showToast('Already saved', 'info');
        }
    }

    startNewRecommendation() {
        this.recommendationState = {
            step: 1,
            educationLevel: null,
            interests: [],
            results: []
        };
        this.renderEducationLevelSelection(document.getElementById('main-content'));
    }

    // Render exams page
    renderExams(container) {
        const categories = [...new Set(this.exams.map(exam => exam.category))];

        container.innerHTML = `
            <section class="exams">
                <div class="container">
                    <div class="text-center mb-16">
                        <h1>Government Exams</h1>
                        <p>Explore opportunities in government sector</p>
                    </div>

                    <div class="filters">
                        <div class="form-group">
                            <label class="form-label">Search Exams</label>
                            <input type="text" class="form-control" id="exam-search" placeholder="Search exam name...">
                        </div>
                        <div class="form-group">
                            <label class="form-label">Category</label>
                            <select class="form-control" id="exam-category">
                                <option value="">All Categories</option>
                                ${categories.map(cat => `<option value="${cat}">${cat}</option>`).join('')}
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Actions</label>
                            <button class="btn btn--primary" onclick="app.filterExams()">Filter</button>
                        </div>
                    </div>

                    <div class="exams-grid" id="exams-grid">
                        ${this.renderExamCards(this.exams)}
                    </div>
                </div>
            </section>
        `;

        // Setup search functionality
        const searchEl = document.getElementById('exam-search');
        const categoryEl = document.getElementById('exam-category');
        if (searchEl) searchEl.addEventListener('input', () => this.filterExams());
        if (categoryEl) categoryEl.addEventListener('change', () => this.filterExams());
    }

    renderExamCards(exams) {
        return exams.map(exam => {
            const isBookmarked = this.currentUser && this.currentUser.bookmarkedExams ? this.currentUser.bookmarkedExams.includes(exam.id) : false;
            const examDate = exam.examDate ? new Date(exam.examDate).toLocaleDateString() : 'TBA';

            return `
                <div class="exam-card" onclick="app.showExamDetails('${exam.id}')">
                    <div class="exam-header">
                        <button class="bookmark-btn ${isBookmarked ? 'bookmarked' : ''}" onclick="event.stopPropagation(); app.toggleBookmark('${exam.id}')">
                            <i data-lucide="bookmark"></i>
                        </button>
                        <h3 class="exam-title">${exam.name}</h3>
                        <span class="exam-category">${exam.category}</span>
                    </div>
                    <div class="exam-body">
                        <div class="exam-info">
                            <div class="exam-info-item">
                                <i data-lucide="calendar"></i>
                                <span>Exam Date: ${examDate}</span>
                            </div>
                            <div class="exam-info-item">
                                <i data-lucide="users"></i>
                                <span>Eligibility: ${exam.eligibility.substring(0, 50)}...</span>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }

    filterExams() {
        const searchTerm = (document.getElementById('exam-search')?.value || '').toLowerCase();
        const selectedCategory = document.getElementById('exam-category')?.value;

        let filteredExams = this.exams.filter(exam => {
            const matchesSearch = exam.name.toLowerCase().includes(searchTerm) ||
                exam.category.toLowerCase().includes(searchTerm) ||
                exam.eligibility.toLowerCase().includes(searchTerm);
            const matchesCategory = !selectedCategory || exam.category === selectedCategory;

            return matchesSearch && matchesCategory;
        });

        const grid = document.getElementById('exams-grid');
        if (grid) grid.innerHTML = this.renderExamCards(filteredExams);

        setTimeout(() => {
            if (window.lucide) {
                lucide.createIcons();
            }
        }, 50);
    }

    toggleBookmark(examId) {
        if (!this.currentUser) {
            this.showToast('Please login to bookmark exams', 'error');
            return;
        }
        const index = this.currentUser.bookmarkedExams.indexOf(examId);
        if (index > -1) {
            this.currentUser.bookmarkedExams.splice(index, 1);
            this.showToast('Bookmark removed', 'info');
        } else {
            this.currentUser.bookmarkedExams.push(examId);
            this.showToast('Exam bookmarked!', 'success');
        }

        // Refresh the current view
        this.filterExams();
    }

    showExamDetails(examId) {
        const exam = this.exams.find(e => e.id === examId);
        if (!exam) return;

        const examDate = exam.examDate ? new Date(exam.examDate).toLocaleDateString() : 'TBA';

        this.showModal(`
            <div class="modal-header">
                <h2 class="modal-title">${exam.name}</h2>
                <button class="modal-close" onclick="app.closeModal()">
                    <i data-lucide="x"></i>
                </button>
            </div>
            <div class="modal-body">
                <div class="mb-16"><span class="exam-category">${exam.category}</span></div>
                <div class="recommendation-section">
                    <h4>Eligibility</h4>
                    <p>${exam.eligibility}</p>
                </div>
                <div class="recommendation-section">
                    <h4>Exam Date</h4>
                    <p>${examDate}</p>
                </div>
                <div class="recommendation-section">
                    <h4>Syllabus</h4>
                    <p>${exam.syllabus}</p>
                </div>
                <div class="recommendation-section">
                    <h4>Exam Pattern</h4>
                    <p>${exam.examPattern}</p>
                </div>
                <div class="recommendation-section">
                    <h4>Official Website</h4>
                    <a href="${exam.officialLink}" target="_blank" class="btn btn--outline">
                        Visit Official Site
                    </a>
                </div>
            </div>
        `);
    }

    // Profile rendering
    renderProfile(container) {
        const savedRecs = this.currentUser.savedRecommendations || [];
        const bookmarkedExams = this.currentUser.bookmarkedExams || [];

        container.innerHTML = `
            <section class="dashboard">
                <div class="container">
                    <h1>My Profile</h1>

                    <div class="stats-grid">
                        <div class="card">
                            <div class="card__body">
                                <h3>Personal Information</h3>
                                <div class="form-group">
                                    <label class="form-label">Name</label>
                                    <input type="text" class="form-control" id="profile-name" value="${this.currentUser.name}">
                                </div>
                                <div class="form-group">
                                    <label class="form-label">Email</label>
                                    <input type="email" class="form-control" value="${this.currentUser.email}" readonly>
                                </div>
                                <div class="form-group">
                                    <label class="form-label">Education Level</label>
                                    <select class="form-control" id="profile-education">
                                        <option value="10th" ${this.currentUser.educationLevel === '10th' ? 'selected' : ''}>10th Standard</option>
                                        <option value="12th" ${this.currentUser.educationLevel === '12th' ? 'selected' : ''}>12th Standard</option>
                                        <option value="UG" ${this.currentUser.educationLevel === 'UG' ? 'selected' : ''}>Undergraduate</option>
                                        <option value="PG" ${this.currentUser.educationLevel === 'PG' ? 'selected' : ''}>Postgraduate</option>
                                        <option value="Government Jobs" ${this.currentUser.educationLevel === 'Government Jobs' ? 'selected' : ''}>Government Jobs</option>
                                    </select>
                                </div>
                                <button class="btn btn--primary" onclick="app.updateProfile()">Update Profile</button>
                            </div>
                        </div>

                        <div class="card">
                            <div class="card__body">
                                <h3>Saved Recommendations</h3>
                                ${savedRecs.length === 0 ? '<p>No saved recommendations yet</p>' :
            savedRecs.map(rec => `<p>• ${rec}</p>`).join('')}
                            </div>
                        </div>

                        <div class="card">
                            <div class="card__body">
                                <h3>Bookmarked Exams</h3>
                                ${bookmarkedExams.length === 0 ? '<p>No bookmarked exams yet</p>' :
            bookmarkedExams.map(examId => {
                const exam = this.exams.find(e => e.id === examId);
                return exam ? `<p>• ${exam.name}</p>` : '';
            }).join('')}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        `;
    }

    updateProfile() {
        const name = document.getElementById('profile-name').value;
        const educationLevel = document.getElementById('profile-education').value;

        this.currentUser.name = name;
        this.currentUser.educationLevel = educationLevel;

        this.showToast('Profile updated successfully!', 'success');
        this.renderNavigation(); // Update nav with new name
    }

    // Admin page and exam management
    renderAdmin(container) {
        container.innerHTML = `
            <section class="dashboard">
                <div class="container">
                    <h1>Admin Dashboard</h1>

                    <div class="stats-grid">
                        <div class="stat-card">
                            <div class="stat-icon bg-blue"><i data-lucide="users"></i></div>
                            <div class="stat-info"><h3>${this.users.length}</h3><p>Total Users</p></div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-icon bg-green"><i data-lucide="book-open"></i></div>
                            <div class="stat-info"><h3>${this.exams.length}</h3><p>Total Exams</p></div>
                        </div>
                    </div>

                    <div class="card">
                        <div class="card__body">
                            <div class="flex justify-between items-center mb-16">
                                <h3>Manage Government Exams</h3>
                                <button class="btn btn--primary" onclick="app.showAddExamModal()"><i data-lucide="plus"></i> Add Exam</button>
                            </div>

                            <div class="table-responsive">
                                <table class="admin-table">
                                    <thead>
                                        <tr>
                                            <th>Exam Name</th>
                                            <th>Category</th>
                                            <th>Date</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        ${this.exams.map(exam => `
                                            <tr>
                                                <td>${exam.name}</td>
                                                <td>${exam.category}</td>
                                                <td>${exam.examDate ? new Date(exam.examDate).toLocaleDateString() : 'TBA'}</td>
                                                <td>
                                                    <button class="btn btn--sm btn--secondary" onclick="app.editExam('${exam.id}')"><i data-lucide="edit"></i></button>
                                                    <button class="btn btn--sm btn--outline" onclick="app.deleteExam('${exam.id}')"><i data-lucide="trash-2"></i></button>
                                                </td>
                                            </tr>
                                        `).join('')}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        `;
    }

    showAddExamModal() {
        this.showModal(`
            <div class="modal-header">
                <h2 class="modal-title">Add New Exam</h2>
                <button class="modal-close" onclick="app.closeModal()"><i data-lucide="x"></i></button>
            </div>
            <div class="modal-body">
                <form id="add-exam-form">
                    <div class="form-group">
                        <label class="form-label">Exam Name</label>
                        <input type="text" class="form-control" id="exam-name" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Category</label>
                        <select class="form-control" id="exam-category-add" required>
                            <option value="">Select category</option>
                            <option value="Engineering">Engineering</option>
                            <option value="Medical">Medical</option>
                            <option value="Civil Services">Civil Services</option>
                            <option value="Banking">Banking</option>
                            <option value="Railway">Railway</option>
                            <option value="Defense">Defense</option>
                            <option value="PSU">PSU</option>
                            <option value="State Government">State Government</option>
                            <option value="Public Sector">Public Sector</option>
                            <option value="Teaching">Teaching</option>
                            <option value="Insurance">Insurance</option>
                            <option value="Research & PSU">Research & PSU</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Eligibility</label>
                        <textarea class="form-control" id="exam-eligibility" rows="2" required></textarea>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Exam Date</label>
                        <input type="date" class="form-control" id="exam-date" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Syllabus</label>
                        <textarea class="form-control" id="exam-syllabus" rows="3"></textarea>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Exam Pattern</label>
                        <textarea class="form-control" id="exam-pattern" rows="2"></textarea>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Official Link</label>
                        <input type="url" class="form-control" id="exam-link">
                    </div>
                    <button type="submit" class="btn btn--primary btn--full-width">Add Exam</button>
                </form>
            </div>
        `);

        const addExamForm = document.getElementById('add-exam-form');
        if (addExamForm) {
            addExamForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleAddExam();
            });
        }
    }

    handleAddExam() {
        const newExam = {
            id: Date.now().toString(),
            name: document.getElementById('exam-name').value,
            category: document.getElementById('exam-category-add').value,
            eligibility: document.getElementById('exam-eligibility').value,
            examDate: document.getElementById('exam-date').value,
            syllabus: document.getElementById('exam-syllabus').value,
            examPattern: document.getElementById('exam-pattern').value,
            officialLink: document.getElementById('exam-link').value
        };

        this.exams.push(newExam);
        this.closeModal();
        this.showToast('Exam added successfully!', 'success');
        this.renderAdmin(document.getElementById('main-content'));
    }

    editExam(examId) {
        const exam = this.exams.find(e => e.id === examId);
        if (!exam) return;

        this.showModal(`
            <div class="modal-header">
                <h2 class="modal-title">Edit Exam</h2>
                <button class="modal-close" onclick="app.closeModal()"><i data-lucide="x"></i></button>
            </div>
            <div class="modal-body">
                <form id="edit-exam-form">
                    <div class="form-group"><label class="form-label">Exam Name</label><input type="text" class="form-control" id="edit-exam-name" value="${exam.name}" required></div>
                    <div class="form-group"><label class="form-label">Category</label>
                        <select class="form-control" id="edit-exam-category" required>
                            <option value="Engineering" ${exam.category === 'Engineering' ? 'selected' : ''}>Engineering</option>
                            <option value="Medical" ${exam.category === 'Medical' ? 'selected' : ''}>Medical</option>
                            <option value="Civil Services" ${exam.category === 'Civil Services' ? 'selected' : ''}>Civil Services</option>
                            <option value="Banking" ${exam.category === 'Banking' ? 'selected' : ''}>Banking</option>
                            <option value="Railway" ${exam.category === 'Railway' ? 'selected' : ''}>Railway</option>
                            <option value="Defense" ${exam.category === 'Defense' ? 'selected' : ''}>Defense</option>
                        </select>
                    </div>
                    <div class="form-group"><label class="form-label">Eligibility</label><textarea class="form-control" id="edit-exam-eligibility" rows="2" required>${exam.eligibility}</textarea></div>
                    <div class="form-group"><label class="form-label">Exam Date</label><input type="date" class="form-control" id="edit-exam-date" value="${exam.examDate}" required></div>
                    <div class="form-group"><label class="form-label">Syllabus</label><textarea class="form-control" id="edit-exam-syllabus" rows="3">${exam.syllabus}</textarea></div>
                    <div class="form-group"><label class="form-label">Exam Pattern</label><textarea class="form-control" id="edit-exam-pattern" rows="2">${exam.examPattern}</textarea></div>
                    <div class="form-group"><label class="form-label">Official Link</label><input type="url" class="form-control" id="edit-exam-link" value="${exam.officialLink}"></div>
                    <button type="submit" class="btn btn--primary btn--full-width">Update Exam</button>
                </form>
            </div>
        `);

        const editForm = document.getElementById('edit-exam-form');
        if (editForm) {
            editForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleEditExam(examId);
            });
        }
    }

    handleEditExam(examId) {
        const exam = this.exams.find(e => e.id === examId);
        if (!exam) return;

        exam.name = document.getElementById('edit-exam-name').value;
        exam.category = document.getElementById('edit-exam-category').value;
        exam.eligibility = document.getElementById('edit-exam-eligibility').value;
        exam.examDate = document.getElementById('edit-exam-date').value;
        exam.syllabus = document.getElementById('edit-exam-syllabus').value;
        exam.examPattern = document.getElementById('edit-exam-pattern').value;
        exam.officialLink = document.getElementById('edit-exam-link').value;

        this.closeModal();
        this.showToast('Exam updated successfully!', 'success');
        this.renderAdmin(document.getElementById('main-content'));
    }

    deleteExam(examId) {
        if (confirm('Are you sure you want to delete this exam?')) {
            this.exams = this.exams.filter(exam => exam.id !== examId);
            this.showToast('Exam deleted successfully!', 'success');
            this.renderAdmin(document.getElementById('main-content'));
        }
    }

    // Modal utilities
    showModal(content) {
        const modalOverlay = document.getElementById('modal-overlay');
        const modalContent = document.getElementById('modal-content');
        if (!modalOverlay || !modalContent) return;
        modalContent.innerHTML = content;
        modalOverlay.classList.remove('hidden');
        setTimeout(() => {
            if (window.lucide) lucide.createIcons();
        }, 50);
    }

    closeModal() {
        const modalOverlay = document.getElementById('modal-overlay');
        if (!modalOverlay) return;
        modalOverlay.classList.add('hidden');
    }

    showLoading() {
        const loading = document.getElementById('loading-spinner');
        if (loading) loading.classList.remove('hidden');
    }

    hideLoading() {
        const loading = document.getElementById('loading-spinner');
        if (loading) loading.classList.add('hidden');
    }
}

// Initialize the application
let app;
document.addEventListener('DOMContentLoaded', () => {
    app = new CareerPortalApp();
});
