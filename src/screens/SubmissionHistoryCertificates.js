import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { restoreTemplateSyntax } from '../lib/restoreTemplateSyntax';
import { FilterPills } from '../components/ListFilters';
import PraxisButton from '../components/PraxisButton';
import Screen from '../components/Screen';

function historyFilter(value) {
  return value === 'approved' || value === 'revision' ? value : 'all';
}

function HistoryTabs() {
  const [params] = useSearchParams();
  const [filter, setFilter] = useState(() => historyFilter(params.get('filter')));

  useEffect(() => {
    const onFilter = (event) => setFilter(historyFilter(event.detail));
    window.addEventListener('praxis-history-filter', onFilter);
    return () => window.removeEventListener('praxis-history-filter', onFilter);
  }, []);

  useEffect(() => {
    window.__praxisHistoryFilter?.(filter);
  }, [filter]);

  return (
    <FilterPills
      label="Filter submissions"
      value={filter}
      onChange={(next) => {
        setFilter(next);
        window.__praxisHistoryFilter?.(next);
      }}
      options={[
        ['all', 'All (5)'],
        ['approved', 'Approved (4)'],
        ['revision', 'Needs revision (1)'],
      ]}
    />
  );
}

const SCRIPT = restoreTemplateSyntax("(function () {\n      const tabs = document.querySelectorAll('.history-tab');\n      const rows = document.querySelectorAll('.history-row');\n      const searchInput = document.getElementById('history-search');\n      let activeFilter = 'all';\n\n      function applyFilters() {\n        const query = (searchInput ? searchInput.value : '').trim().toLowerCase();\n        rows.forEach((row) => {\n          const status = row.getAttribute('data-status');\n          const title = row.getAttribute('data-title') || '';\n          const matchStatus = activeFilter === 'all' || status === activeFilter;\n          const matchQuery = !query || title.includes(query);\n          row.hidden = !(matchStatus && matchQuery);\n        });\n      }\n\n      tabs.forEach((tab) => {\n        tab.addEventListener('click', () => {\n          activeFilter = tab.getAttribute('data-filter') || 'all';\n          tabs.forEach((t) => {\n            const active = t === tab;\n            t.setAttribute('aria-selected', String(active));\n            t.classList.toggle('bg-primary', active);\n            t.classList.toggle('text-on-primary', active);\n            t.classList.toggle('bg-surface-container-low', !active);\n            t.classList.toggle('text-on-surface-variant', !active);\n          });\n          applyFilters();\n        });\n      });\n\n      if (searchInput) {\n        searchInput.addEventListener('input', applyFilters);\n      }\n\n      window.__praxisHistoryFilter = (filter) => {\n        activeFilter = filter || 'all';\n        applyFilters();\n      };\n\n      const certToast = document.getElementById('cert-toast');\n      document.querySelectorAll('.cert-btn').forEach((btn) => {\n        btn.addEventListener('click', () => {\n          const name = btn.getAttribute('data-cert-name') || 'Certificate';\n          if (certToast) certToast.textContent = `Prepared PDF: $OPENname}`;\n        });\n      });\n    })();");

