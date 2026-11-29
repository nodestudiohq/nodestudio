import type { Project } from '../types';

/**
 * Project records. Public titles are generic descriptors; no client name is exposed.
 * Content below was drawn from NodeStudio's previous website and rewritten.
 * A project shows publicly only when status is "published" AND it passes
 * every check in src/lib/content.ts. Run `npm run validate:content` to see issues.
 */
const REVIEW = [
    'confirm technologies listed are accurate',
    'confirm contribution wording',
    'add approved, redacted screenshots (optional)',
    'client naming permission (optional; currently anonymised)',
    'add verified outcomes (optional)',
];

export const projects: Project[] = [
    {
        slug: 'school-management-platform',
        title: 'School management platform',
        category: 'erp',
        origin: 'client',
        disclosure: { mode: 'anonymised', publicDescriptor: 'A school management platform' },
        status: 'published',
        industry: 'Education',
        summary:
            'A school management platform covering enrolment, attendance, fees, result cards and timetables, with separate portals for teachers and parents.',
        challenge:
            'Bring day-to-day school administration into a single system, with the right access for administrators, teachers and parents.',
        solution:
            'A platform that handles enrolment, attendance, fee management, result cards and timetables, with dedicated teacher and parent portals, available on the web and as an Android app.',
        features: [
            'Student enrolment',
            'Attendance tracking',
            'Fee management',
            'Result cards',
            'Timetables',
            'Teacher portal',
            'Parent portal',
        ],
        contribution:
            'NodeStudio designed and developed the platform, including the backend, web interface and Android app.',
        technologies: ['Laravel', 'CodeIgniter', 'MySQL', 'React', 'Android', 'REST API'],
        internal: { todo: REVIEW, confidentialTerms: ['VidyaGo'] },
    },
    {
        slug: 'college-academic-management-system',
        title: 'College academic management system',
        category: 'erp',
        origin: 'client',
        disclosure: { mode: 'anonymised', publicDescriptor: 'A college academic management system' },
        status: 'published',
        industry: 'Higher education',
        summary:
            'An academic management system for colleges, covering admissions, attendance, examinations, results, fees, library, hostel and faculty portals.',
        challenge: 'Manage the academic and administrative work of a college, across departments, in one system.',
        solution:
            'A college management platform with modules for admissions, attendance, examinations, result cards, fee management, library and hostel, plus faculty portals, a timetable engine and PDF document generation.',
        features: [
            'Student admissions',
            'Attendance',
            'Examinations and result cards',
            'Fee management',
            'Library management',
            'Hostel management',
            'Faculty portals',
            'Timetable engine',
            'PDF document generation',
        ],
        contribution:
            'NodeStudio designed and developed the platform, including the backend, web interface and Android app.',
        technologies: ['Laravel', 'MySQL', 'React', 'REST API', 'Android'],
        internal: { todo: REVIEW, confidentialTerms: [] },
    },
    {
        slug: 'hr-payroll-management-system',
        title: 'HR and payroll management system',
        category: 'erp',
        origin: 'client',
        disclosure: { mode: 'anonymised', publicDescriptor: 'An HR and payroll management system' },
        status: 'published',
        industry: 'Human resources',
        summary:
            'A human resources and payroll system covering onboarding, attendance, leave, payroll, salary slips and appraisals for growing organisations.',
        challenge: 'Handle the full employee cycle, from onboarding to payroll, in one system with controlled access.',
        solution:
            'An HR platform covering employee onboarding, attendance, leave management, payroll processing, salary slips, tax deductions and appraisals, with department analytics and role-based access.',
        features: [
            'Employee onboarding',
            'Attendance tracking',
            'Leave management',
            'Payroll processing',
            'Salary slips as PDF',
            'Tax deductions',
            'Appraisals',
            'Department analytics',
            'Role-based access',
            'Email alerts',
        ],
        contribution: 'NodeStudio designed and developed the system.',
        technologies: ['Laravel', 'MySQL', 'React', 'Node.js'],
        internal: { todo: REVIEW, confidentialTerms: [] },
    },
    {
        slug: 'club-management-system',
        title: 'Club management system',
        category: 'erp',
        origin: 'client',
        disclosure: { mode: 'anonymised', publicDescriptor: 'A club and chapter management system' },
        status: 'published',
        industry: 'Clubs and non-profit organisations',
        summary:
            'A web platform for managing a club chapter: members, roles, events, donations, service activities, attendance and financial records.',
        challenge: 'Keep membership, activities and financial records for a club chapter in one organised system.',
        solution:
            'A web dashboard for managing members and their roles, events, donations, service activities, attendance and financial records, with PDF reports.',
        features: [
            'Member and role management',
            'Event management',
            'Donation records',
            'Service activity tracking',
            'Attendance',
            'Financial records',
            'PDF reports',
        ],
        contribution: 'NodeStudio designed and developed the platform.',
        technologies: ['CodeIgniter', 'PHP', 'MySQL', 'Bootstrap'],
        internal: { todo: REVIEW, confidentialTerms: ['Lions'] },
    },
    {
        slug: 'government-survey-monitoring-system',
        title: 'Government survey and monitoring system',
        category: 'web-app',
        origin: 'client',
        disclosure: { mode: 'anonymised', publicDescriptor: 'A government survey and monitoring system' },
        status: 'published',
        industry: 'Government and civic technology',
        summary:
            'A field-survey and monitoring platform that lets officers collect and verify survey data across regions, with dashboards for administrators.',
        challenge:
            'Collect, verify and track survey data gathered by field officers across regions, and give administrators a clear view of progress.',
        solution:
            'A platform with an Android app for field data collection, including geo-tagging and photo uploads, and a web dashboard for administrators with live progress tracking and PDF reports.',
        features: [
            'Field survey data collection',
            'Geo-tagging',
            'Photo uploads',
            'Verification of collected data',
            'Administrator dashboards',
            'PDF reports',
        ],
        contribution: 'NodeStudio designed and developed the web platform, the API and the Android app.',
        technologies: ['Laravel', 'Android', 'MySQL', 'REST API', 'GPS / geo-tagging'],
        internal: {
            todo: [...REVIEW, 'confirm confidentiality constraints before any screenshots'],
            confidentialTerms: [],
        },
    },
    {
        slug: 'real-estate-listing-platform',
        title: 'Real estate listing platform',
        category: 'web-app',
        origin: 'independent',
        disclosure: { mode: 'not-applicable' },
        status: 'published',
        industry: 'Real estate',
        summary:
            'An independently developed property listing platform with search filters, location search, agent profiles and enquiry management.',
        challenge:
            'Make it easier for buyers to find properties and for agents and sellers to manage listings and enquiries.',
        solution:
            'A property portal with filters for location, budget and bedrooms, location-based search, agent profiles, enquiry management and RERA verification badges, with a companion Android app.',
        features: [
            'Search filters for location, budget and bedrooms',
            'Location-based search',
            'Agent profiles',
            'Enquiry management',
            'RERA verification badges',
            'Mobile app for buyers and sellers',
        ],
        contribution: 'Designed and developed independently by NodeStudio as its own project.',
        technologies: ['Next.js', 'Node.js', 'MongoDB', 'Android', 'Google Maps API'],
        internal: { todo: REVIEW, confidentialTerms: [] },
    },
    {
        slug: 'matrimony-platform-ai-kundali-matching',
        title: 'Matrimony platform with AI kundali matching',
        category: 'mobile',
        origin: 'client',
        disclosure: {
            mode: 'anonymised',
            publicDescriptor: 'A matrimony platform with AI-assisted kundali matching',
        },
        status: 'published',
        industry: 'Matrimony',
        summary:
            'A matrimony app and web platform that uses AI to analyse birth charts and compute compatibility scores between profiles.',
        challenge:
            'Help families evaluate compatibility between matrimony profiles using birth-chart analysis, inside a full matrimony platform.',
        solution:
            'A platform that analyses birth charts to calculate Guna Milan scores and Nakshatra compatibility, suggests auspicious wedding dates, and presents matches in an Android app and a web interface.',
        features: [
            'Guna Milan scoring',
            'Nakshatra compatibility',
            'Auspicious date suggestions',
            'Profile matching',
            'Android app',
            'Web interface',
        ],
        contribution:
            'NodeStudio designed and developed the Android app, the backend, the matching engine and the web interface.',
        technologies: ['Android (Jetpack Compose)', 'Node.js', 'Python', 'MongoDB', 'React', 'Firebase'],
        internal: { todo: REVIEW, confidentialTerms: ['VivahSetu'] },
    },
    {
        slug: 'encrypted-messaging-app',
        title: 'Encrypted messaging app',
        category: 'mobile',
        origin: 'client',
        disclosure: { mode: 'anonymised', publicDescriptor: 'An encrypted messaging application' },
        // Kept as a draft: security claims must be confirmed before this goes public.
        status: 'draft',
        industry: 'Communication',
        summary: 'An Android messaging app with real-time chat, group conversations, media sharing and voice notes.',
        challenge: 'Provide private, real-time messaging on Android, including groups and media.',
        solution:
            'An Android messaging application with real-time messaging, media sharing, group chats, voice notes and read receipts, with a Node.js backend.',
        features: ['Real-time messaging', 'Media sharing', 'Group chats', 'Voice notes', 'Read receipts'],
        contribution: 'NodeStudio designed and developed the Android app and the backend.',
        technologies: ['Android (Kotlin)', 'Jetpack Compose', 'Node.js', 'WebSocket', 'MongoDB'],
        internal: {
            todo: [
                ...REVIEW,
                'DO NOT add any encryption or security claim until exactly what was implemented is confirmed',
                'then set status to "published"',
            ],
            confidentialTerms: [],
        },
    },
    {
        slug: 'email-service-platform',
        title: 'Email service platform',
        category: 'backend',
        origin: 'client',
        disclosure: { mode: 'anonymised', publicDescriptor: 'An email service platform' },
        status: 'published',
        industry: 'Communication',
        summary:
            'An email service platform with inbox management, a rich compose editor and delivery tracking, usable standalone or inside another application.',
        challenge: 'Provide a complete email service that can run on its own or be embedded into other applications.',
        solution:
            'An email platform with SMTP sending, inbox management, a rich-text compose editor and delivery tracking.',
        features: ['SMTP sending', 'Inbox management', 'Rich-text compose editor', 'Delivery tracking'],
        contribution: 'NodeStudio designed and developed the platform.',
        technologies: ['Node.js', 'SMTP', 'React', 'MySQL'],
        internal: { todo: REVIEW, confidentialTerms: [] },
    },
    {
        slug: 'ai-face-recognition-app',
        title: 'AI face recognition application',
        category: 'ai',
        origin: 'client',
        disclosure: { mode: 'anonymised', publicDescriptor: 'An AI face recognition application' },
        status: 'published',
        industry: 'Computer vision',
        summary:
            'A face detection and recognition system that runs on Android and on a server, for uses such as attendance and identity verification.',
        challenge:
            'Identify people from camera images reliably enough to support attendance, access control and identity verification.',
        solution:
            'A face detection and recognition system deployable on Android devices and server-side, built around computer-vision models and exposed through an API.',
        features: [
            'Real-time face detection',
            'Face recognition and identification',
            'Android deployment',
            'Server-side deployment',
            'Support for attendance, access control and identity verification',
        ],
        contribution: 'NodeStudio designed and developed the system, including the Android app and the API.',
        technologies: ['Python', 'OpenCV', 'TensorFlow', 'FastAPI', 'Android'],
        internal: {
            todo: [...REVIEW, 'no personal or biometric data in any screenshot'],
            confidentialTerms: [],
        },
    },
    {
        slug: 'python-automation-data-projects',
        title: 'Python automation and data projects',
        category: 'automation',
        origin: 'client',
        disclosure: { mode: 'anonymised', publicDescriptor: 'Python automation and data projects' },
        status: 'published',
        industry: 'Automation and data',
        summary:
            'Custom Python solutions for data pipelines, task automation, scraping and analytics, delivered as scripts, services and dashboards.',
        challenge: 'Replace repetitive manual data and reporting work with reliable, automated processes.',
        solution:
            'Custom Python tooling including data pipelines, automation scripts, scraping tools, analytics dashboards and backend microservices.',
        features: [
            'Data pipelines',
            'Automation scripts',
            'Web scraping tools',
            'Analytics dashboards',
            'Backend microservices',
        ],
        contribution: 'NodeStudio designed and developed the solutions.',
        technologies: ['Python', 'FastAPI', 'Pandas', 'Selenium', 'PostgreSQL'],
        internal: { todo: REVIEW, confidentialTerms: [] },
    },
];
