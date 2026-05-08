<!--
Thanks for contributing a recipe!

Recipe submissions MUST include a JSON file under `src/content/recipes/`.
PRs without one will be closed unless they're a code/docs change.

The JSON file is the source of truth — the rendered card, matrix, and
metadata are all derived from it at build time. The Zod schema in
`src/content.config.ts` is validated by CI on every PR.
-->

## What is this PR?

- [ ] Adding a new recipe
- [ ] Updating an existing recipe
- [ ] Code / docs / build change (no recipe touched)

## Checklist (recipe submissions)

If you ticked **adding** or **updating** above, every box below must be checked
before this PR can merge:

- [ ] A JSON file exists at `src/content/recipes/<slug>.json`
- [ ] `name`, `category`, `summary`, `whenToUse`, `access`, `joinPolicy`, `allowExternal` are all set
- [ ] `category` is one of `public` / `internal` / `dev` / `external`
- [ ] `joinPolicy` is one of `ask` / `open` / `invite`
- [ ] `access.manageMembers` does NOT have an `external` key (it's the only row that doesn't)
- [ ] `caveat` is filled in **if** the recipe has a non-obvious cost, dependency, or "fine print" gotcha
- [ ] `pnpm build` passes locally
- [ ] CI on this PR is green (the schema-validation workflow will run automatically)

## Why this recipe?

<!-- One or two sentences: what use case does this fill that the existing
recipes don't? -->

## Notes for reviewers

<!-- Anything maintainers should double-check — e.g. a non-default audience
choice you made, or a caveat you're unsure how to phrase. -->
