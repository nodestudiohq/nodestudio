export type PublishStatus = 'draft' | 'published';

/* ---------- Projects ---------- */

export type ProjectCategory = 'web-app' | 'erp' | 'cms' | 'mobile' | 'ai' | 'backend' | 'automation';

export type ProjectOrigin = 'client' | 'independent';

/**
 * Per-project client disclosure.
 * - named: the client has given permission to be named publicly.
 * - anonymised: only `publicDescriptor` may appear publicly.
 * - not-applicable: independent (own) projects.
 */
export type ClientDisclosure =
    | { mode: 'named'; clientName: string; permissionConfirmed: true }
    | { mode: 'anonymised'; publicDescriptor: string }
    | { mode: 'not-applicable' };

export interface ProjectScreenshot {
    /** Path under /public, e.g. /projects/my-slug/dashboard.webp */
    src: string;
    alt: string;
    /** Must be literally `true`: only approved, genuine screenshots are allowed. */
    approved: true;
    /** Must be literally `true`: confidential / personal data has been redacted. */
    redactionConfirmed: true;
    caption?: string;
}

export interface VerifiedOutcome {
    label: string;
    /** Must be literally `true`. Unverified outcomes cannot be typed in. */
    verified: true;
    source?: string;
}

/** Never rendered publicly. */
export interface ProjectInternal {
    /** Missing information. Surfaced only by `npm run validate:content`. */
    todo: string[];
    /** Names/terms that must never appear in public text for anonymised projects. */
    confidentialTerms: string[];
    notes?: string;
}

export interface Project {
    slug: string;
    /** Public title. For anonymised projects this must be a generic descriptor. */
    title: string;
    category: ProjectCategory;
    origin: ProjectOrigin;
    disclosure: ClientDisclosure;
    status: PublishStatus;

    industry?: string;
    summary?: string;
    challenge?: string;
    solution?: string;
    features?: string[];
    /** What NodeStudio did on this project. */
    contribution?: string;
    technologies?: string[];
    liveStatus?: 'live' | 'delivered' | 'in-development';
    screenshots?: ProjectScreenshot[];
    outcomes?: VerifiedOutcome[];

    internal: ProjectInternal;
}

/* ---------- Testimonials ---------- */

export interface Testimonial {
    id: string;
    quote: string;
    authorName: string;
    authorRole?: string;
    organisation?: string;
    projectSlug?: string;
    /** Written permission to publish. Must be literally `true`. */
    permission: { granted: true; confirmedOn: string };
    status: PublishStatus;
}

/* ---------- Services & FAQs ---------- */

export type ServiceTier = 'primary' | 'supporting';

export interface Service {
    slug: string;
    tier: ServiceTier;
    order: number;
    title: string;
    summary: string;
}

export interface Faq {
    question: string;
    answer: string;
}

export interface Service {
    slug: string;
    tier: ServiceTier;
    order: number;
    title: string;
    summary: string;
    whatItIs: string;
    problem: string;
    whoNeedsIt: string[];
    deliverables: string[];
    capabilities: string[];
}
