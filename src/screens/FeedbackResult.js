import PraxisButton from '../components/PraxisButton';
import Screen from '../components/Screen';

const SCRIPT = null;

export default function FeedbackResult() {
  return (
    <Screen title="Feedback & Result — Praxis" script={SCRIPT}>
{"\n\n  "}
      <div className="min-h-screen w-full relative bg-surface flex" data-stitch-vh="min-h-[1024px]===min-h-screen">
{"\n    "}
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 bg-gradient-to-br from-mint-teal/15 via-surface to-deep-teal/10"></div>
{"\n\n    "}
        {/* Left Glass Sidebar (Intern Studio) */}
{"\n        "}
        {/* Dual-Rail Tree Side Navigation (Intern Studio) */}
{"\n    "}
        <aside aria-label="Primary navigation" className="relative z-20 w-[280px] shrink-0 min-h-screen sticky top-0 bg-surface-container-lowest/80 backdrop-blur-xl shadow-[8px_0_32px_-12px_rgba(6,125,104,0.08)] flex border-r border-outline-variant/25 praxis-side-nav" data-stitch-vh="min-h-[1024px]===min-h-screen">
{"\n      "}
          {/* Slim Left Icon Rail */}
{"\n      "}
{"\n\n      "}
          {/* Right Tree Navigation Panel */}
{"\n      "}
          <div className="flex-1 min-w-0 p-gutter-md flex flex-col justify-between gap-gutter-lg">
{"\n        "}
            <div className="flex flex-col gap-gutter-lg">
{"\n          "}
              {/* User Header */}
{"\n          "}
              <div className="flex items-start justify-between gap-gutter-xs px-1 pt-1">
{"\n            "}
                <div className="min-w-0 flex flex-col">
{"\n              "}
                  <span className="font-label text-label-lg text-on-surface truncate" data-design-text-token="label-lg">Maya Lin</span>
{"\n              "}
                  <span className="font-body text-label-sm text-on-surface-variant truncate" data-design-text-token="label-sm">maya.lin@praxis.edu</span>
{"\n            "}
                </div>
{"\n            "}
                <div className="flex items-center shrink-0">
{"\n              "}
                  <button type="button" aria-label="Search navigation" className="w-7 h-7 rounded-full text-on-surface-variant hover:bg-surface-container-low flex items-center justify-center">
{"\n                "}
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">search</span>
{"\n              "}
                  </button>
{"\n            "}
                </div>
{"\n          "}
              </div>
{"\n\n          "}
              {/* Tree Navigation */}
{"\n          "}
              <nav className="flex flex-col gap-gutter-xs" aria-label="Workspace">
{"\n            "}
                {/* Expanded Tasks Tree */}
{"\n            "}
                <div className="flex flex-col">
{"\n              "}
                  <a href="#my-tasks" className="flex items-center justify-between px-2.5 py-2 rounded-md text-on-surface hover:bg-surface-container-low transition-colors">
{"\n                "}
                    <span className="flex items-center gap-gutter-sm min-w-0">
{"\n                  "}
                      <span className="material-symbols-outlined text-title-md text-primary shrink-0" aria-hidden="true">check_circle</span>
{"\n                  "}
                      <span className="font-label text-label-md" data-design-text-token="label-md">My Tasks</span>
{"\n                "}
                    </span>
{"\n                "}
                    <span className="material-symbols-outlined text-title-md text-on-surface-variant shrink-0" aria-hidden="true">remove</span>
{"\n              "}
                  </a>
{"\n              "}
                  <ul className="ml-5 pl-3.5 border-l border-outline-variant/50 flex flex-col gap-1 mt-1">
{"\n              "}
                    <li>
{"\n                "}
                      <a href="#view-all" className="flex items-center justify-between py-1.5 px-2 rounded text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface transition-colors">
{"\n                  "}
                        <span className="flex items-center min-w-0">
{"\n                    "}
                          <span className="w-2.5 h-px bg-outline-variant/60 -ml-4 mr-2 shrink-0" aria-hidden="true"></span>
{"\n                    "}
                          <span className="font-label text-label-md truncate" data-design-text-token="label-md">View all</span>
{"\n                  "}
                        </span>
{"\n                  "}
                        <span className="px-2 py-0.5 rounded bg-surface-container-low text-on-surface-variant font-label text-label-sm tabular-nums" data-design-text-token="label-sm">12</span>
{"\n                "}
                      </a>
{"\n              "}
                    </li>
{"\n              "}
                    <li>
{"\n                "}
                      <a href="#in-progress" className="flex items-center justify-between py-1.5 px-2 rounded text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface transition-colors">
{"\n                  "}
                        <span className="flex items-center min-w-0">
{"\n                    "}
                          <span className="w-2.5 h-px bg-outline-variant/60 -ml-4 mr-2 shrink-0" aria-hidden="true"></span>
{"\n                    "}
                          <span className="font-label text-label-md truncate" data-design-text-token="label-md">In progress</span>
{"\n                  "}
                        </span>
{"\n                  "}
                        <span className="px-2 py-0.5 rounded bg-surface-container-low text-on-surface-variant font-label text-label-sm tabular-nums" data-design-text-token="label-sm">4</span>
{"\n                "}
                      </a>
{"\n              "}
                    </li>
{"\n              "}
                    <li>
{"\n                "}
                      <a href="#submitted" className="flex items-center justify-between py-1.5 px-2 rounded text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface transition-colors">
{"\n                  "}
                        <span className="flex items-center min-w-0">
{"\n                    "}
                          <span className="w-2.5 h-px bg-outline-variant/60 -ml-4 mr-2 shrink-0" aria-hidden="true"></span>
{"\n                    "}
                          <span className="font-label text-label-md truncate" data-design-text-token="label-md">Submitted</span>
{"\n                  "}
                        </span>
{"\n                  "}
                        <span className="px-2 py-0.5 rounded bg-surface-container-low text-on-surface-variant font-label text-label-sm tabular-nums" data-design-text-token="label-sm">3</span>
{"\n                "}
                      </a>
{"\n              "}
                    </li>
{"\n              "}
                    <li>
{"\n                "}
                      <a href="#needs-revision" className="flex items-center justify-between py-1.5 px-2 rounded bg-secondary-container/60 text-on-secondary-container transition-colors">
{"\n                  "}
                        <span className="flex items-center min-w-0">
{"\n                    "}
                          <span className="w-2.5 h-px bg-outline-variant/60 -ml-4 mr-2 shrink-0" aria-hidden="true"></span>
{"\n                    "}
                          <span className="font-label text-label-md truncate" data-design-text-token="label-md">Needs revision</span>
{"\n                  "}
                        </span>
{"\n                  "}
                        <span className="px-2 py-0.5 rounded bg-surface-container-lowest text-on-surface font-label text-label-sm tabular-nums" data-design-text-token="label-sm">1</span>
{"\n                "}
                      </a>
{"\n              "}
                    </li>
{"\n              "}
                    <li>
{"\n                "}
                      <a href="#history" className="flex items-center justify-between py-1.5 px-2 rounded text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface transition-colors">
{"\n                  "}
                        <span className="flex items-center min-w-0">
{"\n                    "}
                          <span className="w-2.5 h-px bg-outline-variant/60 -ml-4 mr-2 shrink-0" aria-hidden="true"></span>
{"\n                    "}
                          <span className="font-label text-label-md truncate" data-design-text-token="label-md">History</span>
{"\n                  "}
                        </span>
{"\n                  "}
                        <span className="px-2 py-0.5 rounded bg-surface-container-low text-on-surface-variant font-label text-label-sm tabular-nums" data-design-text-token="label-sm">8</span>
{"\n                "}
                      </a>
{"\n              "}
                    </li>
{"\n              "}
                  </ul>
{"\n            "}
                </div>
{"\n\n            "}
                {/* Collapsible Sibling Sections */}
{"\n          "}
                <a href="#dashboard" className="flex items-center justify-between px-2.5 py-2 rounded-md text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface transition-colors">
{"\n            "}
                  <span className="flex items-center gap-gutter-sm min-w-0">
{"\n              "}
                    <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">space_dashboard</span>
{"\n              "}
                    <span className="font-label text-label-md truncate" data-design-text-token="label-md">Dashboard</span>
{"\n            "}
                  </span>
{"\n            "}
                  <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">add</span>
{"\n          "}
                </a>
{"\n          "}
                <a href="#timeline" className="flex items-center justify-between px-2.5 py-2 rounded-md text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface transition-colors">
{"\n            "}
                  <span className="flex items-center gap-gutter-sm min-w-0">
{"\n              "}
                    <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">calendar_today</span>
{"\n              "}
                    <span className="font-label text-label-md truncate" data-design-text-token="label-md">Timeline</span>
{"\n            "}
                  </span>
{"\n            "}
                  <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">add</span>
{"\n          "}
                </a>
{"\n          "}
                <a href="#learn" className="flex items-center justify-between px-2.5 py-2 rounded-md text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface transition-colors">
{"\n            "}
                  <span className="flex items-center gap-gutter-sm min-w-0">
{"\n              "}
                    <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">menu_book</span>
{"\n              "}
                    <span className="font-label text-label-md truncate" data-design-text-token="label-md">Learn &amp; Library</span>
{"\n            "}
                  </span>
{"\n            "}
                  <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">add</span>
{"\n          "}
                </a>
{"\n          "}
                <a href="#notifications" className="flex items-center justify-between px-2.5 py-2 rounded-md text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface transition-colors">
{"\n            "}
                  <span className="flex items-center gap-gutter-sm min-w-0">
{"\n              "}
                    <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">notifications</span>
{"\n              "}
                    <span className="font-label text-label-md truncate" data-design-text-token="label-md">Notifications</span>
{"\n            "}
                  </span>
{"\n            "}
                  <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">add</span>
{"\n          "}
                </a>
{"\n          "}
              </nav>
{"\n        "}
            </div>
{"\n\n        "}
            {/* Bottom Action Pill */}
{"\n        "}
            <a href="#onboarding" className="rounded-md bg-surface-container-low hover:bg-surface-container px-3 py-2.5 flex items-center justify-between gap-gutter-sm text-on-surface transition-colors">
{"\n          "}
              <span className="flex items-center gap-gutter-sm min-w-0">
{"\n            "}
                <span className="material-symbols-outlined text-title-md text-primary shrink-0" aria-hidden="true">explore</span>
{"\n            "}
                <span className="font-label text-label-md truncate" data-design-text-token="label-md">Onboarding Guide</span>
{"\n          "}
              </span>
{"\n          "}
              <span className="material-symbols-outlined text-title-md text-on-surface-variant shrink-0" aria-hidden="true">add</span>
{"\n        "}
            </a>
{"\n      "}
          </div>
{"\n    "}
        </aside>
{"\n\n    "}
        {/* Main Content Column */}
{"\n    "}
        <div className="relative z-10 flex-1 min-w-0 flex flex-col">
{"\n      "}
          {/* Top Bar */}
{"\n      "}
          <header className="sticky top-0 z-10 bg-surface-container-lowest/65 backdrop-blur-md px-gutter-xl py-gutter-md flex items-center justify-between">
{"\n        "}
            <div className="flex items-center gap-gutter-md">
{"\n          "}
              <span className="font-label text-label-md text-on-surface-variant" data-design-text-token="label-md">Cohort 04</span>
{"\n          "}
              <span className="w-1 h-1 rounded-full bg-outline-variant" aria-hidden="true"></span>
{"\n          "}
              <span className="font-label text-label-md text-on-surface-variant tabular-nums" data-design-text-token="label-md">Week 3 of 12</span>
{"\n        "}
            </div>
{"\n        "}
            <div className="flex items-center gap-gutter-md">
{"\n          "}
              <span className="font-label text-label-md text-on-surface-variant tabular-nums" data-design-text-token="label-md">Sat, Dec 19</span>
{"\n          "}
              <button type="button" aria-label="Notifications" className="inline-flex items-center justify-center w-10 h-10 rounded-full text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors">
{"\n            "}
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">notifications</span>
{"\n          "}
              </button>
{"\n        "}
            </div>
{"\n      "}
          </header>
{"\n\n      "}
          {/* Workspace Body */}
{"\n      "}
          <main className="flex-1 px-gutter-xl py-gutter-xl max-w-[1040px] w-full mx-auto flex flex-col gap-gutter-xl">
{"\n\n        "}
            {/* Back + Title + Resubmit CTA */}
{"\n        "}
            <section aria-label="Feedback header" className="flex flex-col gap-gutter-md">
{"\n          "}
              <a href="#my-tasks" className="inline-flex items-center gap-gutter-xs font-label text-label-md text-on-surface-variant hover:text-primary w-fit transition-colors">
{"\n            "}
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_back</span>
{"\n            "}
                <span data-design-text-token="label-md">Back to My Tasks</span>
{"\n          "}
              </a>
{"\n\n          "}
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
{"\n            "}
                <div className="flex flex-col gap-gutter-xs">
{"\n              "}
                  <div className="flex items-center gap-gutter-sm flex-wrap">
{"\n                "}
                    <span className="inline-flex items-center px-gutter-sm py-1 rounded-full bg-error-container text-on-error-container font-label text-label-sm" data-design-text-token="label-sm">Needs revision</span>
{"\n                "}
                    <span className="font-label text-label-md text-on-surface-variant tabular-nums" data-design-text-token="label-md">Reviewed Dec 19 · 6:15 PM</span>
{"\n              "}
                  </div>
{"\n              "}
                  <h1 className="font-headline text-headline-lg text-on-surface text-balance" data-design-text-token="headline-lg">{"\n                Interactive Pricing Card\n              "}</h1>
{"\n            "}
                </div>
{"\n\n            "}
                <PraxisButton href="#my-tasks" className="shrink-0">
                  <span className="material-symbols-outlined" aria-hidden="true">refresh</span>
                  Resubmit assignment
                </PraxisButton>
{"\n          "}
              </div>
{"\n        "}
            </section>
{"\n\n        "}
            {/* Score & Mentor Summary Grid */}
{"\n        "}
            <section aria-label="Score and mentor summary" className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
{"\n          "}
              {/* Score Card */}
{"\n          "}
              <article className="lg:col-span-4 rounded-lg bg-surface-container-lowest p-gutter-xl shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col justify-between gap-gutter-md">
{"\n            "}
                <div className="flex items-center justify-between">
{"\n              "}
                  <span className="font-label text-label-md text-on-surface-variant" data-design-text-token="label-md">Total score</span>
{"\n              "}
                  <span className="material-symbols-outlined text-title-lg text-tertiary" aria-hidden="true">grading</span>
{"\n            "}
                </div>
{"\n            "}
                <div className="flex items-baseline gap-gutter-xs">
{"\n              "}
                  <span className="font-headline text-display-lg text-on-surface tabular-nums" data-design-text-token="display-lg">78</span>
{"\n              "}
                  <span className="font-headline text-title-lg text-on-surface-variant tabular-nums" data-design-text-token="title-lg">/ 100</span>
{"\n            "}
                </div>
{"\n            "}
                <p className="font-body text-body-md text-on-surface-variant text-pretty" data-design-text-token="body-md">{"\n              85+ required to pass Module 3. Address the two notes below and resubmit by Dec 22.\n            "}</p>
{"\n          "}
              </article>
{"\n\n          "}
              {/* Mentor Overall Feedback */}
{"\n          "}
              <article className="lg:col-span-8 rounded-lg bg-surface-container-lowest p-gutter-xl shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col justify-between gap-gutter-md">
{"\n            "}
                <div className="flex items-center gap-gutter-md">
{"\n              "}
                  <div className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
{"\n                "}
                    <span className="font-label text-label-md" data-design-text-token="label-md">ER</span>
{"\n              "}
                  </div>
{"\n              "}
                  <div className="flex flex-col">
{"\n                "}
                    <span className="font-label text-label-lg text-on-surface" data-design-text-token="label-lg">Elena Rostova · Staff Mentor</span>
{"\n                "}
                    <span className="font-body text-label-md text-on-surface-variant" data-design-text-token="label-md">Overall review note</span>
{"\n              "}
                  </div>
{"\n            "}
                </div>
{"\n            "}
                <p className="font-body text-body-lg text-on-surface text-pretty" data-design-text-token="body-lg">{"\n              Strong layout structure and clean billing toggle state. Before approval, update the keyboard focus ring on the annual switch and fix the mobile card padding so the price label does not wrap awkwardly at 390px.\n            "}</p>
{"\n          "}
              </article>
{"\n        "}
            </section>
{"\n\n        "}
            {/* Rubric Breakdown */}
{"\n        "}
            <section aria-label="Rubric breakdown" className="rounded-lg bg-surface-container-lowest p-gutter-xl shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col gap-gutter-lg">
{"\n          "}
              <h2 className="font-headline text-title-lg text-on-surface" data-design-text-token="title-lg">Rubric breakdown</h2>
{"\n\n          "}
              <div className="divide-y divide-outline-variant/25">
{"\n            "}
                <div className="py-gutter-md flex items-center justify-between gap-gutter-md">
{"\n              "}
                  <div className="flex flex-col gap-gutter-xs">
{"\n                "}
                    <span className="font-label text-label-lg text-on-surface" data-design-text-token="label-lg">Semantic HTML &amp; structure</span>
{"\n                "}
                    <span className="font-body text-body-md text-on-surface-variant" data-design-text-token="body-md">Proper fieldset, radio roles, and heading hierarchy</span>
{"\n              "}
                  </div>
{"\n              "}
                  <span className="font-label text-label-lg text-primary tabular-nums whitespace-nowrap" data-design-text-token="label-lg">24 / 25</span>
{"\n            "}
                </div>
{"\n\n            "}
                <div className="py-gutter-md flex items-center justify-between gap-gutter-md">
{"\n              "}
                  <div className="flex flex-col gap-gutter-xs">
{"\n                "}
                    <span className="font-label text-label-lg text-on-surface" data-design-text-token="label-lg">Responsive layout &amp; spacing</span>
{"\n                "}
                    <span className="font-body text-body-md text-on-surface-variant" data-design-text-token="body-md">Mobile card padding clips price unit at 390px</span>
{"\n              "}
                  </div>
{"\n              "}
                  <span className="font-label text-label-lg text-tertiary tabular-nums whitespace-nowrap" data-design-text-token="label-lg">17 / 25</span>
{"\n            "}
                </div>
{"\n\n            "}
                <div className="py-gutter-md flex items-center justify-between gap-gutter-md">
{"\n              "}
                  <div className="flex flex-col gap-gutter-xs">
{"\n                "}
                    <span className="font-label text-label-lg text-on-surface" data-design-text-token="label-lg">Accessibility &amp; focus states</span>
{"\n                "}
                    <span className="font-body text-body-md text-on-surface-variant" data-design-text-token="body-md">Missing visible focus ring on billing toggle button</span>
{"\n              "}
                  </div>
{"\n              "}
                  <span className="font-label text-label-lg text-tertiary tabular-nums whitespace-nowrap" data-design-text-token="label-lg">15 / 25</span>
{"\n            "}
                </div>
{"\n\n            "}
                <div className="py-gutter-md flex items-center justify-between gap-gutter-md">
{"\n              "}
                  <div className="flex flex-col gap-gutter-xs">
{"\n                "}
                    <span className="font-label text-label-lg text-on-surface" data-design-text-token="label-lg">JavaScript state &amp; clarity</span>
{"\n                "}
                    <span className="font-body text-body-md text-on-surface-variant" data-design-text-token="body-md">Clean event delegation and readable price formatting</span>
{"\n              "}
                  </div>
{"\n              "}
                  <span className="font-label text-label-lg text-primary tabular-nums whitespace-nowrap" data-design-text-token="label-lg">22 / 25</span>
{"\n            "}
                </div>
{"\n          "}
              </div>
{"\n        "}
            </section>
{"\n\n        "}
            {/* Inline Code Comments */}
{"\n        "}
            <section aria-label="Mentor line comments" className="rounded-lg bg-surface-container-lowest p-gutter-xl shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col gap-gutter-lg">
{"\n          "}
              <h2 className="font-headline text-title-lg text-on-surface" data-design-text-token="title-lg">Mentor line comments</h2>
{"\n\n          "}
              <div className="flex flex-col gap-gutter-md">
{"\n            "}
                <article className="rounded-md bg-surface-container-low p-gutter-lg flex flex-col gap-gutter-xs">
{"\n              "}
                  <div className="flex items-center justify-between gap-gutter-md">
{"\n                "}
                    <span className="font-mono text-label-md text-primary" data-design-text-token="label-md">styles.css · Line 42</span>
{"\n                "}
                    <span className="font-label text-label-sm text-tertiary" data-design-text-token="label-sm">Needs fix</span>
{"\n              "}
                  </div>
{"\n              "}
                  <p className="font-body text-body-md text-on-surface text-pretty" data-design-text-token="body-md">
{"\n                Add "}
                    <code className="font-mono text-label-md bg-surface-container px-1.5 py-0.5 rounded">focus-visible:ring-2</code>
 to 
                    <code className="font-mono text-label-md bg-surface-container px-1.5 py-0.5 rounded">.billing-toggle</code>
{" so keyboard users can see when the switch is focused.\n              "}
                  </p>
{"\n            "}
                </article>
{"\n\n            "}
                <article className="rounded-md bg-surface-container-low p-gutter-lg flex flex-col gap-gutter-xs">
{"\n              "}
                  <div className="flex items-center justify-between gap-gutter-md">
{"\n                "}
                    <span className="font-mono text-label-md text-primary" data-design-text-token="label-md">index.html · Line 88</span>
{"\n                "}
                    <span className="font-label text-label-sm text-tertiary" data-design-text-token="label-sm">Needs fix</span>
{"\n              "}
                  </div>
{"\n              "}
                  <p className="font-body text-body-md text-on-surface text-pretty" data-design-text-token="body-md">
{"\n                Wrap the price figure and "}
                    <code className="font-mono text-label-md bg-surface-container px-1.5 py-0.5 rounded">/ month</code>
 unit in a flex row with 
                    <code className="font-mono text-label-md bg-surface-container px-1.5 py-0.5 rounded">whitespace-nowrap</code>
{" so it stays on one line on mobile.\n              "}
                  </p>
{"\n            "}
                </article>
{"\n          "}
              </div>
{"\n        "}
            </section>
{"\n\n      "}
          </main>
{"\n    "}
        </div>
{"\n  "}
      </div>
{"\n\n\n"}
    </Screen>
  );
}
