import { useEffect, useState } from 'react';
import { restoreTemplateSyntax } from '../lib/restoreTemplateSyntax';
import { FilterPills } from '../components/ListFilters';
import PraxisButton from '../components/PraxisButton';
import PraxisLogo from '../components/PraxisLogo';
import Screen from '../components/Screen';

function GuideTabs() {
  const [step, setStep] = useState('1');
  useEffect(() => {
    const onStep = (event) => setStep(String(event.detail));
    window.addEventListener('praxis-guide-step', onStep);
    return () => window.removeEventListener('praxis-guide-step', onStep);
  }, []);
  return (
    <FilterPills
      label="Onboarding steps"
      value={step}
      onChange={(next) => {
        setStep(next);
        window.__praxisGuideStep?.(Number(next));
      }}
      options={[
        ['1', '1 Navigate dashboard'],
        ['2', '2 Open the PDF task'],
        ['3', '3 Submit assignments'],
        ['4', '4 Mentor feedback'],
      ]}
    />
  );
}

const SCRIPT = restoreTemplateSyntax("(function () {\n      const stepsData = {\n        1: {\n          badge: 'Visual cue · Step 1 of 4',\n          tooltip: 'Look for the green \"Next due\" card at the top of your dashboard—it counts down to your closest deadline.',\n          cueLabel: 'NEXT DUE',\n          cueTitle: 'Build a responsive pricing page',\n          cueAction: 'Open'\n        },\n        2: {\n          badge: 'Visual cue · Step 2 of 4',\n          tooltip: 'Open any assigned task to read the PDF brief and start the timeline.',\n          cueLabel: 'YOUR TASK',\n          cueTitle: 'Task title and attached PDF',\n          cueAction: 'Open'\n        },\n        3: {\n          badge: 'Visual cue · Step 3 of 4',\n          tooltip: 'Submit a PDF, GitHub link, live link, or screenshots when your work is ready.',\n          cueLabel: 'READY TO SUBMIT',\n          cueTitle: 'PDF, links, or screenshots',\n          cueAction: 'Submit'\n        },\n        4: {\n          badge: 'Visual cue · Step 4 of 4',\n          tooltip: 'Open reviewed tasks to read Elena’s line-by-line code comments and rubric breakdown.',\n          cueLabel: 'MENTOR FEEDBACK',\n          cueTitle: 'Reviewed · 92 / 100 pts',\n          cueAction: 'View notes'\n        }\n      };\n\n      let currentStep = 1;\n      const pills = document.querySelectorAll('.step-pill');\n      const cards = document.querySelectorAll('.guide-card');\n      const badgeEl = document.getElementById('spotlight-badge');\n      const tooltipEl = document.getElementById('spotlight-tooltip');\n      const cueLabelEl = document.getElementById('spotlight-cue-label');\n      const cueTitleEl = document.getElementById('spotlight-cue-title');\n      const cueActionEl = document.getElementById('spotlight-cue-action');\n      const prevBtn = document.getElementById('guide-prev-btn');\n      const nextBtn = document.getElementById('guide-next-btn');\n\n      function setStep(step) {\n        currentStep = step;\n        const data = stepsData[step];\n        if (!data) return;\n\n        if (badgeEl) badgeEl.textContent = data.badge;\n        if (tooltipEl) tooltipEl.textContent = data.tooltip;\n        if (cueLabelEl) cueLabelEl.textContent = data.cueLabel;\n        if (cueTitleEl) cueTitleEl.textContent = data.cueTitle;\n        if (cueActionEl) cueActionEl.textContent = data.cueAction;\n\n        pills.forEach((pill) => {\n          const active = Number(pill.getAttribute('data-step')) === step;\n          pill.setAttribute('aria-selected', String(active));\n          pill.classList.toggle('bg-primary', active);\n          pill.classList.toggle('text-on-primary', active);\n          pill.classList.toggle('bg-surface-container-low', !active);\n          pill.classList.toggle('text-on-surface-variant', !active);\n        });\n\n        cards.forEach((card) => {\n          const active = Number(card.getAttribute('data-guide-card')) === step;\n          card.classList.toggle('bg-surface-container-lowest', active);\n          card.classList.toggle('bg-surface-container-lowest/85', !active);\n        });\n\n        window.dispatchEvent(new CustomEvent('praxis-guide-step', { detail: step }));\n      }\n\n      window.__praxisGuideStep = setStep;\n\n      pills.forEach((pill) => {\n        pill.addEventListener('click', () => {\n          setStep(Number(pill.getAttribute('data-step')));\n        });\n      });\n\n      cards.forEach((card) => {\n        card.addEventListener('click', () => {\n          setStep(Number(card.getAttribute('data-guide-card')));\n        });\n      });\n\n      if (prevBtn) {\n        prevBtn.addEventListener('click', () => {\n          setStep(currentStep > 1 ? currentStep - 1 : 4);\n        });\n      }\n\n      if (nextBtn) {\n        nextBtn.addEventListener('click', () => {\n          setStep(currentStep < 4 ? currentStep + 1 : 1);\n        });\n      }\n\n      // Interactive progress tracker check-off\n      const completeButtons = document.querySelectorAll('.complete-step-btn');\n      const trackerFill = document.getElementById('tracker-progress-fill');\n      const trackerBar = document.getElementById('tracker-progressbar');\n      const trackerPercent = document.getElementById('tracker-percent');\n      const trackerSummary = document.getElementById('tracker-summary');\n\n      function updateProgressTracker() {\n        let doneCount = 0;\n        completeButtons.forEach((btn) => {\n          if (btn.getAttribute('aria-pressed') === 'true') doneCount += 1;\n        });\n        const pct = Math.round((doneCount / 4) * 100);\n        if (trackerFill) trackerFill.style.width = `$OPENpct}%`;\n        if (trackerBar) trackerBar.setAttribute('aria-valuenow', String(pct));\n        if (trackerPercent) trackerPercent.textContent = `$OPENpct}%`;\n        if (trackerSummary) {\n          trackerSummary.textContent = doneCount === 4\n            ? 'All 4 steps completed · You are ready to explore Praxis'\n            : `$OPENdoneCount} of 4 steps completed · Check off each step as you explore`;\n        }\n      }\n\n      completeButtons.forEach((btn) => {\n        btn.addEventListener('click', (event) => {\n          event.stopPropagation();\n          const isDone = btn.getAttribute('aria-pressed') === 'true';\n          const nextDone = !isDone;\n          btn.setAttribute('aria-pressed', String(nextDone));\n\n          const icon = btn.querySelector('.material-symbols-outlined');\n          const label = btn.querySelector('[data-design-text-token]');\n\n          btn.classList.toggle('bg-primary/10', nextDone);\n          btn.classList.toggle('text-primary', nextDone);\n          btn.classList.toggle('bg-surface-container-low', !nextDone);\n          btn.classList.toggle('hover:bg-surface-container', !nextDone);\n          btn.classList.toggle('text-on-surface-variant', !nextDone);\n\n          if (icon) {\n            icon.textContent = nextDone ? 'check_circle' : 'radio_button_unchecked';\n            icon.style.fontVariationSettings = nextDone ? \"'FILL' 1\" : \"'FILL' 0\";\n          }\n          if (label) {\n            label.textContent = nextDone ? 'Completed' : 'Mark done';\n          }\n\n          updateProgressTracker();\n        });\n      });\n    })();");

