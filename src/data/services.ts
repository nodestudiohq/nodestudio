import type { Service } from '../types';

export const services: Service[] = [
    {
        slug: 'custom-web-application-development',
        tier: 'primary',
        order: 1,
        title: 'Custom Web Application Development',
        summary:
            'Web applications designed around your workflows, built to replace manual processes and disconnected tools.',
        whatItIs:
            'A web application built specifically for your organisation: the screens, rules and reports your day-to-day work depends on, available from a browser.',
        problem:
            'Teams that work across spreadsheets, email threads and disconnected tools lose time and make avoidable errors. Off-the-shelf software often covers most of a process but not the part that matters most.',
        whoNeedsIt: [
            'Businesses whose process does not fit standard software',
            'Organisations replacing manual or spreadsheet-based work',
            'Companies that need an internal tool or a customer-facing portal',
            "Agencies that need a development partner for a client's application",
        ],
        deliverables: [
            'Requirements and scope written in plain language',
            'Application design and user interface',
            'Sign-in and role-based access',
            'Database design and the application itself',
            'Reports and data export',
            'Deployment and handover',
        ],
        capabilities: [
            'Dashboards and reporting',
            'User roles and permissions',
            'Forms, workflows and approvals',
            'Integration with other systems and APIs',
            'Responsive layouts for desktop and mobile browsers',
        ],
    },
    {
        slug: 'business-management-software-erp',
        tier: 'primary',
        order: 2,
        title: 'Business Management Software and ERP',
        summary:
            'Management systems for operations such as records, attendance, fees, payroll and reporting, tailored to how your organisation works.',
        whatItIs:
            "Management software that brings an organisation's day-to-day operations into one system, configured around its own processes rather than a generic template.",
        problem:
            'Records, attendance, fees, payroll and reporting are often tracked in separate places. Information gets duplicated, is hard to verify and is slow to report on.',
        whoNeedsIt: [
            'Schools, colleges and other institutions',
            'Small and medium-sized businesses',
            'Clubs and membership organisations',
            'Organisations that run field or survey operations',
        ],
        deliverables: [
            'Process mapping before any development begins',
            'Modules for the areas you need, such as records, attendance, fees or payroll',
            'Role-based access for staff and administrators',
            'Reports and printable documents',
            'Planning for moving existing records into the new system',
            'Deployment and handover',
        ],
        capabilities: [
            'Multiple user roles',
            'PDF reports and documents',
            'Dashboards and summaries',
            'Android companion applications where needed',
            'Integration with other systems',
        ],
    },
    {
        slug: 'cms-and-publishing-platforms',
        tier: 'primary',
        order: 3,
        title: 'CMS and Publishing Platforms',
        summary: 'Content management and publishing systems for organisations that produce and distribute content.',
        whatItIs:
            'A content management and publishing system that lets editors create, review and publish content without involving a developer for every change.',
        problem:
            'Publishers and content teams need to publish quickly and consistently. Generic CMS tools can be hard to adapt to an editorial workflow, or carry features the team never uses.',
        whoNeedsIt: [
            'Publishers and media organisations',
            'Organisations that update content frequently',
            'Businesses that want to manage their own website content',
            'Agencies building content-driven websites for clients',
        ],
        deliverables: [
            'Editorial workflow design',
            'Content models for the kinds of content you publish',
            'An editor interface for writing, reviewing and publishing',
            'Roles and permissions for contributors and editors',
            'A public website built with SEO fundamentals such as metadata and structured data',
            'Deployment and handover',
        ],
        capabilities: [
            'Drafts and scheduled publishing',
            'Media management',
            'Categories and tagging',
            'SEO metadata and structured data',
            'Integration with other services',
        ],
    },
    {
        slug: 'mobile-application-development',
        tier: 'supporting',
        order: 4,
        title: 'Android and Mobile Application Development',
        summary: 'Android applications that connect to your web platform and backend.',
        whatItIs: 'Android and mobile applications that work alongside your web platform or backend.',
        problem: 'Field teams and customers on the move need access to the same information as the office.',
        whoNeedsIt: [
            'Organisations extending an existing system to phones',
            'Businesses with field teams',
            'Companies launching a customer-facing app',
        ],
        deliverables: [
            'Application design',
            'Android application development',
            'Connection to your backend or API',
            'Release preparation',
        ],
        capabilities: [
            'Native Android development',
            'Connection with web platforms and APIs',
            'Device features such as camera and location where a project needs them',
        ],
    },
    {
        slug: 'backend-and-api-engineering',
        tier: 'supporting',
        order: 5,
        title: 'Backend and API Engineering',
        summary: 'APIs and server-side systems that other applications and teams depend on.',
        whatItIs: 'Server-side systems and APIs that store data, enforce business rules and connect applications.',
        problem:
            'Applications and teams that need to share data reliably require a well-structured backend behind them.',
        whoNeedsIt: [
            'Businesses with several applications that must share data',
            'Teams building a product that needs a dependable backend',
            'Agencies that need backend engineering for a client project',
        ],
        deliverables: [
            'API design and documentation',
            'Database design',
            'Authentication and access control',
            'Deployment',
        ],
        capabilities: [
            'REST APIs',
            'Authentication and access control',
            'Third-party service integration',
            'Real-time features where a project needs them',
        ],
    },
    {
        slug: 'ai-and-automation',
        tier: 'supporting',
        order: 6,
        title: 'AI, Automation and System Integration',
        summary: 'AI features and automation where they solve a defined problem, and integrations between systems.',
        whatItIs:
            'AI features and automation added to a product or process where they solve a defined problem, plus integrations that let existing systems exchange data.',
        problem:
            'Repetitive manual work, and systems that do not exchange data, consume time that could be used elsewhere.',
        whoNeedsIt: [
            'Organisations with repetitive, rule-based tasks',
            'Teams that need existing systems connected',
            'Products that need an AI-assisted feature',
        ],
        deliverables: [
            'An assessment of whether AI or automation is appropriate for the problem',
            'Implementation and integration',
            'Handover',
        ],
        capabilities: [
            'Workflow automation',
            'Data processing pipelines',
            'Integration between systems',
            'Machine learning and computer vision features where appropriate',
        ],
    },
];
