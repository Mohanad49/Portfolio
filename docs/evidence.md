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
  copy of the owner's resume as updated on 2026-12-10, SHA-256
  31ed1a199c93e59433f858b74cec4bb3fb8893d868ee18700d3068c85661e00c (142,998 bytes).
  It differs from the 2026-12-04 version (SHA-256
  323ef3325abbc1a57c84686b36d00b77e4262aebfe76bb0bfac5edf0f367f1e2) only in adding
  the ISTQB CT-GenAI certification, to the summary and the certifications list. Its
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

Checked on 2026-12-18 through the GitHub API. Each is merged and authored by
Mohanad49. Pull requests still in review are left out until they merge. The site
reads them from one list, `src/data/open-source.ts`: the `/open-source` page shows
all of them, newest first by merge time, and the homepage shows the three marked
as featured.

| Pull request | Merged (UTC) | Homepage | Line on the site |
| --- | --- | --- | --- |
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
