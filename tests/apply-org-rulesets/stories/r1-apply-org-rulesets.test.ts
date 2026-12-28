// @story
import { describe, expect, test } from './stories.ts';

describe('r1.1 discovering ruleset files', () => {
  test('r1.1.1 applies every json file in name order', async ({ logs, org, rulesets }) => {
    await org.setLiveRulesets([]);
    await rulesets.writeRuleset('branch-baseline.json', 'beta');
    await rulesets.writeRuleset('admin-lockdown.json', 'alpha');

    await rulesets.apply();

    expect(logs.mock.calls.flat()).toEqual(["created org ruleset 'alpha'", "created org ruleset 'beta'"]);
  });

  test('r1.1.2 ignores files that are not json', async ({ org, rulesets }) => {
    await org.setLiveRulesets([]);
    await rulesets.write('README.md', 'not a ruleset');
    await rulesets.writeRuleset('baseline.json', 'alpha');

    await rulesets.apply();

    expect(await org.upsertCommands()).toHaveLength(1);
  });
});

describe('r1.2 upserting each ruleset against the live org', () => {
  test('r1.2.1 creates a ruleset the org does not have yet', async ({ logs, org, rulesets }) => {
    await org.setLiveRulesets([{ id: 7, name: 'beta' }]);
    await rulesets.writeRuleset('baseline.json', 'alpha');

    await rulesets.apply();

    expect(await org.upsertCommands()).toEqual([expect.stringMatching(/--method POST orgs\/zyplux\/rulesets$/)]);
    expect(logs.mock.calls.flat()).toEqual(["created org ruleset 'alpha'"]);
  });

  test('r1.2.2 updates an existing ruleset from a later API page through its live id', async ({
    logs,
    org,
    rulesets,
  }) => {
    await org.setLiveRulesets([
      { id: 7, name: 'beta' },
      { id: 42, name: 'alpha' },
    ]);
    await rulesets.writeRuleset('baseline.json', 'alpha');

    await rulesets.apply();

    expect(await org.upsertCommands()).toEqual([expect.stringMatching(/--method PUT orgs\/zyplux\/rulesets\/42$/)]);
    expect(logs.mock.calls.flat()).toEqual(["updated org ruleset 'alpha' (#42)"]);
  });

  test('r1.2.3 matches live rulesets by declared name not by file name', async ({ logs, org, rulesets }) => {
    await org.setLiveRulesets([{ id: 9, name: 'alpha' }]);
    await rulesets.writeRuleset('some-other-file-name.json', 'alpha');

    await rulesets.apply();

    expect(logs.mock.calls.flat()).toEqual(["updated org ruleset 'alpha' (#9)"]);
  });
});

describe('r1.3 reporting invalid rulesets', () => {
  test('r1.3.1 the command fails when the first ruleset contains invalid JSON', async ({ org, rulesets }) => {
    await org.setLiveRulesets([]);
    await rulesets.write('broken.json', '{');
    const { errors, exitCode } = await rulesets.runCli();
    expect(exitCode).toBe(1);
    expect(errors).toEqual([expect.stringMatching(/^error: .+/u)]);
    expect(await org.upsertCommands()).toEqual([]);
  });
});
