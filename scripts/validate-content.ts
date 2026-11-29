import { projects } from "../src/data/projects";
import { testimonials } from "../src/data/testimonials";
import { getProjectIssues } from "../src/lib/content";

let errors = 0;
const log = (s: string) => console.log(s);

log("\nNodeStudio content validation\n");

const slugs = new Set<string>();
for (const p of projects) {
  if (slugs.has(p.slug)) {
    log(`  ERROR  duplicate slug: ${p.slug}`);
    errors++;
  }
  slugs.add(p.slug);

  const issues = getProjectIssues(p);
  if (p.status === "published" && issues.length) {
    errors++;
    log(`  ERROR  [published] ${p.slug}`);
    issues.forEach((i) => log(`           - ${i}`));
  } else if (p.status === "draft") {
    // Leak check applies to drafts too.
    const leaks = issues.filter((i) => i.startsWith("confidential term"));
    if (leaks.length) {
      errors++;
      log(`  ERROR  [draft] ${p.slug}`);
      leaks.forEach((i) => log(`           - ${i}`));
    }
    log(`  hidden [draft] ${p.slug}: ${issues.length} item(s) outstanding`);
  }
}

for (const t of testimonials) {
  if (t.status === "published") {
    if (!t.quote.trim() || !t.authorName.trim()) {
      errors++;
      log(`  ERROR  testimonial ${t.id}: quote and authorName are required`);
    }
    if (t.projectSlug && !slugs.has(t.projectSlug)) {
      errors++;
      log(`  ERROR  testimonial ${t.id}: unknown projectSlug ${t.projectSlug}`);
    }
  }
}

const live = projects.filter((p) => p.status === "published").length;
log(`\n  ${projects.length} projects, ${live} marked published, ${testimonials.length} testimonials.`);
if (errors) {
  log(`\n  ${errors} error(s). Build stopped.\n`);
  process.exit(1);
}
log("  OK\n");
