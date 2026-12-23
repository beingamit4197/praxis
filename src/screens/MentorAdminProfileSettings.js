import CustomSelect from '../components/CustomSelect';
import PraxisButton from '../components/PraxisButton';
import Screen from '../components/Screen';

const SCRIPT = "(function () {\n      const saveBtn = document.getElementById('mentor-save-btn');\n      const saveStatus = document.getElementById('mentor-save-status');\n      if (saveBtn && saveStatus) {\n        saveBtn.addEventListener('click', () => {\n          saveStatus.textContent = 'Platform settings saved';\n        });\n      }\n    })();";

export default function MentorAdminProfileSettings() {
  return (
    <Screen title="Mentor & Admin Profile & Settings — Praxis" script={SCRIPT}>
{"\n\n  "}
      <div className="min-h-screen w-full relative bg-surface flex" data-stitch-vh="min-h-[1024px]===min-h-screen">
{"\n    "}
        {/* Subtle atmospheric gradient wash across the light page backdrop */}
{"\n    "}
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 bg-gradient-to-br from-mint-teal/15 via-surface to-deep-teal/10"></div>
{"\n\n    "}
        {/* Left Glass Sidebar (Mentor Studio) */}
{"\n        "}
        {/* Dual-Rail Tree Side Navigation (Mentor Studio) */}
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
                  <span className="font-label text-label-lg text-on-surface truncate" data-design-text-token="label-lg">Elena Rostova</span>
{"\n              "}
                  <span className="font-body text-label-sm text-on-surface-variant truncate" data-design-text-token="label-sm">elena@praxis.edu</span>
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
                {/* Expanded Assignments Tree */}
{"\n            "}
                <div className="flex flex-col">
{"\n              "}
                  <a href="#assignments" className="flex items-center justify-between px-2.5 py-2 rounded-md text-on-surface hover:bg-surface-container-low transition-colors">
{"\n                "}
                    <span className="flex items-center gap-gutter-sm min-w-0">
{"\n                  "}
                      <span className="material-symbols-outlined text-title-md text-primary shrink-0" aria-hidden="true">assignment</span>
{"\n                  "}
                      <span className="font-label text-label-md" data-design-text-token="label-md">Assignments</span>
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
                        <span className="px-2 py-0.5 rounded bg-surface-container-low text-on-surface-variant font-label text-label-sm tabular-nums" data-design-text-token="label-sm">8</span>
{"\n                "}
                      </a>
{"\n              "}
                    </li>
{"\n              "}
                    <li>
{"\n                "}
                      <a href="#published" className="flex items-center justify-between py-1.5 px-2 rounded text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface transition-colors">
{"\n                  "}
                        <span className="flex items-center min-w-0">
{"\n                    "}
                          <span className="w-2.5 h-px bg-outline-variant/60 -ml-4 mr-2 shrink-0" aria-hidden="true"></span>
{"\n                    "}
                          <span className="font-label text-label-md truncate" data-design-text-token="label-md">Published</span>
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
                      <a href="#drafts" className="flex items-center justify-between py-1.5 px-2 rounded text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface transition-colors">
{"\n                  "}
                        <span className="flex items-center min-w-0">
{"\n                    "}
                          <span className="w-2.5 h-px bg-outline-variant/60 -ml-4 mr-2 shrink-0" aria-hidden="true"></span>
{"\n                    "}
                          <span className="font-label text-label-md truncate" data-design-text-token="label-md">Drafts</span>
{"\n                  "}
                        </span>
{"\n                  "}
                        <span className="px-2 py-0.5 rounded bg-surface-container-low text-on-surface-variant font-label text-label-sm tabular-nums" data-design-text-token="label-sm">2</span>
{"\n                "}
                      </a>
{"\n              "}
                    </li>
{"\n              "}
                    <li>
{"\n                "}
                      <a href="#closed" className="flex items-center justify-between py-1.5 px-2 rounded text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface transition-colors">
{"\n                  "}
                        <span className="flex items-center min-w-0">
{"\n                    "}
                          <span className="w-2.5 h-px bg-outline-variant/60 -ml-4 mr-2 shrink-0" aria-hidden="true"></span>
{"\n                    "}
                          <span className="font-label text-label-md truncate" data-design-text-token="label-md">Closed</span>
{"\n                  "}
                        </span>
{"\n                  "}
                        <span className="px-2 py-0.5 rounded bg-surface-container-low text-on-surface-variant font-label text-label-sm tabular-nums" data-design-text-token="label-sm">2</span>
{"\n                "}
                      </a>
{"\n              "}
                    </li>
{"\n              "}
                    <li>
{"\n                "}
                      <a href="#create-new" className="flex items-center justify-between py-1.5 px-2 rounded text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface transition-colors">
{"\n                  "}
                        <span className="flex items-center min-w-0">
{"\n                    "}
                          <span className="w-2.5 h-px bg-outline-variant/60 -ml-4 mr-2 shrink-0" aria-hidden="true"></span>
{"\n                    "}
                          <span className="font-label text-label-md truncate" data-design-text-token="label-md">Create new</span>
{"\n                  "}
                        </span>
{"\n                  "}
                        <span className="px-2 py-0.5 rounded bg-surface-container-low text-on-surface-variant font-label text-label-sm tabular-nums" data-design-text-token="label-sm">+</span>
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
                <a href="#reviews" className="flex items-center justify-between px-2.5 py-2 rounded-md text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface transition-colors">
{"\n            "}
                  <span className="flex items-center gap-gutter-sm min-w-0">
{"\n              "}
                    <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">rate_review</span>
{"\n              "}
                    <span className="font-label text-label-md truncate" data-design-text-token="label-md">Submissions</span>
{"\n            "}
                  </span>
{"\n            "}
                  <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">add</span>
{"\n          "}
                </a>
{"\n          "}
                <a href="#interns" className="flex items-center justify-between px-2.5 py-2 rounded-md text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface transition-colors">
{"\n            "}
                  <span className="flex items-center gap-gutter-sm min-w-0">
{"\n              "}
                    <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">group</span>
{"\n              "}
                    <span className="font-label text-label-md truncate" data-design-text-token="label-md">Interns &amp; Cohorts</span>
{"\n            "}
                  </span>
{"\n            "}
                  <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">add</span>
{"\n          "}
                </a>
{"\n          "}
                <a href="#reports" className="flex items-center justify-between px-2.5 py-2 rounded-md text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface transition-colors">
{"\n            "}
                  <span className="flex items-center gap-gutter-sm min-w-0">
{"\n              "}
                    <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">insights</span>
{"\n              "}
                    <span className="font-label text-label-md truncate" data-design-text-token="label-md">Reports</span>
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
            <a href="#groups-batches" className="rounded-md bg-surface-container-low hover:bg-surface-container px-3 py-2.5 flex items-center justify-between gap-gutter-sm text-on-surface transition-colors">
{"\n          "}
              <span className="flex items-center gap-gutter-sm min-w-0">
{"\n            "}
                <span className="material-symbols-outlined text-title-md text-primary shrink-0" aria-hidden="true">group_add</span>
{"\n            "}
                <span className="font-label text-label-md truncate" data-design-text-token="label-md">Cohort members</span>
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
          {/* Subtle Liquid-Glass Top Bar */}
{"\n      "}
          <header className="sticky top-0 z-10 bg-surface-container-lowest/65 backdrop-blur-md px-gutter-xl py-gutter-md flex items-center justify-between">
{"\n        "}
            <div className="flex items-center gap-gutter-md">
{"\n          "}
              <span className="font-label text-label-md text-on-surface-variant" data-design-text-token="label-md">Cohort 04 · 14 Interns</span>
{"\n          "}
              <span className="w-1 h-1 rounded-full bg-outline-variant" aria-hidden="true"></span>
{"\n          "}
              <span className="font-label text-label-md text-on-surface-variant tabular-nums" data-design-text-token="label-md">Week 3 of 12</span>
{"\n        "}
            </div>
{"\n\n        "}
            <div className="flex items-center gap-gutter-md">
{"\n          "}
              <span className="font-label text-label-md text-on-surface-variant tabular-nums" data-design-text-token="label-md">Sat, Dec 19</span>
{"\n          "}
              <button data-component-id="button-icon" data-component-type="button" data-component-variant="icon" type="button" aria-label="Notifications" className="inline-flex items-center justify-center w-10 h-10 rounded-full text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change ease-state-change">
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
          <main className="flex-1 max-w-[1140px] w-full mx-auto px-gutter-xl py-gutter-xl flex flex-col gap-gutter-xl">
{"\n\n        "}
            {/* Page Heading + Save Action */}
{"\n        "}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
{"\n          "}
              <div className="flex flex-col gap-gutter-xs">
{"\n            "}
                <h1 className="font-headline text-headline-lg text-on-surface text-balance" data-design-text-token="headline-lg">{"\n              Admin & mentor settings\n            "}</h1>
{"\n            "}
                <p className="font-body text-body-lg text-on-surface-variant text-pretty" data-design-text-token="body-lg">{"\n              Manage your account, institutional cohort defaults, notification controls, and platform-wide rules.\n            "}</p>
{"\n          "}
              </div>
{"\n\n          "}
              <div className="flex items-center gap-gutter-md shrink-0">
{"\n            "}
                <span id="mentor-save-status" className="font-label text-label-md text-primary" data-design-text-token="label-md"></span>
{"\n            "}
                <PraxisButton id="mentor-save-btn">
                  <span className="material-symbols-outlined" aria-hidden="true">check</span>
                  Save settings
                </PraxisButton>
{"\n          "}
              </div>
{"\n        "}
            </div>
{"\n\n        "}
            {/* Two-Column Settings Layout */}
{"\n        "}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
{"\n\n          "}
              {/* Left Column (7 cols): Account Management + Institutional Preferences */}
{"\n          "}
              <div className="lg:col-span-7 flex flex-col gap-gutter-xl">
{"\n\n            "}
                {/* Account Management Card */}
{"\n            "}
                <section aria-label="Account management" className="rounded-lg bg-surface-container-lowest p-gutter-xl shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col gap-gutter-lg">
{"\n              "}
                  <div className="flex items-center justify-between gap-gutter-md">
{"\n                "}
                    <div className="flex items-center gap-gutter-md">
{"\n                  "}
                      <div className="w-14 h-14 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
{"\n                    "}
                        <span className="font-headline text-title-lg" data-design-text-token="title-lg">ER</span>
{"\n                  "}
                      </div>
{"\n                  "}
                      <div className="flex flex-col gap-0.5">
{"\n                    "}
                        <h2 className="font-headline text-title-lg text-on-surface" data-design-text-token="title-lg">Account management</h2>
{"\n                    "}
                        <span className="font-body text-label-md text-on-surface-variant" data-design-text-token="label-md">Staff Mentor · Cohort Admin</span>
{"\n                  "}
                      </div>
{"\n                "}
                    </div>
{"\n                "}
                    <span className="px-2.5 py-1 rounded-full bg-primary/10 text-primary font-label text-label-sm" data-design-text-token="label-sm">Admin role</span>
{"\n              "}
                  </div>
{"\n\n              "}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
{"\n                "}
                    <div className="flex flex-col gap-1.5">
{"\n                  "}
                      <label htmlFor="mentor-name" className="font-label text-label-md text-on-surface" data-design-text-token="label-md">Full name</label>
{"\n                  "}
                      <input id="mentor-name" type="text" defaultValue={"Elena Rostova"} className="w-full rounded-md bg-surface-container-low/80 border-0 px-gutter-md py-2.5 font-body text-body-md text-on-surface focus:ring-2 focus:ring-primary/30" />
{"\n                "}
                    </div>
{"\n\n                "}
                    <div className="flex flex-col gap-1.5">
{"\n                  "}
                      <label htmlFor="mentor-email" className="font-label text-label-md text-on-surface" data-design-text-token="label-md">Work email</label>
{"\n                  "}
                      <input id="mentor-email" type="email" defaultValue={"elena.rostova@praxis.dev"} className="w-full rounded-md bg-surface-container-low/80 border-0 px-gutter-md py-2.5 font-body text-body-md text-on-surface focus:ring-2 focus:ring-primary/30" />
{"\n                "}
                    </div>
{"\n\n                "}
                    <div className="flex flex-col gap-1.5">
{"\n                  "}
                      <label htmlFor="mentor-role" className="font-label text-label-md text-on-surface" data-design-text-token="label-md">Permission level</label>
{"\n                  "}
                      <CustomSelect
                        id="mentor-role"
                        label="Permission level"
                        defaultValue="Cohort Admin"
                        options={['Cohort Admin', 'Assignment Reviewer', 'Observer']}
                      />
{"\n                "}
                    </div>
{"\n\n                "}
                    <div className="flex flex-col gap-1.5">
{"\n                  "}
                      <label htmlFor="mentor-hours" className="font-label text-label-md text-on-surface" data-design-text-token="label-md">Office hours</label>
{"\n                  "}
                      <input id="mentor-hours" type="text" defaultValue={"Tue & Thu, 16:00 – 17:30 PST"} className="w-full rounded-md bg-surface-container-low/80 border-0 px-gutter-md py-2.5 font-body text-body-md text-on-surface focus:ring-2 focus:ring-primary/30" />
{"\n                "}
                    </div>
{"\n              "}
                  </div>
{"\n\n              "}
                  <div className="rounded-md bg-surface-container-low/75 p-gutter-md flex items-center justify-between gap-gutter-md">
{"\n                "}
                    <div className="flex items-center gap-gutter-sm">
{"\n                  "}
                      <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">verified_user</span>
{"\n                  "}
                      <div className="flex flex-col gap-0.5">
{"\n                    "}
                        <span className="font-title text-title-md text-on-surface" data-design-text-token="title-md">Two-factor authentication</span>
{"\n                    "}
                        <span className="font-body text-label-md text-on-surface-variant" data-design-text-token="label-md">Enabled via authenticator app</span>
{"\n                  "}
                      </div>
{"\n                "}
                    </div>
{"\n                "}
                    <PraxisButton size="sm" variant="secondary">Manage</PraxisButton>
{"\n              "}
                  </div>
{"\n            "}
                </section>
{"\n\n            "}
                {/* Institutional Preferences Card */}
{"\n            "}
                <section aria-label="Institutional preferences" className="rounded-lg bg-surface-container-lowest p-gutter-xl shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col gap-gutter-lg">
{"\n              "}
                  <div className="flex flex-col gap-0.5">
{"\n                "}
                    <h2 className="font-headline text-title-lg text-on-surface" data-design-text-token="title-lg">Institutional preferences</h2>
{"\n                "}
                    <p className="font-body text-body-md text-on-surface-variant" data-design-text-token="body-md">{"\n                  Configure organization identity, active cohort, and grading defaults.\n                "}</p>
{"\n              "}
                  </div>
{"\n\n              "}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
{"\n                "}
                    <div className="flex flex-col gap-1.5">
{"\n                  "}
                      <label htmlFor="org-name" className="font-label text-label-md text-on-surface" data-design-text-token="label-md">Organization name</label>
{"\n                  "}
                      <input id="org-name" type="text" defaultValue={"Praxis Engineering Academy"} className="w-full rounded-md bg-surface-container-low/80 border-0 px-gutter-md py-2.5 font-body text-body-md text-on-surface focus:ring-2 focus:ring-primary/30" />
{"\n                "}
                    </div>
{"\n\n                "}
                    <div className="flex flex-col gap-1.5">
{"\n                  "}
                      <label htmlFor="active-cohort" className="font-label text-label-md text-on-surface" data-design-text-token="label-md">Active cohort</label>
{"\n                  "}
                      <CustomSelect
                        id="active-cohort"
                        label="Active cohort"
                        defaultValue="Cohort 04 · Winter 2026"
                        options={['Cohort 04 · Winter 2026', 'Cohort 03 · Autumn 2026']}
                      />
{"\n                "}
                    </div>
{"\n\n                "}
                    <div className="flex flex-col gap-1.5">
{"\n                  "}
                      <label htmlFor="grading-scale" className="font-label text-label-md text-on-surface" data-design-text-token="label-md">Default grading scale</label>
{"\n                  "}
                      <CustomSelect
                        id="grading-scale"
                        label="Default grading scale"
                        defaultValue="100-point rubric"
                        options={['100-point rubric', 'Pass / Needs revision']}
                      />
{"\n                "}
                    </div>
{"\n\n                "}
                    <div className="flex flex-col gap-1.5">
{"\n                  "}
                      <label htmlFor="term-timezone" className="font-label text-label-md text-on-surface" data-design-text-token="label-md">Cohort time zone</label>
{"\n                  "}
                      <CustomSelect
                        id="term-timezone"
                        label="Cohort time zone"
                        defaultValue="Pacific Time (UTC-08:00)"
                        options={['Pacific Time (UTC-08:00)', 'Eastern Time (UTC-05:00)']}
                      />
{"\n                "}
                    </div>
{"\n              "}
                  </div>
{"\n            "}
                </section>
{"\n          "}
              </div>
{"\n\n          "}
              {/* Right Column (5 cols): Notification Controls + Platform-Wide Settings */}
{"\n          "}
              <div className="lg:col-span-5 flex flex-col gap-gutter-xl">
{"\n\n            "}
                {/* Notification Controls Card */}
{"\n            "}
                <section aria-label="Notification controls" className="rounded-lg bg-surface-container-lowest p-gutter-xl shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col gap-gutter-lg">
{"\n              "}
                  <div className="flex flex-col gap-0.5">
{"\n                "}
                    <h2 className="font-headline text-title-lg text-on-surface" data-design-text-token="title-lg">Notification controls</h2>
{"\n                "}
                    <p className="font-body text-body-md text-on-surface-variant" data-design-text-token="body-md">{"\n                  Stay informed on review queues and cohort activity.\n                "}</p>
{"\n              "}
                  </div>
{"\n\n              "}
                  <div className="flex flex-col gap-gutter-sm">
{"\n                "}
                    <label className="rounded-md bg-surface-container-low/70 p-gutter-md flex items-center justify-between gap-gutter-md cursor-pointer">
{"\n                  "}
                      <div className="flex flex-col gap-0.5">
{"\n                    "}
                        <span className="font-title text-title-md text-on-surface" data-design-text-token="title-md">New submissions</span>
{"\n                    "}
                        <span className="font-body text-label-md text-on-surface-variant" data-design-text-token="label-md">Alert when tasks enter Needs Review</span>
{"\n                  "}
                      </div>
{"\n                  "}
                      <input type="checkbox" defaultChecked className="h-5 w-5 rounded border-outline-variant text-primary focus:ring-primary/30" />
{"\n                "}
                    </label>
{"\n\n                "}
                    <label className="rounded-md bg-surface-container-low/70 p-gutter-md flex items-center justify-between gap-gutter-md cursor-pointer">
{"\n                  "}
                      <div className="flex flex-col gap-0.5">
{"\n                    "}
                        <span className="font-title text-title-md text-on-surface" data-design-text-token="title-md">Overdue intern alerts</span>
{"\n                    "}
                        <span className="font-body text-label-md text-on-surface-variant" data-design-text-token="label-md">Notify when an intern misses a due date</span>
{"\n                  "}
                      </div>
{"\n                  "}
                      <input type="checkbox" defaultChecked className="h-5 w-5 rounded border-outline-variant text-primary focus:ring-primary/30" />
{"\n                "}
                    </label>
{"\n\n                "}
                    <label className="rounded-md bg-surface-container-low/70 p-gutter-md flex items-center justify-between gap-gutter-md cursor-pointer">
{"\n                  "}
                      <div className="flex flex-col gap-0.5">
{"\n                    "}
                        <span className="font-title text-title-md text-on-surface" data-design-text-token="title-md">Daily review digest</span>
{"\n                    "}
                        <span className="font-body text-label-md text-on-surface-variant" data-design-text-token="label-md">Morning summary at 08:30 PST</span>
{"\n                  "}
                      </div>
{"\n                  "}
                      <input type="checkbox" className="h-5 w-5 rounded border-outline-variant text-primary focus:ring-primary/30" />
{"\n                "}
                    </label>
{"\n              "}
                  </div>
{"\n            "}
                </section>
{"\n\n            "}
                {/* Platform-Wide Settings Card */}
{"\n            "}
                <section aria-label="Platform-wide settings" className="rounded-lg bg-surface-container-lowest p-gutter-xl shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col gap-gutter-lg">
{"\n              "}
                  <div className="flex flex-col gap-0.5">
{"\n                "}
                    <h2 className="font-headline text-title-lg text-on-surface" data-design-text-token="title-lg">Platform-wide settings</h2>
{"\n                "}
                    <p className="font-body text-body-md text-on-surface-variant" data-design-text-token="body-md">{"\n                  Global policies applied across Cohort 04 workspaces.\n                "}</p>
{"\n              "}
                  </div>
{"\n\n              "}
                  <div className="flex flex-col gap-gutter-sm">
{"\n                "}
                    <label className="rounded-md bg-surface-container-low/70 p-gutter-md flex items-center justify-between gap-gutter-md cursor-pointer">
{"\n                  "}
                      <div className="flex flex-col gap-0.5">
{"\n                    "}
                        <span className="font-title text-title-md text-on-surface" data-design-text-token="title-md">Automatic role detection</span>
{"\n                    "}
                        <span className="font-body text-label-md text-on-surface-variant" data-design-text-token="label-md">Route interns and mentors on sign-in</span>
{"\n                  "}
                      </div>
{"\n                  "}
                      <input type="checkbox" defaultChecked className="h-5 w-5 rounded border-outline-variant text-primary focus:ring-primary/30" />
{"\n                "}
                    </label>
{"\n\n                "}
                    <label className="rounded-md bg-surface-container-low/70 p-gutter-md flex items-center justify-between gap-gutter-md cursor-pointer">
{"\n                  "}
                      <div className="flex flex-col gap-0.5">
{"\n                    "}
                        <span className="font-title text-title-md text-on-surface" data-design-text-token="title-md">Allow late submissions</span>
{"\n                    "}
                        <span className="font-body text-label-md text-on-surface-variant" data-design-text-token="label-md">Accept work until the close window</span>
{"\n                  "}
                      </div>
{"\n                  "}
                      <input type="checkbox" defaultChecked className="h-5 w-5 rounded border-outline-variant text-primary focus:ring-primary/30" />
{"\n                "}
                    </label>
{"\n\n                "}
                    <label className="rounded-md bg-surface-container-low/70 p-gutter-md flex items-center justify-between gap-gutter-md cursor-pointer">
{"\n                  "}
                      <div className="flex flex-col gap-0.5">
{"\n                    "}
                        <span className="font-title text-title-md text-on-surface" data-design-text-token="title-md">Require rubric scoring</span>
{"\n                    "}
                        <span className="font-body text-label-md text-on-surface-variant" data-design-text-token="label-md">Score all criteria before approval</span>
{"\n                  "}
                      </div>
{"\n                  "}
                      <input type="checkbox" defaultChecked className="h-5 w-5 rounded border-outline-variant text-primary focus:ring-primary/30" />
{"\n                "}
                    </label>
{"\n              "}
                  </div>
{"\n\n              "}
                  <div className="flex items-center justify-between gap-gutter-md pt-1">
{"\n                "}
                    <PraxisButton size="sm" variant="secondary">
                      <span className="material-symbols-outlined" aria-hidden="true">download</span>
                      Export audit log
                    </PraxisButton>
                    <PraxisButton size="sm" variant="secondary" href="#login">
                      <span className="material-symbols-outlined" aria-hidden="true">logout</span>
                      Sign out
                    </PraxisButton>
{"\n              "}
                  </div>
{"\n            "}
                </section>
{"\n          "}
              </div>
{"\n\n        "}
            </div>
{"\n      "}
          </main>
{"\n    "}
        </div>
{"\n  "}
      </div>
{"\n\n  "}
{"\n\n\n"}
    </Screen>
  );
}
