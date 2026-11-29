import type { Project, Testimonial } from '../types';
import { projects } from '../data/projects';
import { testimonials } from '../data/testimonials';

const filled = (s?: string) => typeof s === 'string' && s.trim().length > 0;

/** Set to true to require at least one approved screenshot before a project can be published. */
const REQUIRE_SCREENSHOTS = false;

/** All text of a project that could appear on the public website. */
export function publicText(p: Project): string {
    return [
        p.slug,
        p.title,
        p.industry,
        p.summary,
        p.challenge,
        p.solution,
        p.contribution,
        ...(p.features ?? []),
        ...(p.technologies ?? []),
        ...(p.screenshots ?? []).flatMap((s) => [s.src, s.alt, s.caption]),
        ...(p.outcomes ?? []).map((o) => o.label),
        p.disclosure.mode === 'anonymised' ? p.disclosure.publicDescriptor : undefined,
    ]
        .filter(Boolean)
        .join('\n')
        .toLowerCase();
}

/** Problems that prevent a project from being shown publicly. */
export function getProjectIssues(p: Project): string[] {
    const issues: string[] = [];
    if (!filled(p.summary)) issues.push('summary missing');
    if (!filled(p.industry)) issues.push('industry missing');
    if (!filled(p.challenge)) issues.push('challenge missing');
    if (!filled(p.solution)) issues.push('solution missing');
    if (!filled(p.contribution)) issues.push('NodeStudio contribution missing');
    if (!p.features?.length) issues.push('key features missing');
    if (!p.technologies?.length) issues.push('technologies missing (must be confirmed)');
    if (REQUIRE_SCREENSHOTS && !p.screenshots?.length) issues.push('no approved screenshots');

    if (p.origin === 'client' && p.disclosure.mode === 'not-applicable')
        issues.push('client project needs a disclosure mode (named or anonymised)');
    if (p.origin === 'independent' && p.disclosure.mode !== 'not-applicable')
        issues.push('independent project should use disclosure mode not-applicable');
    if (p.disclosure.mode === 'anonymised' && !filled(p.disclosure.publicDescriptor))
        issues.push('anonymised project needs a public descriptor');

    if (p.disclosure.mode === 'anonymised') {
        const text = publicText(p);
        for (const term of p.internal.confidentialTerms) {
            if (term && text.includes(term.toLowerCase()))
                issues.push(`confidential term "${term}" appears in public content`);
        }
    }
    return issues;
}

export function getPublishedProjects(): Project[] {
    return projects.filter((p) => p.status === 'published' && getProjectIssues(p).length === 0);
}

export function getProjectBySlug(slug: string): Project | undefined {
    return getPublishedProjects().find((p) => p.slug === slug);
}

export function getPublishedTestimonials(): Testimonial[] {
    const live = new Set(getPublishedProjects().map((p) => p.slug));
    return testimonials.filter(
        (t) =>
            t.status === 'published' &&
            filled(t.quote) &&
            filled(t.authorName) &&
            (!t.projectSlug || live.has(t.projectSlug))
    );
}
