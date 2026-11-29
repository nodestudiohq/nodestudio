import type { MetadataRoute } from 'next';
import { SITE } from '../lib/constants';
import { getPublishedProjects } from '../lib/content';

export default function sitemap(): MetadataRoute.Sitemap {
    const projects = getPublishedProjects();
    const now = new Date();
    const routes = ['', '/services', '/about', '/contact', '/privacy'];
    if (projects.length > 0) routes.push('/work');

    return [
        ...routes.map((path) => ({
            url: `${SITE.url}${path}`,
            lastModified: now,
            priority: path === '' ? 1 : 0.7,
        })),
        ...projects.map((p) => ({
            url: `${SITE.url}/work/${p.slug}`,
            lastModified: now,
            priority: 0.6,
        })),
    ];
}
