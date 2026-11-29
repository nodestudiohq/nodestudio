import { BUDGET_OPTIONS, PROJECT_TYPE_OPTIONS } from './constants';

export type EnquiryInput = {
    name: string;
    email: string;
    company: string;
    projectType: string;
    budget: string;
    description: string;
    /** Honeypot. Real visitors never fill this. */
    website: string;
};

export type EnquiryErrors = Partial<Record<keyof EnquiryInput, string>>;

export const EMPTY_ENQUIRY: EnquiryInput = {
    name: '',
    email: '',
    company: '',
    projectType: '',
    budget: '',
    description: '',
    website: '',
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEnquiry(raw: unknown): { ok: true; data: EnquiryInput } | { ok: false; errors: EnquiryErrors } {
    const r = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
    const str = (k: keyof EnquiryInput) => (typeof r[k] === 'string' ? (r[k] as string).trim() : '');

    const data: EnquiryInput = {
        name: str('name'),
        email: str('email'),
        company: str('company'),
        projectType: str('projectType'),
        budget: str('budget'),
        description: str('description'),
        website: str('website'),
    };

    const errors: EnquiryErrors = {};
    if (data.name.length < 2) errors.name = 'Please enter your name.';
    else if (data.name.length > 100) errors.name = 'Name is too long.';

    if (!EMAIL_RE.test(data.email) || data.email.length > 254) errors.email = 'Please enter a valid email address.';

    if (data.company.length > 120) errors.company = 'Company name is too long.';

    if (!(PROJECT_TYPE_OPTIONS as readonly string[]).includes(data.projectType))
        errors.projectType = 'Please choose a project type.';

    if (data.budget && !(BUDGET_OPTIONS as readonly string[]).includes(data.budget))
        errors.budget = 'Please choose one of the listed ranges.';

    if (data.description.length < 20)
        errors.description = 'Please describe the project in at least a couple of sentences.';
    else if (data.description.length > 3000) errors.description = 'Please keep the description under 3,000 characters.';

    if (data.website) errors.website = 'Invalid submission.';

    return Object.keys(errors).length ? { ok: false, errors } : { ok: true, data };
}
