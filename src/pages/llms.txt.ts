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
    "Show the ranking in the user's language. Run every useful task in descending order of expected benefit, then every neutral task, one at a time. If none apply, explain why and stop.",
    "",
    "Read each linked prompt in full just before running it. Respect the user's scope, project rules and any questions the prompt requires. Keep analysis tasks read-only. If blocked, record why and continue with independent tasks. Finish with results, changes and any outstanding checks.",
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
