import PraxisLogo from '../components/PraxisLogo';
import PraxisButton from '../components/PraxisButton';
import Screen from '../components/Screen';

const SCRIPT = "(function () {\n      const hintBtn = document.getElementById('toggle-hint-btn');\n      const hintBody = document.getElementById('hint-body');\n      const hintChevron = document.getElementById('hint-chevron');\n\n      if (hintBtn && hintBody && hintChevron) {\n        hintBtn.addEventListener('click', () => {\n          const isHidden = hintBody.hidden;\n          hintBody.hidden = !isHidden;\n          hintBtn.setAttribute('aria-expanded', String(isHidden));\n          hintChevron.textContent = isHidden ? 'expand_less' : 'expand_more';\n        });\n      }\n\n      const codeInput = document.getElementById('lesson-code-input');\n      const resetBtn = document.getElementById('reset-code-btn');\n      const starterCode = codeInput ? codeInput.value : '';\n\n      if (resetBtn && codeInput) {\n        resetBtn.addEventListener('click', () => {\n          codeInput.value = starterCode;\n        });\n      }\n\n      const checkBtn = document.getElementById('check-btn');\n      const checkFeedback = document.getElementById('check-feedback');\n      const step2Icon = document.getElementById('step-2-icon');\n      const progressFill = document.getElementById('lesson-progress-fill');\n      const progressLabel = document.getElementById('progress-label');\n      const progressPercent = document.getElementById('progress-percent');\n      const topStepBadge = document.getElementById('top-step-badge');\n\n      if (checkBtn && checkFeedback) {\n        checkBtn.addEventListener('click', () => {\n          checkFeedback.hidden = false;\n          if (step2Icon) {\n            step2Icon.textContent = 'check_circle';\n            step2Icon.classList.remove('text-on-surface-variant');\n            step2Icon.classList.add('text-primary');\n            step2Icon.style.fontVariationSettings = \"'FILL' 1\";\n          }\n          if (progressFill) {\n            progressFill.classList.remove('w-2/5');\n            progressFill.classList.add('w-3/5');\n          }\n          if (progressLabel) progressLabel.textContent = 'Step 3 of 5';\n          if (progressPercent) progressPercent.textContent = '60%';\n          if (topStepBadge) topStepBadge.textContent = 'Step 3 of 5';\n        });\n      }\n    })();";

