import type { APIRoute } from "astro";
import { getCatalogue } from "../lib/catalogue";
import { en } from "../i18n/en";

export const GET: APIRoute = async ({ site }) => {
  const prompts = await getCatalogue();
  const lines = [
    "# Sidequest",
    "",
    "> A small collection of self-contained English prompts and skills for useful work on a codebase.",
    ">",
    `> ${en.criteria}? ${en.portable} ${en.method} ${en.evidence} ${en.control}`,
    "",
    // Keep selection cheap by loading full instructions only on activation, as in
    // https://agentskills.io/client-implementation/adding-skills-support and https://llmstxt.org/.
    "When asked to run the catalogue, inspect the project instructions, entry points and relevant code. Use the descriptions below to rate every task for this project. Give one short reason per rating, citing a project detail.",
    "",
    "- Useful means you found a concrete need or risk and the task can help address it.",
    "- Neutral means you found a specific scenario you can check, but the benefit is uncertain.",
    "- Not applicable means there is no relevant scenario, a required input is missing, or the work is already covered. Skip it.",
    "",
    "Show the ranking in the user's language. If no tasks apply, explain why and stop. Respect the user's scope, project rules and any questions the prompts require throughout the run.",
    "",
    "1. Investigate every useful task in descending order of expected benefit, then every neutral task, one at a time. Read each linked prompt in full just before investigating it. Work from the same unchanged codebase. Defer all edits, including refactors, until you have finished the investigation. Record evidence for and against each finding. Keep hypotheses separate from confirmed problems.",
    "",
    "2. Map related findings across tasks. For each confirmed problem, identify the affected behavior, evidence, cause if known and a way to verify the fix. Group symptoms only when the evidence supports a shared cause. Resolve conflicting recommendations and flag any remaining uncertainty.",
    "",
    "3. Show the map and a short plan in the user's language before editing. Put prerequisites first, explain which changes depend on them and prioritize independent work by impact and risk. Include an end-to-end check when several changes affect the same outcome. If no changes are justified, report what you checked and stop.",
    "",
    "4. Proceed with the authorized work in plan order. Keep analysis prompts read-only. If the user asked you to fix confirmed bugs as part of this run, implement those fixes now as a separate step. Follow each implementation prompt when its turn comes. If blocked, record why and continue with independent work.",
    "",
    "5. Verify each change as you go. Revisit the remaining plan and drop redundant work only after checking that the symptoms are gone. Run the combined checks and report what changed, what you verified, unresolved risks and any checks you could not complete.",
    "",
    "## Prompts",
    "",
    ...prompts.map(prompt => {
      const { title, description, outcome } = prompt.content.en;
      const { source, author, adaptedFrom } = prompt;
      const credit = adaptedFrom ? `${en.adaptedFrom} ${author} (${adaptedFrom.url})` : author;
      const inspiration = adaptedFrom?.inspiredBy ? ` ${en.inspiredBy} ${adaptedFrom.inspiredBy}.` : "";
      const attribution = source ? ` Original: ${source.originalUrl}. Saved: ${source.savedAt}; revision: ${source.revision}.` : "";
      const status = source && source.update.state !== "current" ? ` ${en[source.update.state]} ${en[source.update.reason]} Checked: ${source.update.checkedAt}.` : "";
      return `- [${title}](${new URL(prompt.rawPath, site)}): ${credit}.${inspiration} ${description} ${outcome}${attribution}${status}`;
    }),
    "",
    "## Optional",
    "",
    ...prompts.flatMap(prompt => prompt.source ? [`- [${prompt.content.en.title}: license](${new URL(prompt.source.license.rawPath, site)}): license for the saved third-party skill.`] : []),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
