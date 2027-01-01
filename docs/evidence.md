# Content evidence ledger

Project sources verified on 2026-10-22; employment metrics refreshed on 2026-10-23.
This record supports portfolio copy; it is not a claim
that historical test runs were repeated for the new website.

## Source precedence

The owner's supplied resume governs employment, education, contact details, and
workplace scope. Public project source at the commits below governs technical
case studies. The current LinkedIn profile corroborates the professional role
and credentials. Unknown facts stay omitted.

## Retained public sources

| Project | Source commit | Public evidence |
| --- | --- | --- |
| TestPulse | 7d9ac7a3466889265bb0799a2f96aed759481084 | [Pinned README](https://github.com/Mohanad49/testpulse/blob/7d9ac7a3466889265bb0799a2f96aed759481084/README.md) |
| Cal.diy QA Strategy | f7e5dcb77e8098a4f38825900039296b8e11598d | [Pinned README](https://github.com/Mohanad49/caldiy-qa-strategy/blob/f7e5dcb77e8098a4f38825900039296b8e11598d/README.md) |
| LLM Evaluation Harness | 8dcc8334d99e2ed9fdb74bd87405ebd6152564db | [Pinned README](https://github.com/Mohanad49/llm-eval-harness/blob/8dcc8334d99e2ed9fdb74bd87405ebd6152564db/README.md) |

Full public README snapshots are kept in the ignored .research directory for
local copy verification. Public copy links to the retained source commits.

## Claim boundaries

### Professional experience

- Blue Ribbon: 22+ modules, 5,000+ authored cases, 600+ defects driven to resolution,
  and 85% automated regression coverage of the admin portal, as stated in the
  supplied resume. Do not generalize 85% to the complete platform or mobile app.
  The owner explicitly confirmed the updated case and defect totals on 2026-10-23.
  The local DOCX and PDF already contain those totals. The published PDF is an exact
  copy of the owner's resume as updated on 2027-01-01, SHA-256
  340aadf47a621ef37e87c85555839a4f425cab32c390e467e7215943c343dd30 (143,074 bytes).
  Its text differs from the 2026-12-22 version (SHA-256
  30ac87ffc38864aa0e6af78abfe7977d66cdf4faaa9382149def2deea226aefe) in six places the
  owner asked for: "1.5 years" in the summary, Arabic localization and RTL layouts in
  the Blue Ribbon scope and in the skills, the Atos defect in the wording this site
  already uses, "100+ merged pull requests" in the open-source heading, and no C++.
  The 2026-12-22 version had changed only that heading. The 2026-12-10
  version added the ISTQB CT-GenAI certification, to the summary and the
  certifications list. Its
  employment figures are the ones above. The resume is the owner's own document and
  says it fixed #573; the site's pages keep the narrower wording recorded below.
- Atos: 90+ cases across 25 user stories; internship and PDPC project involvement
  retain their stated role and dates. Do not imply sole ownership of the programme.
- Employer art is conceptual. Internal screenshots, production data, and private
  implementation material are not inputs to generated assets or public copy.
- Credentials: ISTQB CTFL 4.0 and the ML specialization are supported by the resume.
  ISTQB CT-GenAI (Testing with Generative AI) is supported by the ESTB result email
  of 2026-12-09: exam 2026-12-03, certified 2026-12-05, certificate code 261201135.
- No claims about money saved, increased revenue, reduced production incidents,
  test execution speedups, team size, or external adoption without further evidence.

### TestPulse

- Four supported input families: JUnit, Playwright, PyTest, Allure.
- Same-commit findings and rolling-window inference are different evidence types.
- Retry information can be unavailable, which is distinct from zero retries.
- The public demo is a static export of real CI results, with its own freshness.
- Quarantine expiry records ageing; it does not automatically re-enable a test.
- No claim of a hosted live API behind the public static dashboard.

### Cal.diy

- Controlled target: Cal.diy v6.2.0 at upstream source
  1c193cca8682b33b9866c792186033f7ef886682, not hosted Cal.com.
- Recorded final audit: API 13/13, BDD 3/3, timezone/DST 14/14, and capacity-one
  contention with one success and 19 expected conflicts. These are dated results.
- Accessibility: one of three surfaces passed and two remained red. Do not turn
  that into a green whole-project badge.
- Two public contract-defect reports exist. Do not call them fixed or accepted
  without checking their current issue state.
- Local Docker latency is not a production performance SLO.

### LLM harness

- Judge measurement: 45 blind human labels, raw agreement 82% with 95% interval
  69-91%, Cohen's kappa 0.51. This small-sample measurement does not generalize.
- Refusal-judge scores are excluded from gates. Other judge dimensions are not
  validated; they must not appear as measured quality results.
- Replay is the default CI mode. Do not describe it as nightly live-provider testing.
- Findings concern the included local-model RAG system, not hosted commercial LLMs.
- Implemented but unused metrics and proposed provider adapters stay out of claims.

## Publication checks still required

- Recheck every source/demo/report link from the final rendered pages.
- Review the final visible copy against this ledger and the supplied resume.
- Ensure development notes and prompt sidecars are not shipped as public assets.

## Merged open-source pull requests

Checked on 2027-01-01 through the GitHub API. The search linked from the site,
`is:pr is:merged author:Mohanad49 -user:Mohanad49 -user:AhmedWaleedElFar`, lists 100
merged pull requests in 37 repositories. The two exclusions are Mohanad49's own
repositories and the AhmedWaleedElFar/31-5allasny-Finance team repository. Pull
requests still in review are left out until they merge.

`src/data/merged-pulls.json` holds all 100 by project, with the title and merge time
the API returned that day. `/open-source` lists them under those titles, with the day
they were counted. Everywhere else the site says "100+", and the page links to the
search for the current list. `src/data/open-source.ts` holds the ten with a written
note. The homepage shows the first three: TestNG #3622, pytest #15492, and REST
Assured #2098.

Seven of those ten notes were already on the site and are sourced in the table below.
The three new ones:

| Pull request | Merged (UTC) | Line on the site |
| --- | --- | --- |
| [rest-assured/rest-assured#2098](https://github.com/rest-assured/rest-assured/pull/2098) | 2026-12-24 20:47 | RestAssuredMockMvc no longer clears a Spring Security context that the test set itself, so a second request still runs as the same user. Says "Fixes #1617", opened 2022-08-24 and now closed. |
| [undera/jmeter-plugins#935](https://github.com/undera/jmeter-plugins/pull/935) | 2026-12-22 18:57 | The percentile criterion of AutoStop counts every sample, instead of only one per second, so a slow P90 no longer goes unnoticed. The pull request gives the numbers: at 500 requests a second it used 1 of the 500. |
| [jenkinsci/performance-plugin#540](https://github.com/jenkinsci/performance-plugin/pull/540) | 2026-12-22 20:35 | With errored samples excluded, the average response time is divided by the samples it counts, instead of by all of them. Says "Fixes #495", opened 2019-12-19. |

### The 22 listed until 2026-12-22

The notes the site had before the list was grouped by project. The homepage column is
the order it used then.

| Pull request | Merged (UTC) | Homepage | Line on the site |
| --- | --- | --- | --- |
| [pact-foundation/pact-go#703](https://github.com/pact-foundation/pact-go/pull/703) | 2026-12-22 02:04 | | A `Port` set in `MockHTTPProviderConfig` holds for every test on that provider, instead of only the first; fixes issue #475, open since 2024 |
| [mochajs/mocha#6497](https://github.com/mochajs/mocha/pull/6497) | 2026-12-21 17:18 | | Mocha fails with an error that names the file when a test file never finishes loading, instead of exiting with success and no output; fixes issue #4948, open since 2022 |
| [codeceptjs/CodeceptJS#5937](https://github.com/codeceptjs/CodeceptJS/pull/5937) | 2026-12-21 12:38 | | With `mocha.retries` set, failing scenarios from `.feature` files are retried like classic scenarios; part of issue #2961 |
| [testng-team/testng#3801](https://github.com/testng-team/testng/pull/3801) | 2026-12-20 15:07 | | The per-class JUnit reports list the test methods an excluded group leaves out, as skipped, the way they already listed disabled ones, for a bug reported in 2018 (issue #1830) |
| [dorny/test-reporter#909](https://github.com/dorny/test-reporter/pull/909) | 2026-12-20 12:42 | | A Dart or Flutter test file that fails to load shows up as a failed test, instead of a green report with no tests; fixes issue #474, open since 2024 |
| [pytest-dev/pytest#15492](https://github.com/pytest-dev/pytest/pull/15492) | 2026-12-20 09:19 | | Attributes recorded with `record_xml_attribute` reach the JUnit XML report when the tests run under pytest-xdist; fixes issue #8654, open since 2020 |
| [onsi/ginkgo#1717](https://github.com/onsi/ginkgo/pull/1717) | 2026-12-19 15:22 | | `ginkgo unfocus` removes only `Focus` decorators, instead of every identifier named `Focus` and the character after it; fixes issue #1716 |
| [onsi/gomega#953](https://github.com/onsi/gomega/pull/953) | 2026-12-19 15:21 | | `HaveHTTPStatus`, `HaveHTTPBody` and `HaveHTTPHeaderWithValue` fail with their usual error on a nil response instead of panicking; fixes issue #952 |
| [greenmail-mail-test/greenmail#1184](https://github.com/greenmail-mail-test/greenmail/pull/1184) | 2026-12-19 07:47 | | IMAP `SEARCH FROM`, `TO`, `CC` and `BCC` match part of an address or a display name, ignoring case, as RFC 3501 describes |
| [MarketSquare/robotframework-browser#5748](https://github.com/MarketSquare/robotframework-browser/pull/5748) | 2026-12-18 19:31 | | `Wait For Elements State` with `stable` and no timeout waits within one browser timeout, instead of up to twice it; fixes issue #5746 |
| [onsi/ginkgo#1714](https://github.com/onsi/ginkgo/pull/1714) | 2026-12-14 13:29 | | Ginkgo stops with an error on a package argument that doesn't exist, such as the `2` in `ginkgo -p 2`, instead of quietly skipping it; fixes issue #1397 |
| [onsi/ginkgo#1713](https://github.com/onsi/ginkgo/pull/1713) | 2026-12-14 13:16 | | In an ordered container, the outer `AfterAll` and `DeferCleanup` run when a nested `BeforeAll` skips the last spec; fixes issue #980, open since 2022 |
| [testng-team/testng#3798](https://github.com/testng-team/testng/pull/3798) | 2026-12-14 07:44 | | Each call of a method that runs more than once gets its own date in `ISuite.getAllInvokedMethods`, not the date of its last call; fixes issue #3785 |
| [testng-team/testng#3799](https://github.com/testng-team/testng/pull/3799) | 2026-12-14 07:42 | | JUnit reports list results of the same priority in the order they started, as testng-results.xml already did; fixes issue #421, open since 2013 |
| [allure-framework/allure3#1385](https://github.com/allure-framework/allure3/pull/1385) | 2026-12-07 07:36 | | In the Awesome report, browser shortcuts such as Ctrl/Cmd+C and Ctrl/Cmd+F work again instead of being swallowed by tree navigation; fixes issue #1369 |
| [testng-team/testng#3637](https://github.com/testng-team/testng/pull/3637) | 2026-11-30 10:52 | 2nd | The HTML report's total running time no longer adds up tests that ran in parallel; fixes issue #1423, open since 2017 |
| [testng-team/testng#3638](https://github.com/testng-team/testng/pull/3638) | 2026-11-30 10:50 | 3rd | Class path entries reached through a symbolic link now match on Windows too, which turned TestNG's Windows CI green again |
| [testng-team/testng#3636](https://github.com/testng-team/testng/pull/3636) | 2026-11-28 17:02 | | The parallel data-provider test now runs on all three thread-pool modes; fixes issue #3623 |
| [testng-team/testng-team.github.io#89](https://github.com/testng-team/testng-team.github.io/pull/89) | 2026-11-25 13:36 | | The docs say what `testng.test.classpath` does: it narrows the class path that TestNG scans |
| [testng-team/testng#3622](https://github.com/testng-team/testng/pull/3622) | 2026-11-25 13:31 | 1st | Package scans match each class path entry through its canonical path, for a bug reported in 2014 (issue #573) |
| [testng-team/testng#3605](https://github.com/testng-team/testng/pull/3605) | 2026-11-24 08:11 | | The parallel data-provider test checks that all 2,000 results arrive |
| [mobile-dev-inc/Maestro#3577](https://github.com/mobile-dev-inc/Maestro/pull/3577) | 2026-09-14 09:54 | | A dead link in the docs is fixed |

- Pact Go #703 says "Fixes #475", and GitHub lists that issue as closed by it. #475
  was opened on 2024-12-27. The pull request tells the maintainers about two changes
  that follow from the fix: `Port` now also wins over `AllowedMockServerPorts` after
  the first test, and a fixed port that is busy fails a later test instead of moving
  it to a random port. The site line covers only the configured port.
- Of the nine merged from 2026-12-18 to 2026-12-21, six say "Fixes" or "Closes"
  their issue, and GitHub lists that issue as closed by them: robotframework-browser
  #5746, gomega #952, ginkgo #1716, pytest #8654 (opened 2020-06-02), test-reporter
  #474 (opened 2024-06-13), and mocha #4948 (opened 2022-11-20). Mohanad49 opened
  gomega #952 and ginkgo #1716 the day before the fixes.
- TestNG #3801 says "Refs #1830", because the issue also asks for the console
  summary to match, which the pull request leaves alone. #1830 was opened on
  2018-06-13 and closed on 2026-12-21, after the merge, so the site says the bug
  was reported in 2018 and does not say the pull request fixed or closed it.
- CodeceptJS #5937 says "Refs #2961" for the first half of that issue, which is
  still open, so the site says "part of issue #2961". It merged into `4.x`, the
  repository's default branch.
- GreenMail #1184 links no issue. The site restates its change and the RFC it
  follows.
- Mocha #6497 names a limit: in parallel mode, worker IPC can keep the event loop
  alive, so a stuck load can still hang. The site line does not claim parallel mode.
- The four pull requests merged on 2026-12-14 each say "Fixes" their issue, and
  GitHub lists that issue as closed by them: #3798 closes #3785 (opened
  2026-12-13), #3799 closes #421 (opened 2013-08-09), ginkgo #1713 closes #980
  (opened 2022-05-18), and ginkgo #1714 closes #1397 (opened 2024-04-26). #1714
  applies to `ginkgo` run, `build`, `watch`, and `labels`; the site names only
  the case from the issue.
- #3637 says "Fixes #1423", and GitHub lists #1423 as closed by it. #1423 was
  opened on 2017-05-01. The PR changes only the total in the report's Times panel:
  overlapping time counts once, and gaps in which no test ran are not counted, so
  the site does not call the total the elapsed time.
- #3638 says the Windows jobs on master failed after #3622 because one row of its
  test (an entry through a symbolic link) ran no tests on JDKs before 24. On the
  #3622 merge, [run 45624436685](https://github.com/testng-team/testng/actions/runs/45624436685)
  failed its JDK 21 Windows job. On the #3638 merge,
  [run 46403764459](https://github.com/testng-team/testng/actions/runs/46403764459)
  passed all four Windows jobs. A later Windows failure on master (2026-12-01) was
  a JDK download checksum, not a test.
- #3636 says "Closes #3623", a maintainer's issue. It changes a test only.
- #3605 is listed as closing issue #3482, but it changes a test only, so the site
  claims only what the test now checks.
- [Issue testng-team/testng#573](https://github.com/testng-team/testng/issues/573)
  was opened on 2014-11-21 and closed by a maintainer on 2026-11-25, after #3622
  and docs #89 merged. #3622 says "Refs #573" and leaves step 6 of the issue
  (classes missing from `-cp`) unchanged, so the site says the bug was open since
  2014 and does not say the pull request fixed or closed the issue.
- The 16 test cases are the rows of the table in #3622: each asserts the exact
  tests that ran. With the previous `PackageUtils`, 8 of the 16 ran no test. The
  site states only the 16 cases.
- `./out` and symbolic links are the PR's own examples. For archives, absolute and
  `./` paths matched nothing while a plain `samples.jar` already did, so the site
  says "the absolute path of a `.jar`".
- The Maestro fix changes the link in `e2e/demo_app/README.md`.
