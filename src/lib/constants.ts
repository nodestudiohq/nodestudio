/** Single source of truth for site and contact configuration. */
export const SITE = {
    name: 'Node Studio',
    url: 'https://www.nodestudio.in',
    headline: 'Custom software for the way your business actually runs.',
    description:
        'NodeStudio is an independent software studio. It designs and builds custom web applications, business management software and ERP, and CMS and publishing platforms.',
    locationLine: 'Based in West Bengal, India.',
} as const;

export const CONTACT = {
    /** International format, digits only, as required by wa.me. */
    whatsappNumber: '919851936875',
    whatsappDisplay: '+91 98519 36875',
    email: 'office@nodestudio.in',
} as const;

export const BUDGET_OPTIONS = [
    '₹50,000 – ₹1 lakh',
    '₹1 lakh – ₹3 lakh',
    '₹3 lakh – ₹5 lakh',
    '₹5 lakh+',
    'Not sure yet',
] as const;

export const PROJECT_TYPE_OPTIONS = [
    'Custom web application',
    'Business management software / ERP',
    'CMS or publishing platform',
    'Mobile application',
    'Backend / API',
    'AI or automation',
    'Something else',
] as const;
