// My merged pull requests to other projects: the one list behind the homepage's Merged upstream
// section and the /open-source page. Merged only; a pull request still in review joins once it merges.
// Each note restates its pull request, and the sources are listed in docs/evidence.md.
// A note may mark code with backticks.

export interface PullRequest {
  project: string;
  number: number;
  href: string;
  note: string;
  /** When GitHub recorded the merge, in UTC. */
  merged: string;
  /** Its place on the homepage, which shows only these. */
  featured?: number;
}

const pullRequests: PullRequest[] = [
  { project: 'Pact Go', number: 703, href: 'https://github.com/pact-foundation/pact-go/pull/703', merged: '2026-12-22T02:04:45Z', note: 'A `Port` set in `MockHTTPProviderConfig` now holds for every test on that provider, instead of only the first. Fixes issue #475, open since 2024.' },
  { project: 'Mocha', number: 6497, href: 'https://github.com/mochajs/mocha/pull/6497', merged: '2026-12-21T17:18:02Z', note: 'Mocha now fails with an error that names the file when a test file never finishes loading, instead of exiting with success and no output. Fixes issue #4948, open since 2022.' },
  { project: 'CodeceptJS', number: 5937, href: 'https://github.com/codeceptjs/CodeceptJS/pull/5937', merged: '2026-12-21T12:38:28Z', note: 'With `mocha.retries` set, failing scenarios from `.feature` files are now retried like classic scenarios. Part of issue #2961.' },
  { project: 'TestNG', number: 3801, href: 'https://github.com/testng-team/testng/pull/3801', merged: '2026-12-20T15:07:25Z', note: 'The per-class JUnit reports now list the test methods an excluded group leaves out, as skipped, the way they already listed disabled ones, for a bug reported in 2018 (issue #1830).' },
  { project: 'Test Reporter', number: 909, href: 'https://github.com/dorny/test-reporter/pull/909', merged: '2026-12-20T12:42:07Z', note: 'A Dart or Flutter test file that fails to load now shows up as a failed test, instead of a green report with no tests. Fixes issue #474, open since 2024.' },
  { project: 'pytest', number: 15492, href: 'https://github.com/pytest-dev/pytest/pull/15492', merged: '2026-12-20T09:19:47Z', note: 'Attributes recorded with `record_xml_attribute` now reach the JUnit XML report when the tests run under pytest-xdist. Fixes issue #8654, open since 2020.' },
  { project: 'Ginkgo', number: 1717, href: 'https://github.com/onsi/ginkgo/pull/1717', merged: '2026-12-19T15:22:40Z', note: '`ginkgo unfocus` now removes only `Focus` decorators, instead of every identifier named `Focus` and the character after it. Fixes issue #1716.' },
  { project: 'Gomega', number: 953, href: 'https://github.com/onsi/gomega/pull/953', merged: '2026-12-19T15:21:27Z', note: '`HaveHTTPStatus`, `HaveHTTPBody` and `HaveHTTPHeaderWithValue` now fail with their usual error on a nil response instead of panicking. Fixes issue #952.' },
  { project: 'GreenMail', number: 1184, href: 'https://github.com/greenmail-mail-test/greenmail/pull/1184', merged: '2026-12-19T07:47:36Z', note: 'IMAP `SEARCH FROM`, `TO`, `CC` and `BCC` now match part of an address or a display name, ignoring case, as RFC 3501 describes.' },
  { project: 'Robot Framework Browser', number: 5748, href: 'https://github.com/MarketSquare/robotframework-browser/pull/5748', merged: '2026-12-18T19:31:39Z', note: '`Wait For Elements State` with `stable` and no timeout now waits within one browser timeout, instead of up to twice it. Fixes issue #5746.' },
  { project: 'Ginkgo', number: 1714, href: 'https://github.com/onsi/ginkgo/pull/1714', merged: '2026-12-14T13:29:35Z', note: 'Ginkgo now stops with an error on a package argument that doesn’t exist, such as the `2` in `ginkgo -p 2`, instead of quietly skipping it. Fixes issue #1397.' },
  { project: 'Ginkgo', number: 1713, href: 'https://github.com/onsi/ginkgo/pull/1713', merged: '2026-12-14T13:16:36Z', note: 'In an ordered container, the outer `AfterAll` and `DeferCleanup` now run when a nested `BeforeAll` skips the last spec. Fixes issue #980, open since 2022.' },
  { project: 'TestNG', number: 3798, href: 'https://github.com/testng-team/testng/pull/3798', merged: '2026-12-14T07:44:55Z', note: 'Each call of a method that runs more than once now gets its own date in `ISuite.getAllInvokedMethods`, not the date of its last call. Fixes issue #3785.' },
  { project: 'TestNG', number: 3799, href: 'https://github.com/testng-team/testng/pull/3799', merged: '2026-12-14T07:42:08Z', note: 'JUnit reports now list results of the same priority in the order they started, as testng-results.xml already did. Fixes issue #421, open since 2013.' },
  { project: 'Allure 3', number: 1385, href: 'https://github.com/allure-framework/allure3/pull/1385', merged: '2026-12-07T07:36:35Z', note: 'In the Awesome report, Ctrl/Cmd+C, Ctrl/Cmd+F and other browser shortcuts work again instead of being swallowed by tree navigation. Fixes issue #1369.' },
  { project: 'TestNG', number: 3637, href: 'https://github.com/testng-team/testng/pull/3637', merged: '2026-11-30T10:52:08Z', featured: 2, note: 'The HTML report’s total running time no longer adds up tests that ran in parallel. Fixes issue #1423, open since 2017.' },
  { project: 'TestNG', number: 3638, href: 'https://github.com/testng-team/testng/pull/3638', merged: '2026-11-30T10:50:39Z', featured: 3, note: 'Class path entries reached through a symbolic link now match on Windows too, which turned TestNG’s Windows CI green again.' },
  { project: 'TestNG', number: 3636, href: 'https://github.com/testng-team/testng/pull/3636', merged: '2026-11-28T17:02:13Z', note: 'The parallel data-provider test now runs on all three thread-pool modes. Fixes issue #3623.' },
  { project: 'TestNG docs', number: 89, href: 'https://github.com/testng-team/testng-team.github.io/pull/89', merged: '2026-11-25T13:36:10Z', note: 'The docs now say what `testng.test.classpath` does: it narrows the class path that TestNG scans.' },
  { project: 'TestNG', number: 3622, href: 'https://github.com/testng-team/testng/pull/3622', merged: '2026-11-25T13:31:17Z', featured: 1, note: 'Package scans now match each class path entry through its canonical path, for a bug reported in 2014 (issue #573).' },
  { project: 'TestNG', number: 3605, href: 'https://github.com/testng-team/testng/pull/3605', merged: '2026-11-24T08:11:06Z', note: 'The parallel data-provider test now checks that all 2,000 results arrive.' },
  { project: 'Maestro', number: 3577, href: 'https://github.com/mobile-dev-inc/Maestro/pull/3577', merged: '2026-09-14T09:54:44Z', note: 'Fixed a dead link in the docs.' },
];

/** Every merged pull request, newest first. */
export const merged = [...pullRequests].sort((a, b) => Date.parse(b.merged) - Date.parse(a.merged));

/** The ones the homepage shows, in their homepage order. */
export const featured = pullRequests.filter(item => item.featured !== undefined).sort((a, b) => (a.featured ?? 0) - (b.featured ?? 0));

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
/** The month of the merge in UTC, such as "Nov 2026". */
export const mergedMonth = (item: PullRequest) => {
  const date = new Date(item.merged);
  return `${months[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
};

/** The note split into plain text and code, so the code can be set as code. */
export const noteParts = (note: string) => note.split('`').map((text, index) => ({ text, code: index % 2 === 1 }));
