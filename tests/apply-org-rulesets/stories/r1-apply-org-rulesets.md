# r1. [Upserting org rulesets to GitHub](r1-apply-org-rulesets.test.ts)

## r1.1 discovering ruleset files

### r1.1.1 applies every json file in name order

### r1.1.2 ignores files that are not json

## r1.2 upserting each ruleset against the live org

### r1.2.1 creates a ruleset the org does not have yet

### r1.2.2 updates an existing ruleset from a later API page through its live id

### r1.2.3 matches live rulesets by declared name not by file name

## r1.3 reporting invalid rulesets

### r1.3.1 the command fails when the first ruleset contains invalid JSON

**Feature** — A malformed ruleset must make the automation report a failed run so maintainers can correct it.

**Test** — Run the command against one malformed file and a simulated GitHub CLI. Check for an error, exit code 1 and no write requests.