export default function Lesson() {
  return (
    <Screen title="Lesson — Praxis" script={SCRIPT}>
{"\n\n  "}
      <div className="min-h-screen w-full relative bg-surface flex flex-col" data-stitch-vh="min-h-[1024px]===min-h-screen">
{"\n    "}
        {/* Subtle atmospheric gradient wash across the light page backdrop */}
{"\n    "}
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 bg-gradient-to-br from-mint-teal/15 via-surface to-deep-teal/10"></div>
{"\n\n    "}
        {/* Liquid-Glass Lesson Top Bar */}
{"\n    "}
        <header className="sticky top-0 z-20 bg-surface-container-lowest/75 backdrop-blur-xl px-gutter-lg py-3 shadow-[0_8px_28px_-10px_rgba(6,125,104,0.08)] flex items-center justify-between gap-gutter-md">
{"\n      "}
          <div className="flex items-center gap-gutter-md min-w-0">
{"\n        "}
            <PraxisLogo size={28} decorative />
{"\n        "}
            <a href="#learn" className="inline-flex items-center gap-gutter-xs px-3 py-1.5 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface-variant hover:text-on-surface font-label text-label-md transition-colors duration-state-change ease-state-change shrink-0">
{"\n          "}
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_back</span>
{"\n          "}
              <span data-design-text-token="label-md">Back to Learn</span>
{"\n        "}
            </a>
{"\n        "}
            <span className="w-1 h-1 rounded-full bg-outline-variant shrink-0" aria-hidden="true"></span>
{"\n        "}
            <h1 className="font-title text-title-md text-on-surface truncate" data-design-text-token="title-md">{"\n          CSS Grid Fundamentals · Lesson 3: Card Rows\n        "}</h1>
{"\n        "}
            <span className="hidden sm:inline-flex px-2.5 py-0.5 rounded bg-surface-container-low font-mono text-mono-md text-primary shrink-0" data-design-text-token="mono-md">CSS</span>
{"\n      "}
          </div>
{"\n\n      "}
          <div className="flex items-center gap-gutter-md shrink-0">
{"\n        "}
            <span id="top-step-badge" className="inline-flex items-center px-3 py-1.5 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-md tabular-nums" data-design-text-token="label-md">{"\n          Step 2 of 5\n        "}</span>
{"\n      "}
          </div>
{"\n    "}
        </header>
{"\n\n    "}
        {/* Main Codecademy-Style Split Workspace */}
{"\n    "}
        <main className="relative z-10 flex-1 p-gutter-lg max-w-[1440px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
{"\n\n      "}
          {/* Left Column (5 cols): Instructions with Step Number & Hint */}
{"\n      "}
          <section aria-label="Lesson instructions" className="lg:col-span-5 rounded-lg bg-surface-container-lowest p-gutter-xl shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col justify-between gap-gutter-lg">
{"\n        "}
            <div className="flex flex-col gap-gutter-lg">
{"\n          "}
              {/* Step Number & Title */}
{"\n          "}
              <div className="flex flex-col gap-gutter-sm">
{"\n            "}
                <div className="flex items-center gap-gutter-sm">
{"\n              "}
                  <span id="instruction-step-pill" className="inline-flex items-center px-2.5 py-1 rounded-full bg-primary/10 text-primary font-label text-label-md tabular-nums" data-design-text-token="label-md">{"\n                Step 2\n              "}</span>
{"\n              "}
                  <span className="font-label text-label-md text-on-surface-variant" data-design-text-token="label-md">Aligning card footers</span>
{"\n            "}
                </div>
{"\n            "}
                <h2 id="instruction-title" className="font-headline text-headline-md text-on-surface text-balance" data-design-text-token="headline-md">{"\n              Stretch the middle content track\n            "}</h2>
{"\n          "}
              </div>
{"\n\n          "}
              {/* Editorial Concept Copy */}
{"\n          "}
              <div className="flex flex-col gap-gutter-md">
{"\n            "}
                <p className="font-body text-body-lg text-on-surface-variant text-pretty" data-design-text-token="body-lg">{"\n              When cards sit side by side in a CSS Grid, different amounts of feature text can push action buttons out of alignment.\n            "}</p>
{"\n            "}
                <p className="font-body text-body-md text-on-surface-variant text-pretty" data-design-text-token="body-md">
{"\n              Turn each "}
                  <span className="font-mono text-on-surface">.plan-card</span>
 into a 3-row grid where the header and footer size to their content, and the middle list absorbs any extra vertical space with 
                  <span className="font-mono text-primary">1fr</span>
{".\n            "}
                </p>
{"\n          "}
              </div>
{"\n\n          "}
              {/* Step Tasks */}
{"\n          "}
              <div className="flex flex-col gap-gutter-sm">
{"\n            "}
                <span className="font-label text-label-md text-on-surface-variant" data-design-text-token="label-md">Instructions</span>
{"\n            "}
                <div className="rounded-md bg-surface-container-low/75 p-gutter-md flex items-start gap-gutter-sm">
{"\n              "}
                  <span className="material-symbols-outlined text-title-md text-primary shrink-0 mt-0.5" style={{ "fontVariationSettings": "'FILL' 1" }} aria-hidden="true">check_circle</span>
{"\n              "}
                  <span className="font-body text-body-md text-on-surface" data-design-text-token="body-md">
{"\n                Set "}
                    <span className="font-mono text-on-surface">display: grid;</span>
 on 
                    <span className="font-mono text-on-surface">.plan-card</span>
{".\n              "}
                  </span>
{"\n            "}
                </div>
{"\n\n            "}
                <div id="step-2-task" className="rounded-md bg-surface-container-low/75 p-gutter-md flex items-start gap-gutter-sm">
{"\n              "}
                  <span id="step-2-icon" className="material-symbols-outlined text-title-md text-on-surface-variant shrink-0 mt-0.5" aria-hidden="true">radio_button_unchecked</span>
{"\n              "}
                  <span className="font-body text-body-md text-on-surface" data-design-text-token="body-md">
{"\n                Add "}
                    <span className="font-mono text-on-surface">grid-template-rows: auto 1fr auto;</span>
{" so all card buttons align along the bottom.\n              "}
                  </span>
{"\n            "}
                </div>
{"\n          "}
              </div>
{"\n\n          "}
              {/* Collapsible Hint */}
{"\n          "}
              <div className="flex flex-col gap-gutter-sm">
{"\n            "}
                <button id="toggle-hint-btn" type="button" aria-expanded="true" className="inline-flex items-center justify-between w-full rounded-md bg-surface-container-low px-gutter-md py-3 text-on-surface hover:bg-surface-container transition-colors duration-state-change ease-state-change">
{"\n              "}
                  <span className="inline-flex items-center gap-gutter-sm">
{"\n                "}
                    <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">lightbulb</span>
{"\n                "}
                    <span className="font-label text-label-lg" data-design-text-token="label-lg">Hint</span>
{"\n              "}
                  </span>
{"\n              "}
                  <span id="hint-chevron" className="material-symbols-outlined text-title-md text-on-surface-variant" aria-hidden="true">expand_less</span>
{"\n            "}
                </button>
{"\n\n            "}
                <div id="hint-body" className="rounded-md bg-surface-container-low/60 p-gutter-md flex flex-col gap-gutter-xs">
{"\n              "}
                  <p className="font-body text-body-md text-on-surface-variant text-pretty" data-design-text-token="body-md">
{"\n                Place "}
                    <span className="font-mono text-on-surface">grid-template-rows: auto 1fr auto;</span>
 inside the 
                    <span className="font-mono text-on-surface">.plan-card</span>
 rule on line 6. The first 
                    <span className="font-mono text-on-surface">auto</span>
 sizes the price header, 
                    <span className="font-mono text-on-surface">1fr</span>
 expands the feature list, and the final 
                    <span className="font-mono text-on-surface">auto</span>
{" pins the button.\n              "}
                  </p>
{"\n            "}
                </div>
{"\n          "}
              </div>
{"\n        "}
            </div>
{"\n\n        "}
            {/* Check Feedback Banner (updated on Check) */}
{"\n        "}
            <div id="check-feedback" className="rounded-md bg-surface-container-low/80 px-gutter-md py-3 flex items-center gap-gutter-sm" hidden>
{"\n          "}
              <span id="check-feedback-icon" className="material-symbols-outlined text-title-md text-primary shrink-0" style={{ "fontVariationSettings": "'FILL' 1" }} aria-hidden="true">check_circle</span>
{"\n          "}
              <span id="check-feedback-text" className="font-label text-label-md text-on-surface" data-design-text-token="label-md">Nice work — card footers are now aligned!</span>
{"\n        "}
            </div>
{"\n      "}
          </section>
{"\n\n      "}
          {/* Right Column (7 cols): Small Code Editor + Live Preview */}
{"\n      "}
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg min-w-0">
{"\n\n        "}
            {/* Small Code Editor */}
{"\n        "}
            <section aria-label="Lesson code editor" className="rounded-lg bg-surface-container-lowest shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col overflow-hidden">
{"\n          "}
              <div className="bg-surface-container-low/90 px-gutter-md py-2 flex items-center justify-between gap-gutter-md">
{"\n            "}
                <div className="flex items-center gap-gutter-xs">
{"\n              "}
                  <span className="px-3 py-1.5 rounded-md bg-surface-container-lowest text-on-surface font-mono text-mono-md flex items-center gap-1.5" data-design-text-token="mono-md">
{"\n                "}
                    <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">code</span>
{"\n                "}
                    <span>styles.css</span>
{"\n              "}
                  </span>
{"\n              "}
                  <span className="px-3 py-1.5 rounded-md text-on-surface-variant font-mono text-mono-md" data-design-text-token="mono-md">index.html</span>
{"\n            "}
                </div>
{"\n\n            "}
                <PraxisButton id="reset-code-btn" size="sm" variant="secondary">
                  <span className="material-symbols-outlined" aria-hidden="true">refresh</span>
                  Reset
                </PraxisButton>
{"\n          "}
              </div>
{"\n\n          "}
              <div className="p-gutter-md bg-surface-container-lowest flex flex-col gap-gutter-sm">
{"\n            "}
                <div className="grid grid-cols-[2.25rem_1fr] gap-gutter-sm font-mono text-mono-md leading-6">
{"\n              "}
                  <div className="flex flex-col text-right text-on-surface-variant select-none tabular-nums pr-1">
{"\n                "}
                    <span data-design-text-token="mono-md">1</span>
{"\n                "}
                    <span data-design-text-token="mono-md">2</span>
{"\n                "}
                    <span data-design-text-token="mono-md">3</span>
{"\n                "}
                    <span data-design-text-token="mono-md">4</span>
{"\n                "}
                    <span data-design-text-token="mono-md">5</span>
{"\n                "}
                    <span data-design-text-token="mono-md">6</span>
{"\n                "}
                    <span data-design-text-token="mono-md">7</span>
{"\n                "}
                    <span data-design-text-token="mono-md">8</span>
{"\n                "}
                    <span data-design-text-token="mono-md">9</span>
{"\n              "}
                  </div>
{"\n              "}
                  <textarea id="lesson-code-input" aria-label="CSS code editor" rows="9" spellCheck={false} className="w-full bg-surface-container-low/50 rounded-md border-0 p-gutter-sm font-mono text-mono-md leading-6 text-on-surface focus:ring-2 focus:ring-primary/30 resize-none" defaultValue={".pricing-row {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 1.25rem;\n}\n.plan-card {\n  display: grid;\n  grid-template-rows: auto 1fr auto;\n}"} />
{"\n            "}
                </div>
{"\n          "}
              </div>
{"\n        "}
            </section>
{"\n\n        "}
            {/* Live Preview */}
{"\n        "}
            <section aria-label="Live preview" className="flex-1 rounded-lg bg-surface-container-lowest shadow-[0_12px_36px_-8px_rgba(6,125,104,0.08)] flex flex-col overflow-hidden">
{"\n          "}
              <div className="bg-surface-container-low/90 px-gutter-md py-2.5 flex items-center justify-between gap-gutter-sm">
{"\n            "}
                <div className="flex items-center gap-gutter-sm">
{"\n              "}
                  <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">preview</span>
{"\n              "}
                  <span className="font-title text-title-md text-on-surface" data-design-text-token="title-md">Live preview</span>
{"\n            "}
                </div>
{"\n            "}
                <span className="font-label text-label-md text-on-surface-variant" data-design-text-token="label-md">Output updates when checked</span>
{"\n          "}
              </div>
{"\n\n          "}
              <div className="flex-1 bg-surface p-gutter-lg flex items-center justify-center">
{"\n            "}
                <div className="w-full max-w-xl grid grid-cols-2 gap-gutter-md items-stretch">
{"\n              "}
                  {/* Card 1 (shorter list) */}
{"\n              "}
                  <div className="rounded-md bg-surface-container-lowest p-gutter-md shadow-sm grid grid-rows-[auto_1fr_auto] gap-gutter-md">
{"\n                "}
                    <div className="flex flex-col gap-0.5">
{"\n                  "}
                      <span className="font-label text-label-md text-on-surface-variant" data-design-text-token="label-md">Starter</span>
{"\n                  "}
                      <span className="font-headline text-headline-md text-on-surface tabular-nums" data-design-text-token="headline-md">$0</span>
{"\n                "}
                    </div>
{"\n                "}
                    <ul className="flex flex-col gap-1.5 font-body text-body-md text-on-surface-variant">
{"\n                  "}
                      <li data-design-text-token="body-md">3 active sandboxes</li>
{"\n                  "}
                      <li data-design-text-token="body-md">Community feedback</li>
{"\n                "}
                    </ul>
{"\n                "}
                    <span className="w-full text-center py-2 rounded bg-surface-container-low text-on-surface font-label text-label-md" data-design-text-token="label-md">Choose Starter</span>
{"\n              "}
                  </div>
{"\n\n              "}
                  {/* Card 2 (longer list, aligned footer) */}
{"\n              "}
                  <div className="rounded-md bg-deep-teal text-on-primary p-gutter-md shadow-sm grid grid-rows-[auto_1fr_auto] gap-gutter-md">
{"\n                "}
                    <div className="flex flex-col gap-0.5">
{"\n                  "}
                      <span className="font-label text-label-md text-on-primary-container" data-design-text-token="label-md">Pro</span>
{"\n                  "}
                      <span className="font-headline text-headline-md text-on-primary tabular-nums" data-design-text-token="headline-md">$18</span>
{"\n                "}
                    </div>
{"\n                "}
                    <ul className="flex flex-col gap-1.5 font-body text-body-md text-on-primary-container">
{"\n                  "}
                      <li data-design-text-token="body-md">Unlimited sandboxes</li>
{"\n                  "}
                      <li data-design-text-token="body-md">Mentor code reviews</li>
{"\n                  "}
                      <li data-design-text-token="body-md">Custom domain exports</li>
{"\n                "}
                    </ul>
{"\n                "}
                    <span className="w-full text-center py-2 rounded bg-surface-container-lowest text-primary font-label text-label-md" data-design-text-token="label-md">Choose Pro</span>
{"\n              "}
                  </div>
{"\n            "}
                </div>
{"\n          "}
              </div>
{"\n        "}
            </section>
{"\n      "}
          </div>
{"\n    "}
        </main>
{"\n\n    "}
        {/* Bottom Progress Bar & Check Action */}
{"\n    "}
        <footer className="sticky bottom-0 z-20 bg-surface-container-lowest/80 backdrop-blur-xl px-gutter-lg py-3 shadow-[0_-8px_28px_-10px_rgba(6,125,104,0.08)]">
{"\n      "}
          <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-gutter-lg">
{"\n        "}
            {/* Lesson Progress Bar */}
{"\n        "}
            <div className="flex-1 flex items-center gap-gutter-md min-w-0">
{"\n          "}
              <span id="progress-label" className="font-label text-label-md text-on-surface-variant tabular-nums shrink-0" data-design-text-token="label-md">{"\n            Step 2 of 5\n          "}</span>
{"\n          "}
              <div className="flex-1 max-w-md h-2.5 rounded-full bg-surface-container-low overflow-hidden" role="progressbar" aria-valuenow="40" aria-valuemin="0" aria-valuemax="100" aria-label="Lesson progress">
{"\n            "}
                <div id="lesson-progress-fill" className="h-full w-2/5 rounded-full bg-gradient-to-r from-mint-teal to-deep-teal transition-[width] duration-state-change ease-state-change"></div>
{"\n          "}
              </div>
{"\n          "}
              <span id="progress-percent" className="hidden sm:inline font-label text-label-md text-primary tabular-nums shrink-0" data-design-text-token="label-md">40%</span>
{"\n        "}
            </div>
{"\n\n        "}
            {/* Navigation & Check Button */}
{"\n        "}
            <div className="flex items-center gap-gutter-md shrink-0">
{"\n          "}
              <PraxisButton id="prev-step-btn" variant="secondary">
                <span className="material-symbols-outlined" aria-hidden="true">chevron_left</span>
                Previous
              </PraxisButton>
              <PraxisButton id="check-btn">
                <span className="material-symbols-outlined" aria-hidden="true">check</span>
                Check
              </PraxisButton>
{"\n        "}
            </div>
{"\n      "}
          </div>
{"\n    "}
        </footer>
{"\n  "}
      </div>
{"\n\n  "}
{"\n\n\n"}
    </Screen>
  );
}
