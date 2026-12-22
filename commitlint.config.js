'use strict';

const IS_DBOT = (
  process.env.GITHUB_REF ||
  process.env.BUILDKITE_BRANCH ||
  ''
).includes('dependabot');

const IS_MERGEQUEUE = (process.env.GITHUB_REF || '').includes(
  'gh-readonly-queue'
);

const ignoreLength = IS_MERGEQUEUE || IS_DBOT;

module.exports = {
  extends: ['@commitlint/config-conventional'],
  // IS_DBOT keys on the branch name, so it misses Dependabot commits carried on
  // another branch, such as a fix PR stacked on the bot's branch.
  ignores: [
    /** @param {string} message */
    (message) =>
      /^Signed-off-by: dependabot\[bot\] <support@github\.com>$/m.test(message),
  ],
  rules: {
    'body-max-line-length': [2, 'always', ignoreLength ? Infinity : 100],
    'footer-max-line-length': [2, 'always', ignoreLength ? Infinity : 100],
    'header-max-length': [2, 'always', ignoreLength ? Infinity : 100],
  },
};
