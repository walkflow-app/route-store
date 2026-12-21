// What of the agent pipeline differs in this repository; agent-pipeline.mjs itself is the same file in walkflow, ftms-treadmill
// and route-store. The belt-code lists are in paths.mjs.

export const HOME = 'walkflow-app/route-store';

/** What `main` needs green. check.yml: `released-app` gates the index job too, so a route the newest app release refuses must not be merged */
export const REQUIRED_CHECKS = ['check', 'tests', 'released-app'];

/** A fix of remarks up to this many lines is merged without another review (0: never) */
export const UNREVIEWED_LINES = 0;

/** Never merged by an agent: the rules (CLAUDE.md, .claude/, .github/), the store checks and their tests (scripts/, tests/) and the
 *  index CI writes: the stop list of meta process/PRINCIPLES.md. A deny list */
export const PROTECTED = [
  /^\.github\//, /^\.claude\//, /(^|\/)CLAUDE\.md$/, /^scripts\//, /^tests\//,
  // index.json is written by CI after the merge (a pull request that carries it is refused by the check)
  /^index\.json$/,
  // The instructions (Adding a route, How the checks work, Reviewing a route) live in the README
  /^README\.md$/,
];

/** The checklist of the treadmill checks is in walkflow
 *  @type {string | null} */
export const CHECKLIST = null;

/** Only the app depends on the library that drives the belt
 *  @type {string | null} */
export const LIBRARY = null;
