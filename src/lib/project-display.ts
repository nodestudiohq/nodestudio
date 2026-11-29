import type { Project, ProjectCategory } from '../types';

export const CATEGORY_LABEL: Record<ProjectCategory, string> = {
    'web-app': 'Web application',
    erp: 'Business software / ERP',
    cms: 'CMS / publishing',
    mobile: 'Mobile',
    ai: 'AI',
    backend: 'Backend / API',
    automation: 'Automation',
};

/** The only way a client may be referred to publicly. */
export function clientLabel(p: Project): string {
    switch (p.disclosure.mode) {
        case 'named':
            return p.disclosure.clientName;
        case 'anonymised':
            return p.disclosure.publicDescriptor;
        default:
            return 'Independent project by NodeStudio';
    }
}

export const LIVE_STATUS_LABEL = {
    live: 'Live',
    delivered: 'Delivered',
    'in-development': 'In development',
} as const;