export default function SubmissionHistoryCertificates() {
  return (
    <Screen title="Submission History & Certificates — Praxis" script={SCRIPT}>
{"\n\n  "}
      <div className="min-h-screen w-full relative bg-surface flex" data-stitch-vh="min-h-[1024px]===min-h-screen">
{"\n    "}
        {/* Subtle atmospheric gradient wash across the light page backdrop */}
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
                      <a href="#needs-revision" className="flex items-center justify-between py-1.5 px-2 rounded text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface transition-colors">
{"\n                  "}
                        <span className="flex items-center min-w-0">
{"\n                    "}
                          <span className="w-2.5 h-px bg-outline-variant/60 -ml-4 mr-2 shrink-0" aria-hidden="true"></span>
{"\n                    "}
                          <span className="font-label text-label-md truncate" data-design-text-token="label-md">Needs revision</span>
{"\n                  "}
                        </span>
{"\n                  "}
                        <span className="px-2 py-0.5 rounded bg-surface-container-low text-on-surface-variant font-label text-label-sm tabular-nums" data-design-text-token="label-sm">1</span>
{"\n                "}
                      </a>
{"\n              "}
                    </li>
{"\n              "}
                    <li>
{"\n                "}
                      <a href="#history" className="flex items-center justify-between py-1.5 px-2 rounded bg-secondary-container/60 text-on-secondary-container transition-colors">
{"\n                  "}
                        <span className="flex items-center min-w-0">
{"\n                    "}
                          <span className="w-2.5 h-px bg-outline-variant/60 -ml-4 mr-2 shrink-0" aria-hidden="true"></span>
{"\n                    "}
                          <span className="font-label text-label-md truncate" data-design-text-token="label-md">History</span>
{"\n                  "}
                        </span>
{"\n                  "}
                        <span className="px-2 py-0.5 rounded bg-surface-container-lowest text-on-surface font-label text-label-sm tabular-nums" data-design-text-token="label-sm">8</span>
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
          {/* Subtle Liquid-Glass Top Bar */}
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
          <main className="flex-1 max-w-[1160px] w-full mx-auto px-gutter-xl py-gutter-xl flex flex-col gap-gutter-xl">
{"\n\n        "}
            {/* Page Heading */}
{"\n        "}
            <div className="flex flex-col gap-gutter-xs">
{"\n          "}
              <h1 className="font-headline text-headline-lg text-on-surface text-balance" data-design-text-token="headline-lg">{"\n            Submission history & certificates\n          "}</h1>
{"\n          "}
              <p className="font-body text-body-lg text-on-surface-variant text-pretty" data-design-text-token="body-lg">{"\n            Review past evaluations, mentor notes from Elena Rostova, and download your verified module certificates.\n          "}</p>
{"\n        "}
            </div>
{"\n\n        "}
            {/* Top Asymmetric Summary: Certificates Highlight + Evaluation Metrics */}
{"\n        "}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
{"\n          "}
              {/* Earned Certificates Card (8 cols) */}
{"\n          "}
              <section aria-label="Earned certificates" className="lg:col-span-8 rounded-lg bg-gradient-to-br from-mint-teal/20 via-surface-container-lowest to-surface-container-lowest p-gutter-xl shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col justify-between gap-gutter-md">
{"\n            "}
                <div className="flex items-center justify-between gap-gutter-md">
{"\n              "}
                  <div className="flex items-center gap-gutter-sm">
{"\n                "}
                    <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">workspace_premium</span>
{"\n                "}
                    <h2 className="font-headline text-title-lg text-on-surface" data-design-text-token="title-lg">Completion certificates</h2>
{"\n              "}
                  </div>
{"\n              "}
                  <span id="cert-toast" className="font-label text-label-md text-primary" data-design-text-token="label-md">2 verified</span>
{"\n            "}
                </div>
{"\n\n            "}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
{"\n              "}
                  <div className="rounded-md bg-surface-container-lowest/90 p-gutter-md shadow-sm flex items-center justify-between gap-gutter-md">
{"\n                "}
                    <div className="min-w-0 flex flex-col gap-0.5">
{"\n                  "}
                      <span className="font-title text-title-md text-on-surface" data-design-text-token="title-md">Semantic HTML &amp; Landmarks</span>
{"\n                  "}
                      <span className="font-label text-label-sm text-on-surface-variant tabular-nums" data-design-text-token="label-sm">Issued Dec 05 · Score 94%</span>
{"\n                "}
                    </div>
{"\n                "}
                    <PraxisButton size="sm" variant="secondary" className="cert-btn shrink-0" data-cert-name="Semantic HTML & Landmarks">
                      <span className="material-symbols-outlined" aria-hidden="true">download</span>
                      PDF
                    </PraxisButton>
{"\n              "}
                  </div>
{"\n\n              "}
                  <div className="rounded-md bg-surface-container-lowest/90 p-gutter-md shadow-sm flex items-center justify-between gap-gutter-md">
{"\n                "}
                    <div className="min-w-0 flex flex-col gap-0.5">
{"\n                  "}
                      <span className="font-title text-title-md text-on-surface" data-design-text-token="title-md">Accessible DOM &amp; Modals</span>
{"\n                  "}
                      <span className="font-label text-label-sm text-on-surface-variant tabular-nums" data-design-text-token="label-sm">Issued Dec 16 · Score 95%</span>
{"\n                "}
                    </div>
{"\n                "}
                    <PraxisButton size="sm" variant="secondary" className="cert-btn shrink-0" data-cert-name="Accessible DOM & Modals">
                      <span className="material-symbols-outlined" aria-hidden="true">download</span>
                      PDF
                    </PraxisButton>
{"\n              "}
                  </div>
{"\n            "}
                </div>
{"\n          "}
              </section>
{"\n\n          "}
              {/* Evaluation Summary Card (4 cols) */}
{"\n          "}
              <section aria-label="Evaluation summary" className="lg:col-span-4 rounded-lg bg-surface-container-lowest p-gutter-xl shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col justify-between gap-gutter-md">
{"\n            "}
                <span className="font-label text-label-md text-on-surface-variant" data-design-text-token="label-md">Evaluation average</span>
{"\n            "}
                <div className="flex items-baseline gap-gutter-sm">
{"\n              "}
                  <span className="font-headline text-display-lg text-on-surface tabular-nums" data-design-text-token="display-lg">89</span>
{"\n              "}
                  <span className="font-title text-title-lg text-on-surface-variant tabular-nums" data-design-text-token="title-lg">/ 100</span>
{"\n            "}
                </div>
{"\n            "}
                <div className="flex items-center gap-gutter-md">
{"\n              "}
                  <span className="font-label text-label-md text-primary tabular-nums" data-design-text-token="label-md">4 Approved</span>
{"\n              "}
                  <span className="w-1 h-1 rounded-full bg-outline-variant" aria-hidden="true"></span>
{"\n              "}
                  <span className="font-label text-label-md text-tertiary tabular-nums" data-design-text-token="label-md">1 Needs revision</span>
{"\n            "}
                </div>
{"\n          "}
              </section>
{"\n        "}
            </div>
{"\n\n        "}
            {/* Submissions Table Card */}
{"\n        "}
            <section aria-label="Past submissions table" className="rounded-lg bg-surface-container-lowest p-gutter-xl shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col gap-gutter-lg">
{"\n          "}
              {/* Filter & Search Header */}
{"\n          "}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
{"\n            "}
                <HistoryTabs />
{"\n\n            "}
                <div className="relative w-full sm:w-64">
{"\n              "}
                  <span className="material-symbols-outlined text-title-md text-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true">search</span>
{"\n              "}
                  <input id="history-search" type="search" placeholder="Search submissions..." className="w-full rounded-full bg-surface-container-low/80 border-0 pl-10 pr-4 py-2 font-body text-body-md text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary/30" />
{"\n            "}
                </div>
{"\n          "}
              </div>
{"\n\n          "}
              {/* Responsive Table */}
{"\n          "}
              <div className="overflow-x-auto">
{"\n            "}
                <table className="w-full text-left border-collapse">
{"\n              "}
                  <thead>
{"\n                "}
                    <tr className="text-on-surface-variant font-label text-label-md border-b border-surface-container">
{"\n                  "}
                      <th className="pb-3 pr-4 font-medium" data-design-text-token="label-md">Assignment</th>
{"\n                  "}
                      <th className="pb-3 px-4 font-medium" data-design-text-token="label-md">Submitted</th>
{"\n                  "}
                      <th className="pb-3 px-4 font-medium" data-design-text-token="label-md">Status</th>
{"\n                  "}
                      <th className="pb-3 px-4 font-medium" data-design-text-token="label-md">Score</th>
{"\n                  "}
                      <th className="pb-3 px-4 font-medium" data-design-text-token="label-md">Mentor notes</th>
{"\n                  "}
                      <th className="pb-3 pl-4 font-medium text-right" data-design-text-token="label-md">Certificate</th>
{"\n                "}
                    </tr>
{"\n              "}
                  </thead>
{"\n              "}
                  <tbody className="divide-y divide-surface-container-low">
{"\n                "}
                    {/* Row 1 */}
{"\n                "}
                    <tr className="history-row" data-status="approved" data-title="semantic article layout html">
{"\n                  "}
                      <td className="py-4 pr-4">
{"\n                    "}
                        <div className="flex flex-col gap-0.5">
{"\n                      "}
                          <span className="font-title text-title-md text-on-surface" data-design-text-token="title-md">Semantic article layout</span>
{"\n                      "}
                          <span className="font-mono text-label-sm text-primary" data-design-text-token="label-sm">HTML</span>
{"\n                    "}
                        </div>
{"\n                  "}
                      </td>
{"\n                  "}
                      <td className="py-4 px-4 font-body text-body-md text-on-surface-variant tabular-nums" data-design-text-token="body-md">Dec 04</td>
{"\n                  "}
                      <td className="py-4 px-4">
{"\n                    "}
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-primary/10 text-primary font-label text-label-sm" data-design-text-token="label-sm">Approved</span>
{"\n                  "}
                      </td>
{"\n                  "}
                      <td className="py-4 px-4 font-title text-title-md text-on-surface tabular-nums whitespace-nowrap" data-design-text-token="title-md">94 / 100</td>
{"\n                  "}
                      <td className="py-4 px-4 font-body text-body-md text-on-surface-variant max-w-xs" data-design-text-token="body-md">{"\n                    Clean landmark structure and accessible heading hierarchy.\n                  "}</td>
{"\n                  "}
                      <td className="py-4 pl-4 text-right">
{"\n                    "}
                        <PraxisButton size="sm" variant="secondary" className="cert-btn" data-cert-name="Semantic HTML & Landmarks">
                          <span className="material-symbols-outlined" aria-hidden="true">download</span>
                          Certificate
                        </PraxisButton>
{"\n                  "}
                      </td>
{"\n                "}
                    </tr>
{"\n\n                "}
                    {/* Row 2 */}
{"\n                "}
                    <tr className="history-row" data-status="approved" data-title="flexbox navigation header css">
{"\n                  "}
                      <td className="py-4 pr-4">
{"\n                    "}
                        <div className="flex flex-col gap-0.5">
{"\n                      "}
                          <span className="font-title text-title-md text-on-surface" data-design-text-token="title-md">Flexbox navigation header</span>
{"\n                      "}
                          <span className="font-mono text-label-sm text-primary" data-design-text-token="label-sm">CSS</span>
{"\n                    "}
                        </div>
{"\n                  "}
                      </td>
{"\n                  "}
                      <td className="py-4 px-4 font-body text-body-md text-on-surface-variant tabular-nums" data-design-text-token="body-md">Dec 08</td>
{"\n                  "}
                      <td className="py-4 px-4">
{"\n                    "}
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-primary/10 text-primary font-label text-label-sm" data-design-text-token="label-sm">Approved</span>
{"\n                  "}
                      </td>
{"\n                  "}
                      <td className="py-4 px-4 font-title text-title-md text-on-surface tabular-nums whitespace-nowrap" data-design-text-token="title-md">90 / 100</td>
{"\n                  "}
                      <td className="py-4 px-4 font-body text-body-md text-on-surface-variant max-w-xs" data-design-text-token="body-md">{"\n                    Good alignment and focus-visible states across breakpoints.\n                  "}</td>
{"\n                  "}
                      <td className="py-4 pl-4 text-right">
{"\n                    "}
                        <span className="font-label text-label-sm text-on-surface-variant" data-design-text-token="label-sm">Module in progress</span>
{"\n                  "}
                      </td>
{"\n                "}
                    </tr>
{"\n\n                "}
                    {/* Row 3 */}
{"\n                "}
                    <tr className="history-row bg-tertiary-container/5" data-status="revision" data-title="interactive faq accordion js">
{"\n                  "}
                      <td className="py-4 pr-4">
{"\n                    "}
                        <div className="flex flex-col gap-0.5">
{"\n                      "}
                          <span className="font-title text-title-md text-on-surface" data-design-text-token="title-md">Interactive FAQ accordion</span>
{"\n                      "}
                          <span className="font-mono text-label-sm text-primary" data-design-text-token="label-sm">JS</span>
{"\n                    "}
                        </div>
{"\n                  "}
                      </td>
{"\n                  "}
                      <td className="py-4 px-4 font-body text-body-md text-on-surface-variant tabular-nums" data-design-text-token="body-md">Dec 12</td>
{"\n                  "}
                      <td className="py-4 px-4">
{"\n                    "}
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-tertiary-container/15 text-tertiary font-label text-label-sm whitespace-nowrap" data-design-text-token="label-sm">Needs Revision</span>
{"\n                  "}
                      </td>
{"\n                  "}
                      <td className="py-4 px-4 font-title text-title-md text-tertiary tabular-nums whitespace-nowrap" data-design-text-token="title-md">74 / 100</td>
{"\n                  "}
                      <td className="py-4 px-4 font-body text-body-md text-on-surface-variant max-w-xs" data-design-text-token="body-md">{"\n                    Update aria-expanded on toggle and add Escape key handling.\n                  "}</td>
{"\n                  "}
                      <td className="py-4 pl-4 text-right">
{"\n                    "}
                        <PraxisButton size="sm" href="#my-tasks">Revise</PraxisButton>
{"\n                  "}
                      </td>
{"\n                "}
                    </tr>
{"\n\n                "}
                    {/* Row 4 */}
{"\n                "}
                    <tr className="history-row" data-status="approved" data-title="accessible modal dialog js">
{"\n                  "}
                      <td className="py-4 pr-4">
{"\n                    "}
                        <div className="flex flex-col gap-0.5">
{"\n                      "}
                          <span className="font-title text-title-md text-on-surface" data-design-text-token="title-md">Accessible modal dialog</span>
{"\n                      "}
                          <span className="font-mono text-label-sm text-primary" data-design-text-token="label-sm">JS</span>
{"\n                    "}
                        </div>
{"\n                  "}
                      </td>
{"\n                  "}
                      <td className="py-4 px-4 font-body text-body-md text-on-surface-variant tabular-nums" data-design-text-token="body-md">Dec 15</td>
{"\n                  "}
                      <td className="py-4 px-4">
{"\n                    "}
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-primary/10 text-primary font-label text-label-sm" data-design-text-token="label-sm">Approved</span>
{"\n                  "}
                      </td>
{"\n                  "}
                      <td className="py-4 px-4 font-title text-title-md text-on-surface tabular-nums whitespace-nowrap" data-design-text-token="title-md">95 / 100</td>
{"\n                  "}
                      <td className="py-4 px-4 font-body text-body-md text-on-surface-variant max-w-xs" data-design-text-token="body-md">{"\n                    Solid focus trap implementation and keyboard navigation.\n                  "}</td>
{"\n                  "}
                      <td className="py-4 pl-4 text-right">
{"\n                    "}
                        <PraxisButton size="sm" variant="secondary" className="cert-btn" data-cert-name="Accessible DOM & Modals">
                          <span className="material-symbols-outlined" aria-hidden="true">download</span>
                          Certificate
                        </PraxisButton>
{"\n                  "}
                      </td>
{"\n                "}
                    </tr>
{"\n\n                "}
                    {/* Row 5 */}
{"\n                "}
                    <tr className="history-row" data-status="approved" data-title="product card grid css">
{"\n                  "}
                      <td className="py-4 pr-4">
{"\n                    "}
                        <div className="flex flex-col gap-0.5">
{"\n                      "}
                          <span className="font-title text-title-md text-on-surface" data-design-text-token="title-md">Product card grid</span>
{"\n                      "}
                          <span className="font-mono text-label-sm text-primary" data-design-text-token="label-sm">CSS</span>
{"\n                    "}
                        </div>
{"\n                  "}
                      </td>
{"\n                  "}
                      <td className="py-4 px-4 font-body text-body-md text-on-surface-variant tabular-nums" data-design-text-token="body-md">Dec 17</td>
{"\n                  "}
                      <td className="py-4 px-4">
{"\n                    "}
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-primary/10 text-primary font-label text-label-sm" data-design-text-token="label-sm">Approved</span>
{"\n                  "}
                      </td>
{"\n                  "}
                      <td className="py-4 px-4 font-title text-title-md text-on-surface tabular-nums" data-design-text-token="title-md">92 / 100</td>
{"\n                  "}
                      <td className="py-4 px-4 font-body text-body-md text-on-surface-variant max-w-xs" data-design-text-token="body-md">{"\n                    Balanced spacing and crisp hover transitions.\n                  "}</td>
{"\n                  "}
                      <td className="py-4 pl-4 text-right">
{"\n                    "}
                        <span className="font-label text-label-sm text-on-surface-variant" data-design-text-token="label-sm">Module in progress</span>
{"\n                  "}
                      </td>
{"\n                "}
                    </tr>
{"\n              "}
                  </tbody>
{"\n            "}
                </table>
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
{"\n\n  "}
{"\n\n\n"}
    </Screen>
  );
}
