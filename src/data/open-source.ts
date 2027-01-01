import record from './merged-pulls.json';

// My merged pull requests to other projects, behind the homepage's Merged upstream section and the
// /open-source page. Merged only; a pull request still in review stays off the site.
// The ten below are the ones I would point to first, in that order, and the homepage shows the first
// three. Each note restates its pull request, and the sources are listed in docs/evidence.md. A note
// may mark code with backticks.
// merged-pulls.json holds every merged pull request by project, with the titles and merge times GitHub
// had on the day in `counted`. The site says "100+" and links to GitHub for the current list, so the
// file does not have to follow every merge.

export interface PullRequest {
  project: string;
  number: number;
  href: string;
  note: string;
  /** When GitHub recorded the merge, in UTC. */
  merged: string;
}

/** The ones to read first, in order. */
export const highlights: PullRequest[] = [
  { project: 'TestNG', number: 3622, href: 'https://github.com/testng-team/testng/pull/3622', merged: '2026-11-25T13:31:17Z', note: 'Package scans now match each class path entry through its canonical path, for a bug reported in 2014 (issue #573).' },
  { project: 'pytest', number: 15492, href: 'https://github.com/pytest-dev/pytest/pull/15492', merged: '2026-12-20T09:19:47Z', note: 'Attributes recorded with `record_xml_attribute` now reach the JUnit XML report when the tests run under pytest-xdist. Fixes issue #8654, open since 2020.' },
  { project: 'REST Assured', number: 2098, href: 'https://github.com/rest-assured/rest-assured/pull/2098', merged: '2026-12-24T20:47:49Z', note: 'RestAssuredMockMvc no longer clears a Spring Security context that the test set itself, so a second request still runs as the same user. Fixes issue #1617, open since 2022.' },
  { project: 'Mocha', number: 6497, href: 'https://github.com/mochajs/mocha/pull/6497', merged: '2026-12-21T17:18:02Z', note: 'Mocha now fails with an error that names the file when a test file never finishes loading, instead of exiting with success and no output. Fixes issue #4948, open since 2022.' },
  { project: 'Ginkgo', number: 1713, href: 'https://github.com/onsi/ginkgo/pull/1713', merged: '2026-12-14T13:16:36Z', note: 'In an ordered container, the outer `AfterAll` and `DeferCleanup` now run when a nested `BeforeAll` skips the last spec. Fixes issue #980, open since 2022.' },
  { project: 'JMeter Plugins', number: 935, href: 'https://github.com/undera/jmeter-plugins/pull/935', merged: '2026-12-22T18:57:28Z', note: 'The percentile criterion of AutoStop now counts every sample, instead of only one per second, so a slow P90 no longer goes unnoticed.' },
  { project: 'Jenkins Performance plugin', number: 540, href: 'https://github.com/jenkinsci/performance-plugin/pull/540', merged: '2026-12-22T20:35:07Z', note: 'With errored samples excluded, the average response time is now divided by the samples it counts, instead of by all of them. Fixes issue #495, open since 2019.' },
  { project: 'Pact Go', number: 703, href: 'https://github.com/pact-foundation/pact-go/pull/703', merged: '2026-12-22T02:04:45Z', note: 'A `Port` set in `MockHTTPProviderConfig` now holds for every test on that provider, instead of only the first. Fixes issue #475, open since 2024.' },
  { project: 'Allure 3', number: 1385, href: 'https://github.com/allure-framework/allure3/pull/1385', merged: '2026-12-07T07:36:35Z', note: 'In the Awesome report, Ctrl/Cmd+C, Ctrl/Cmd+F and other browser shortcuts work again instead of being swallowed by tree navigation. Fixes issue #1369.' },
  { project: 'Test Reporter', number: 909, href: 'https://github.com/dorny/test-reporter/pull/909', merged: '2026-12-20T12:42:07Z', note: 'A Dart or Flutter test file that fails to load now shows up as a failed test, instead of a green report with no tests. Fixes issue #474, open since 2024.' },
];

/** The ones the homepage shows. */
export const featured = highlights.slice(0, 3);

/** Every merged pull request by project: most pull requests first, then by name. */
export const projects = record.projects.map(({ project, repository, pulls }) => ({
  project,
  repository,
  pulls: pulls.map(pull => ({ ...pull, href: `https://github.com/${repository}/pull/${pull.number}` })),
}));

/** The day the record was counted, as YYYY-MM-DD. */
export const counted = record.counted;
export const total = projects.reduce((sum, item) => sum + item.pulls.length, 0);
/** The count the site quotes, rounded down to a hundred so that it stays true as more merge. */
export const roundTotal = `${Math.floor(total / 100) * 100}+`;
/** The same search on GitHub, always current. */
export const currentList = 'https://github.com/search?q=is%3Apr+is%3Amerged+author%3AMohanad49+-user%3AMohanad49+-user%3AAhmedWaleedElFar&type=pullrequests';

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
/** The month of the merge in UTC, such as "Nov 2026". */
export const mergedMonth = (item: PullRequest) => {
  const date = new Date(item.merged);
  return `${months[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
};

/** The note split into plain text and code, so the code can be set as code. */
export const noteParts = (note: string) => note.split('`').map((text, index) => ({ text, code: index % 2 === 1 }));
