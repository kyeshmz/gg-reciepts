/**
 * Where the recipe source lives on GitHub. Set `PUBLIC_REPO_URL` in `.env`
 * (or your Cloudflare Pages build environment) to override.
 *
 * Default points at a placeholder so the UI renders during local dev — replace
 * this when the repo is actually pushed.
 */
export const REPO_URL =
  import.meta.env.PUBLIC_REPO_URL ?? "https://github.com/kyeshmz/gg-reciepts";

export const REPO_BRANCH =
  import.meta.env.PUBLIC_REPO_BRANCH ?? "main";

/**
 * Build the GitHub "new file" URL with a JSON template prefilled into the
 * editor — opens straight into a fork-and-PR flow for the submitter.
 */
export function newRecipePrUrl() {
  const template = {
    name: "My Recipe Name",
    category: "public",
    summary: "One-sentence description of when this recipe shines.",
    whenToUse: "Concrete examples — e.g. company-wide announcements, support inbox.",
    access: {
      contactOwners: { owners: true, managers: true, members: true, org: true, external: false },
      viewConvos:    { owners: true, managers: true, members: true, org: true, external: false },
      post:          { owners: true, managers: true, members: true, org: true, external: false },
      viewMembers:   { owners: true, managers: true, members: true, org: true, external: false },
      manageMembers: { owners: true, managers: false, members: false, org: false },
    },
    joinPolicy: "invite",
    allowExternal: false,
    caveat: "Optional — drop this field if there's no cost or dependency to flag.",
    notes: "Optional — extra setup tips, gotchas, related Admin-console settings.",
  };

  const value = encodeURIComponent(JSON.stringify(template, null, 2));
  const filename = "my-recipe.json";

  return `${REPO_URL}/new/${REPO_BRANCH}/src/content/recipes?filename=${filename}&value=${value}`;
}

export function newRecipeIssueUrl() {
  return `${REPO_URL}/issues/new?template=new-recipe.yml`;
}