export default function InternOnboardingGuide() {
  return (
    <Screen title="Intern Onboarding & Guide — Praxis" script={SCRIPT}>
{"\n\n  "}
      <div className="min-h-screen w-full relative bg-surface flex flex-col" data-stitch-vh="min-h-[1024px]===min-h-screen">
{"\n    "}
        {/* Subtle atmospheric gradient wash across the light page backdrop */}
{"\n    "}
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 bg-gradient-to-br from-mint-teal/15 via-surface to-deep-teal/10"></div>
{"\n\n    "}
        {/* Liquid-Glass Onboarding Top Bar */}
{"\n    "}
        <header className="sticky top-0 z-20 bg-surface-container-lowest/75 backdrop-blur-xl px-gutter-xl py-gutter-md shadow-[0_8px_28px_-10px_rgba(6,125,104,0.08)] flex items-center justify-between gap-gutter-md">
{"\n      "}
          <div className="flex items-center gap-gutter-sm">
{"\n        "}
            <PraxisLogo size={28} decorative />
{"\n        "}
            <span className="font-headline text-title-lg text-on-surface tracking-tight" data-design-text-token="title-lg">Praxis</span>
{"\n        "}
            <span className="w-1 h-1 rounded-full bg-outline-variant" aria-hidden="true"></span>
{"\n        "}
            <span className="font-label text-label-md text-on-surface-variant" data-design-text-token="label-md">Intern Guide · Cohort 04</span>
{"\n      "}
          </div>
{"\n\n      "}
          <div className="flex items-center gap-gutter-md">
{"\n        "}
            <a href="#intern-dashboard" className="font-label text-label-md text-on-surface-variant hover:text-on-surface transition-colors duration-state-change ease-state-change" data-design-text-token="label-md">{"\n          Skip tour\n        "}</a>
{"\n        "}
            <PraxisButton href="#intern-dashboard">
              Go to Dashboard
              <span className="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
            </PraxisButton>
{"\n      "}
          </div>
{"\n    "}
        </header>
{"\n\n    "}
        {/* Main Onboarding Content */}
{"\n    "}
        <main className="relative z-10 flex-1 max-w-[1280px] w-full mx-auto px-gutter-xl py-gutter-xl flex flex-col gap-gutter-xl">
{"\n\n      "}
          {/* Welcome Hero Card */}
{"\n      "}
          <section aria-label="Welcome to Praxis" className="rounded-lg bg-gradient-to-br from-mint-teal/20 via-surface-container-lowest to-surface-container-lowest px-gutter-xl py-gutter-lg shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center">
{"\n        "}
            <div className="lg:col-span-7 flex flex-col gap-gutter-md">
{"\n          "}
              <div className="inline-flex items-center gap-gutter-xs self-start px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container">
{"\n            "}
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">waving_hand</span>
{"\n            "}
                <span className="font-label text-label-md" data-design-text-token="label-md">Welcome, Maya</span>
{"\n          "}
              </div>
{"\n\n          "}
              <h1 className="font-headline text-display-lg text-on-surface text-balance" data-design-text-token="display-lg">{"\n            Your calm space to learn by building.\n          "}</h1>
{"\n\n          "}
              <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty" data-design-text-token="body-lg">{"\n            Take two minutes to see how Praxis works—from finding your next task on the dashboard to opening the PDF, submitting work, and checking notifications.\n          "}</p>
{"\n\n          "}
              {/* 4-Step Quick Jump Pills */}
{"\n          "}
              <div className="pt-gutter-xs">
                <GuideTabs />
              </div>
{"\n        "}
            </div>
{"\n\n        "}
            {/* Friendly Hero Illustration */}
{"\n        "}
            <div className="lg:col-span-5 flex items-center justify-center">
{"\n          "}
              <img src="/images/designer-girl-bro.svg?v=theme2" alt="Illustration of a designer working at a laptop with a cat nearby" className="w-full max-w-[300px] h-auto max-h-[300px] object-contain" />
{"\n        "}
            </div>
{"\n      "}
          </section>
{"\n\n      "}
          {/* Interactive Onboarding Progress Tracker */}
{"\n      "}
          <section aria-label="Onboarding progress tracker" className="rounded-lg bg-surface-container-lowest px-gutter-xl py-gutter-lg shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
{"\n        "}
            <div className="flex items-center gap-gutter-md">
{"\n          "}
              <div className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
{"\n            "}
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">task_alt</span>
{"\n          "}
              </div>
{"\n          "}
              <div className="flex flex-col gap-0.5">
{"\n            "}
                <h2 className="font-title text-title-md text-on-surface" data-design-text-token="title-md">Your exploration progress</h2>
{"\n            "}
                <span id="tracker-summary" className="font-body text-label-md text-on-surface-variant tabular-nums" data-design-text-token="label-md">1 of 4 steps completed · Check off each step as you explore</span>
{"\n          "}
              </div>
{"\n        "}
            </div>
{"\n\n        "}
            <div className="flex items-center gap-gutter-md sm:w-80">
{"\n          "}
              <div id="tracker-progressbar" className="flex-1 h-2.5 rounded-full bg-surface-container-low overflow-hidden" role="progressbar" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100" aria-label="Onboarding completion">
{"\n            "}
                <div id="tracker-progress-fill" className="h-full rounded-full bg-gradient-to-r from-mint-teal to-deep-teal transition-[width] duration-state-change ease-state-change" style={{ "width": "25%" }}></div>
{"\n          "}
              </div>
{"\n          "}
              <span id="tracker-percent" className="font-title text-title-md text-primary tabular-nums shrink-0" data-design-text-token="title-md">25%</span>
{"\n        "}
            </div>
{"\n      "}
          </section>
{"\n\n      "}
          {/* Step-by-Step Interactive Guide + Visual Tooltip Spotlight */}
{"\n      "}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
{"\n\n        "}
            {/* Left (7 cols): Clear 4-Step Guide Cards */}
{"\n        "}
            <section aria-label="Step-by-step guide" className="lg:col-span-7 flex flex-col gap-gutter-md">
{"\n          "}
              {/* Step 1 */}
{"\n          "}
              <article data-guide-card="1" className="guide-card rounded-lg bg-surface-container-lowest p-gutter-lg shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col gap-gutter-md cursor-pointer">
{"\n            "}
                <div className="flex items-start justify-between gap-gutter-md">
{"\n              "}
                  <div className="flex items-center gap-gutter-md">
{"\n                "}
                    <div className="w-11 h-11 rounded-md bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
{"\n                  "}
                      <span className="material-symbols-outlined text-title-lg" aria-hidden="true">space_dashboard</span>
{"\n                "}
                    </div>
{"\n                "}
                    <div className="flex flex-col gap-0.5">
{"\n                  "}
                      <span className="font-label text-label-sm text-primary" data-design-text-token="label-sm">Step 1 · Dashboard</span>
{"\n                  "}
                      <h2 className="font-title text-title-lg text-on-surface" data-design-text-token="title-lg">Navigate your dashboard</h2>
{"\n                "}
                    </div>
{"\n              "}
                  </div>
{"\n              "}
                  <button type="button" aria-pressed="true" data-complete-step="1" className="complete-step-btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10 text-primary font-label text-label-sm transition-colors duration-state-change ease-state-change shrink-0">
{"\n                "}
                    <span className="material-symbols-outlined text-title-md" style={{ "fontVariationSettings": "'FILL' 1" }} aria-hidden="true">check_circle</span>
{"\n                "}
                    <span data-design-text-token="label-sm">Completed</span>
{"\n              "}
                  </button>
{"\n            "}
                </div>
{"\n\n            "}
                <p className="font-body text-body-md text-on-surface-variant text-pretty" data-design-text-token="body-md">
{"\n              Your dashboard opens with a single "}
                  <strong>Next due</strong>
{" card so you always know what matters today. Below it, track your in-progress tasks, completion ring, and weekly deadlines.\n            "}
                </p>
{"\n\n            "}
                {/* Friendly Tooltip Callout */}
{"\n            "}
                <div className="rounded-md bg-surface-container-low/80 px-gutter-md py-3 flex items-start gap-gutter-sm">
{"\n              "}
                  <span className="material-symbols-outlined text-title-md text-primary shrink-0 mt-0.5" aria-hidden="true">lightbulb</span>
{"\n              "}
                  <p className="font-body text-label-md text-on-surface-variant text-pretty" data-design-text-token="label-md">
{"\n                "}
                    <strong className="text-on-surface">Quick tip:</strong>
{" Use the left glass sidebar anytime to switch between Dashboard, My Tasks, Timeline, and Learn.\n              "}
                  </p>
{"\n            "}
                </div>
{"\n          "}
              </article>
{"\n\n          "}
              {/* Step 2 */}
{"\n          "}
              <article data-guide-card="2" className="guide-card rounded-lg bg-surface-container-lowest/85 p-gutter-lg shadow-[0_8px_24px_-8px_rgba(6,125,104,0.06)] flex flex-col gap-gutter-sm cursor-pointer">
{"\n            "}
                <div className="flex items-start justify-between gap-gutter-md">
{"\n              "}
                  <div className="flex items-center gap-gutter-md">
{"\n                "}
                    <div className="w-11 h-11 rounded-md bg-surface-container-low text-primary flex items-center justify-center shrink-0">
{"\n                  "}
                      <span className="material-symbols-outlined text-title-lg" aria-hidden="true">code</span>
{"\n                "}
                    </div>
{"\n                "}
                    <div className="flex flex-col gap-0.5">
{"\n                  "}
                      <span className="font-label text-label-sm text-on-surface-variant" data-design-text-token="label-sm">Step 2 · Task PDF</span>
{"\n                  "}
                      <h2 className="font-title text-title-lg text-on-surface" data-design-text-token="title-lg">Open your assigned PDF task</h2>
{"\n                "}
                    </div>
{"\n              "}
                  </div>
{"\n              "}
                  <button type="button" aria-pressed="false" data-complete-step="2" className="complete-step-btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface-variant font-label text-label-sm transition-colors duration-state-change ease-state-change shrink-0">
{"\n                "}
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">radio_button_unchecked</span>
{"\n                "}
                    <span data-design-text-token="label-sm">Mark done</span>
{"\n              "}
                  </button>
{"\n            "}
                </div>
{"\n            "}
                <p className="font-body text-body-md text-on-surface-variant text-pretty" data-design-text-token="body-md">
{"\n              Select any task from "}
                  <strong>My Tasks</strong>
{" to see the title, timeline, and attached PDF.\n            "}
                </p>
{"\n          "}
              </article>
{"\n\n          "}
              {/* Step 3 */}
{"\n          "}
              <article data-guide-card="3" className="guide-card rounded-lg bg-surface-container-lowest/85 p-gutter-lg shadow-[0_8px_24px_-8px_rgba(6,125,104,0.06)] flex flex-col gap-gutter-sm cursor-pointer">
{"\n            "}
                <div className="flex items-start justify-between gap-gutter-md">
{"\n              "}
                  <div className="flex items-center gap-gutter-md">
{"\n                "}
                    <div className="w-11 h-11 rounded-md bg-surface-container-low text-primary flex items-center justify-center shrink-0">
{"\n                  "}
                      <span className="material-symbols-outlined text-title-lg" aria-hidden="true">cloud_upload</span>
{"\n                "}
                    </div>
{"\n                "}
                    <div className="flex flex-col gap-0.5">
{"\n                  "}
                      <span className="font-label text-label-sm text-on-surface-variant" data-design-text-token="label-sm">Step 3 · Submissions</span>
{"\n                  "}
                      <h2 className="font-title text-title-lg text-on-surface" data-design-text-token="title-lg">Submit your task</h2>
{"\n                "}
                    </div>
{"\n              "}
                  </div>
{"\n              "}
                  <button type="button" aria-pressed="false" data-complete-step="3" className="complete-step-btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface-variant font-label text-label-sm transition-colors duration-state-change ease-state-change shrink-0">
{"\n                "}
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">radio_button_unchecked</span>
{"\n                "}
                    <span data-design-text-token="label-sm">Mark done</span>
{"\n              "}
                  </button>
{"\n            "}
                </div>
{"\n            "}
                <p className="font-body text-body-md text-on-surface-variant text-pretty" data-design-text-token="body-md">
{"\n              Upload a PDF, share a GitHub link, add a live hosted link, or attach photos and screenshots, then press "}
                  <strong>Submit task</strong>
{".\n            "}
                </p>
{"\n          "}
              </article>
{"\n\n          "}
              {/* Step 4 */}
{"\n          "}
              <article data-guide-card="4" className="guide-card rounded-lg bg-surface-container-lowest/85 p-gutter-lg shadow-[0_8px_24px_-8px_rgba(6,125,104,0.06)] flex flex-col gap-gutter-sm cursor-pointer">
{"\n            "}
                <div className="flex items-start justify-between gap-gutter-md">
{"\n              "}
                  <div className="flex items-center gap-gutter-md">
{"\n                "}
                    <div className="w-11 h-11 rounded-md bg-surface-container-low text-primary flex items-center justify-center shrink-0">
{"\n                  "}
                      <span className="material-symbols-outlined text-title-lg" aria-hidden="true">rate_review</span>
{"\n                "}
                    </div>
{"\n                "}
                    <div className="flex flex-col gap-0.5">
{"\n                  "}
                      <span className="font-label text-label-sm text-on-surface-variant" data-design-text-token="label-sm">Step 4 · Feedback</span>
{"\n                  "}
                      <h2 className="font-title text-title-lg text-on-surface" data-design-text-token="title-lg">Watch for assignment updates</h2>
{"\n                "}
                    </div>
{"\n              "}
                  </div>
{"\n              "}
                  <button type="button" aria-pressed="false" data-complete-step="4" className="complete-step-btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface-variant font-label text-label-sm transition-colors duration-state-change ease-state-change shrink-0">
{"\n                "}
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">radio_button_unchecked</span>
{"\n                "}
                    <span data-design-text-token="label-sm">Mark done</span>
{"\n              "}
                  </button>
{"\n            "}
                </div>
{"\n            "}
                <p className="font-body text-body-md text-on-surface-variant text-pretty" data-design-text-token="body-md">{"\n              New tasks appear in Notifications and Pending tasks. After you submit, your mentor is notified and can open the files and links you sent.\n            "}</p>
{"\n          "}
              </article>
{"\n        "}
            </section>
{"\n\n        "}
            {/* Right (5 cols): Visual Cue Spotlight + Friendly Illustration */}
{"\n        "}
            <aside aria-label="Visual guide preview" className="lg:col-span-5 flex flex-col gap-gutter-lg">
{"\n\n          "}
              {/* Interactive Visual Cue Card with Floating Tooltip */}
{"\n          "}
              <div className="rounded-lg bg-surface-container-lowest p-gutter-lg shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col gap-gutter-md">
{"\n            "}
                <div className="flex items-center justify-between gap-gutter-sm">
{"\n              "}
                  <span id="spotlight-badge" className="font-label text-label-md text-primary" data-design-text-token="label-md">Visual cue · Step 1 of 4</span>
{"\n              "}
                  <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">help_outline</span>
{"\n            "}
                </div>
{"\n\n            "}
                {/* Mini Interface Schematic with Friendly Tooltip */}
{"\n            "}
                <div className="rounded-md bg-surface p-gutter-md flex flex-col gap-gutter-md">
{"\n              "}
                  {/* Tooltip Bubble */}
{"\n              "}
                  <div className="rounded-md bg-deep-teal text-on-primary p-gutter-md shadow-sm flex items-start gap-gutter-sm">
{"\n                "}
                    <span className="material-symbols-outlined text-title-md text-on-primary-container shrink-0 mt-0.5" aria-hidden="true">info</span>
{"\n                "}
                    <p id="spotlight-tooltip" className="font-body text-body-md text-on-primary text-pretty" data-design-text-token="body-md">{"\n                  Look for the green \"Next due\" card at the top of your dashboard—it counts down to your closest deadline.\n                "}</p>
{"\n              "}
                  </div>
{"\n\n              "}
                  {/* Mini Wireframe Cue */}
{"\n              "}
                  <div className="rounded-md bg-surface-container-lowest p-3 shadow-sm flex items-center justify-between gap-3">
{"\n                "}
                    <div className="flex flex-col gap-0.5">
{"\n                  "}
                      <span id="spotlight-cue-label" className="font-label text-label-sm text-primary" data-design-text-token="label-sm">NEXT DUE</span>
{"\n                  "}
                      <span id="spotlight-cue-title" className="font-title text-title-md text-on-surface" data-design-text-token="title-md">Build a responsive pricing page</span>
{"\n                "}
                    </div>
{"\n                "}
                    <span id="spotlight-cue-action" className="px-3 py-1.5 rounded bg-primary/10 text-primary font-label text-label-sm shrink-0" data-design-text-token="label-sm">Open</span>
{"\n              "}
                  </div>
{"\n            "}
                </div>
{"\n\n            "}
                {/* Stepper Controls */}
{"\n            "}
                <div className="flex items-center justify-between pt-1">
{"\n              "}
                  <PraxisButton id="guide-prev-btn" size="sm" variant="secondary">
                    <span className="material-symbols-outlined" aria-hidden="true">chevron_left</span>
                    Previous
                  </PraxisButton>
                  <PraxisButton id="guide-next-btn" size="sm">
                    Next tip
                    <span className="material-symbols-outlined" aria-hidden="true">chevron_right</span>
                  </PraxisButton>
{"\n            "}
                </div>
{"\n          "}
              </div>
{"\n\n          "}
              {/* Second Friendly Illustration Card */}
{"\n          "}
              <div className="flex-1 rounded-lg bg-surface-container-lowest p-gutter-lg shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col justify-between gap-gutter-md">
{"\n            "}
                <div className="rounded-md overflow-hidden bg-surface-container-low">
{"\n              "}
                  <img src="/images/onboarding-spotlight.png" alt="Illustration of a task brief, submission, and mentor checkmark" className="w-full h-44 object-cover" />
{"\n            "}
                </div>
{"\n\n            "}
                <div className="flex flex-col gap-1">
{"\n              "}
                  <h3 className="font-title text-title-md text-on-surface" data-design-text-token="title-md">Need a hand later?</h3>
{"\n              "}
                  <p className="font-body text-body-md text-on-surface-variant text-pretty" data-design-text-token="body-md">{"\n                You can reopen this guide anytime from your Profile menu, or message your mentor Elena Rostova directly inside any assignment.\n              "}</p>
{"\n            "}
                </div>
{"\n          "}
              </div>
{"\n        "}
            </aside>
{"\n      "}
          </div>
{"\n\n      "}
          {/* Bottom Callout */}
{"\n      "}
          <section aria-label="Get started" className="rounded-lg bg-surface-container-lowest p-gutter-lg shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
{"\n        "}
            <div className="flex items-center gap-gutter-md">
{"\n          "}
              <span className="material-symbols-outlined text-headline-md text-primary" style={{ "fontVariationSettings": "'FILL' 1" }} aria-hidden="true">check_circle</span>
{"\n          "}
              <div className="flex flex-col gap-0.5">
{"\n            "}
                <span className="font-title text-title-md text-on-surface" data-design-text-token="title-md">You're all set to begin</span>
{"\n            "}
                <span className="font-body text-body-md text-on-surface-variant" data-design-text-token="body-md">Your first CSS assignment is ready on your dashboard.</span>
{"\n          "}
              </div>
{"\n        "}
            </div>
{"\n\n        "}
            <PraxisButton href="#intern-dashboard" className="shrink-0">
              Start with Dashboard
              <span className="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
            </PraxisButton>
{"\n      "}
          </section>
{"\n\n    "}
        </main>
{"\n  "}
      </div>
{"\n\n  "}
{"\n\n\n"}
    </Screen>
  );
}
