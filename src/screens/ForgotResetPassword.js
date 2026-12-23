import { useEffect, useState } from 'react';
import { FilterPills } from '../components/ListFilters';
import PraxisButton from '../components/PraxisButton';
import PraxisLogo from '../components/PraxisLogo';
import Screen from '../components/Screen';

function ResetTabs() {
  const [step, setStep] = useState('1');
  useEffect(() => {
    const onStep = (event) => setStep(String(event.detail));
    window.addEventListener('praxis-reset-step', onStep);
    return () => window.removeEventListener('praxis-reset-step', onStep);
  }, []);
  return (
    <FilterPills
      label="Password reset steps"
      value={step}
      onChange={(next) => {
        setStep(next);
        window.__praxisResetStep?.(Number(next));
      }}
      options={[
        ['1', '1 Email'],
        ['2', '2 Link sent'],
        ['3', '3 Password'],
      ]}
    />
  );
}

const SCRIPT = "(function () {\n      var tabs = document.querySelectorAll('.step-tab');\n      var panels = {\n        1: document.getElementById('step-panel-1'),\n        2: document.getElementById('step-panel-2'),\n        3: document.getElementById('step-panel-3')\n      };\n\n      function goToStep(stepNumber) {\n        Object.keys(panels).forEach(function (key) {\n          panels[key].hidden = Number(key) !== stepNumber;\n        });\n        tabs.forEach(function (tab) {\n          var isActive = Number(tab.getAttribute('data-step-tab')) === stepNumber;\n          tab.setAttribute('aria-selected', isActive ? 'true' : 'false');\n          if (isActive) {\n            tab.classList.add('bg-surface-container-lowest', 'text-on-surface', 'shadow-sm');\n            tab.classList.remove('text-on-surface-variant');\n          } else {\n            tab.classList.remove('bg-surface-container-lowest', 'text-on-surface', 'shadow-sm');\n            tab.classList.add('text-on-surface-variant');\n          }\n        });\n        window.dispatchEvent(new CustomEvent('praxis-reset-step', { detail: stepNumber }));\n      }\n\n      window.__praxisResetStep = goToStep;\n\n      tabs.forEach(function (tab) {\n        tab.addEventListener('click', function () {\n          goToStep(Number(tab.getAttribute('data-step-tab')));\n        });\n      });\n\n      // Step 1: Request link\n      var requestForm = document.getElementById('request-reset-form');\n      var resetEmailInput = document.getElementById('reset-email-input');\n      var step1Error = document.getElementById('step1-error');\n      var confirmedEmailText = document.getElementById('confirmed-email-text');\n\n      if (requestForm) {\n        requestForm.addEventListener('submit', function (e) {\n          e.preventDefault();\n          var email = resetEmailInput.value.trim();\n          if (!email || email.indexOf('@') === -1) {\n            step1Error.hidden = false;\n            return;\n          }\n          step1Error.hidden = true;\n          confirmedEmailText.textContent = email;\n          goToStep(2);\n        });\n      }\n\n      // Step 2: Confirmation actions\n      var proceedBtn = document.getElementById('proceed-to-reset-btn');\n      var resendBtn = document.getElementById('resend-link-btn');\n      var resendToast = document.getElementById('resend-toast');\n      var changeEmailBtn = document.getElementById('change-email-btn');\n\n      if (proceedBtn) {\n        proceedBtn.addEventListener('click', function () {\n          goToStep(3);\n        });\n      }\n      if (resendBtn) {\n        resendBtn.addEventListener('click', function () {\n          resendToast.hidden = false;\n        });\n      }\n      if (changeEmailBtn) {\n        changeEmailBtn.addEventListener('click', function () {\n          resendToast.hidden = true;\n          goToStep(1);\n        });\n      }\n\n      // Step 3: Password visibility toggles & validation\n      document.querySelectorAll('.password-toggle').forEach(function (btn) {\n        btn.addEventListener('click', function () {\n          var targetId = btn.getAttribute('data-toggle-for');\n          var input = document.getElementById(targetId);\n          var icon = btn.querySelector('.material-symbols-outlined');\n          if (!input || !icon) return;\n          var isPassword = input.type === 'password';\n          input.type = isPassword ? 'text' : 'password';\n          icon.textContent = isPassword ? 'visibility_off' : 'visibility';\n        });\n      });\n\n      var newPwInput = document.getElementById('new-password-input');\n      var confirmPwInput = document.getElementById('confirm-password-input');\n      var ruleLength = document.getElementById('rule-length');\n      var ruleNumber = document.getElementById('rule-number');\n      var newPwForm = document.getElementById('new-password-form');\n      var step3Status = document.getElementById('step3-status');\n      var step3StatusIcon = document.getElementById('step3-status-icon');\n      var step3StatusText = document.getElementById('step3-status-text');\n\n      function updateRule(el, met) {\n        var icon = el.querySelector('.material-symbols-outlined');\n        if (met) {\n          el.classList.remove('text-on-surface-variant');\n          el.classList.add('text-primary');\n          icon.classList.remove('text-on-surface-variant');\n          icon.classList.add('text-primary');\n          icon.textContent = 'check_circle';\n        } else {\n          el.classList.add('text-on-surface-variant');\n          el.classList.remove('text-primary');\n          icon.classList.add('text-on-surface-variant');\n          icon.classList.remove('text-primary');\n          icon.textContent = 'radio_button_unchecked';\n        }\n      }\n\n      if (newPwInput) {\n        newPwInput.addEventListener('input', function () {\n          var val = newPwInput.value;\n          updateRule(ruleLength, val.length >= 8);\n          updateRule(ruleNumber, /[0-9!@#$%^&*(),.?\":{}|<>]/.test(val));\n        });\n      }\n\n      if (newPwForm) {\n        newPwForm.addEventListener('submit', function (e) {\n          e.preventDefault();\n          var pw = newPwInput.value;\n          var confirm = confirmPwInput.value;\n          if (pw.length < 8) {\n            step3Status.className = 'rounded bg-error-container px-gutter-md py-3 flex items-center gap-gutter-sm';\n            step3StatusIcon.className = 'material-symbols-outlined text-title-md text-on-error-container';\n            step3StatusIcon.textContent = 'error';\n            step3StatusText.className = 'font-body text-body-md text-on-error-container';\n            step3StatusText.textContent = 'Password must be at least 8 characters.';\n            step3Status.hidden = false;\n            return;\n          }\n          if (pw !== confirm) {\n            step3Status.className = 'rounded bg-error-container px-gutter-md py-3 flex items-center gap-gutter-sm';\n            step3StatusIcon.className = 'material-symbols-outlined text-title-md text-on-error-container';\n            step3StatusIcon.textContent = 'error';\n            step3StatusText.className = 'font-body text-body-md text-on-error-container';\n            step3StatusText.textContent = 'Passwords do not match. Please re-enter.';\n            step3Status.hidden = false;\n            return;\n          }\n          step3Status.className = 'rounded bg-secondary-container/70 px-gutter-md py-3 flex items-center gap-gutter-sm';\n          step3StatusIcon.className = 'material-symbols-outlined text-title-md text-on-secondary-container';\n          step3StatusIcon.textContent = 'check_circle';\n          step3StatusText.className = 'font-body text-body-md text-on-secondary-container';\n          step3StatusText.textContent = 'Password updated. You can now sign in with your new credentials.';\n          step3Status.hidden = false;\n        });\n      }\n    })();";

export default function ForgotResetPassword() {
  return (
    <Screen title="Forgot & Reset Password — Praxis" script={SCRIPT}>
{"\n\n  "}
      <main className="min-h-screen w-full relative overflow-hidden bg-surface grid grid-cols-1 lg:grid-cols-12 p-gutter-lg lg:p-gutter-xl gap-gutter-xl items-stretch" data-stitch-vh="min-h-[1024px]===min-h-screen">
{"\n    "}
        {/* Subtle atmospheric gradient wash across the light page backdrop */}
{"\n    "}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-br from-mint-teal/15 via-surface to-deep-teal/10"></div>
{"\n\n    "}
        {/* Left Side: Green Gradient Brand Panel */}
{"\n    "}
        <section aria-label="About Praxis account recovery" className="relative lg:col-span-6 rounded-lg overflow-hidden bg-gradient-to-br from-mint-teal via-primary-container to-deep-teal p-gutter-xl lg:p-section flex flex-col justify-between min-h-[340px] lg:min-h-[820px] shadow-[0_24px_60px_-16px_rgba(6,125,104,0.22)]">
{"\n      "}
          <div aria-hidden="true" className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-surface-container-lowest/20 blur-3xl"></div>
{"\n      "}
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 -right-20 w-[460px] h-[460px] rounded-full bg-deep-teal/50 blur-3xl"></div>
{"\n\n      "}
          {/* Brand Wordmark */}
{"\n      "}
          <header className="relative z-10 flex items-center justify-between">
{"\n        "}
            <div className="inline-flex items-center gap-gutter-sm px-gutter-md py-2 rounded-full bg-surface-container-lowest/90 backdrop-blur-md shadow-sm">
{"\n          "}
              <PraxisLogo size={22} decorative />
{"\n          "}
              <span className="font-headline text-title-md text-on-surface tracking-tight" data-design-text-token="title-md">Praxis</span>
{"\n        "}
            </div>
{"\n      "}
          </header>
{"\n\n      "}
          {/* Editorial Copy */}
{"\n      "}
          <div className="relative z-10 max-w-lg flex flex-col gap-gutter-lg mt-auto pt-section">
{"\n        "}
            <h1 data-component-id="typography-display" data-component-type="typography" data-component-variant="display" data-design-text-token="display-lg" className="font-display text-display-lg-mobile lg:text-display-lg text-on-primary text-balance">Back to your studio in a moment.</h1>
{"\n        "}
            <p data-component-id="typography-body" data-component-type="typography" data-component-variant="body" data-design-text-token="body-lg" className="font-body text-body-lg text-on-primary-container text-pretty">Recover access to your cohort tasks, submissions, and mentor updates with a quick verified reset.</p>
{"\n      "}
          </div>
{"\n    "}
        </section>
{"\n\n    "}
        {/* Right Side: Liquid-Glass Password Recovery Card */}
{"\n    "}
        <section aria-label="Password recovery" className="relative z-10 lg:col-span-6 flex items-center justify-center py-gutter-lg lg:py-0">
{"\n      "}
          <article data-component-id="card-action" data-component-type="card" data-component-variant="action" className="w-full max-w-[480px] rounded-lg bg-surface-container-lowest/80 backdrop-blur-xl p-gutter-xl lg:p-section shadow-[0_20px_50px_-12px_rgba(6,125,104,0.12)] flex flex-col gap-gutter-xl">
{"\n        "}
            {/* Top Navigation + Stage Switcher */}
{"\n        "}
            <div className="flex flex-col gap-gutter-md">
{"\n          "}
              <a href="#sign-in" className="inline-flex items-center gap-gutter-xs font-label text-label-md text-on-surface-variant hover:text-primary w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm transition-colors duration-state-change ease-state-change">
{"\n            "}
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_back</span>
{"\n            "}
                <span data-design-text-token="label-md">Back to sign in</span>
{"\n          "}
              </a>
{"\n\n          "}
              {/* 3-Step Flow Switcher */}
{"\n          "}
              <ResetTabs />
{"\n        "}
            </div>
{"\n\n        "}
            {/* STEP 1: Email Address Entry */}
{"\n        "}
            <div id="step-panel-1" className="flex flex-col gap-gutter-xl">
{"\n          "}
              <header className="flex flex-col gap-gutter-sm">
{"\n            "}
                <h2 className="font-headline text-headline-lg text-on-surface" data-design-text-token="headline-lg">Forgot password</h2>
{"\n            "}
                <p className="font-body text-body-md text-on-surface-variant text-pretty" data-design-text-token="body-md">{"\n              Enter the email linked to your Praxis account and we will send a one-time reset link.\n            "}</p>
{"\n          "}
              </header>
{"\n\n          "}
              <form id="request-reset-form" className="flex flex-col gap-gutter-lg" noValidate>
{"\n            "}
                <label data-component-id="input-field-icon" data-component-type="input-field" data-component-variant="with-icon" className="flex flex-col gap-gutter-xs w-full">
{"\n              "}
                  <span className="font-label text-label-md text-on-surface" data-design-text-token="label-md">Email address</span>
{"\n              "}
                  <div className="relative flex items-center">
{"\n                "}
                    <span className="material-symbols-outlined text-title-md text-on-surface-variant absolute left-3.5 pointer-events-none" aria-hidden="true">mail</span>
{"\n                "}
                    <input id="reset-email-input" name="email" type="email" autoComplete="email" inputMode="email" required defaultValue={"maya.lin@praxis.edu"} placeholder="maya.lin@praxis.edu" className="w-full pl-11 pr-gutter-md py-3 rounded bg-surface-container-lowest/90 border border-outline-variant/60 text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-colors duration-state-change ease-state-change" />
{"\n              "}
                  </div>
{"\n            "}
                </label>
{"\n\n            "}
                <div id="step1-error" hidden role="alert" className="rounded bg-error-container px-gutter-md py-3 flex items-center gap-gutter-sm">
{"\n              "}
                  <span className="material-symbols-outlined text-title-md text-on-error-container" aria-hidden="true">error</span>
{"\n              "}
                  <span className="font-body text-body-md text-on-error-container" data-design-text-token="body-md">Please enter a valid Praxis email address.</span>
{"\n            "}
                </div>
{"\n\n            "}
                <PraxisButton type="submit" fullWidth>
                  Send reset link
                </PraxisButton>
{"\n          "}
              </form>
{"\n        "}
            </div>
{"\n\n        "}
            {/* STEP 2: Password Reset Link Confirmation */}
{"\n        "}
            <div id="step-panel-2" hidden className="flex flex-col gap-gutter-xl">
{"\n          "}
              <header className="flex flex-col gap-gutter-md">
{"\n            "}
                <div className="w-12 h-12 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center">
{"\n              "}
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">mark_email_read</span>
{"\n            "}
                </div>
{"\n            "}
                <div className="flex flex-col gap-gutter-sm">
{"\n              "}
                  <h2 className="font-headline text-headline-lg text-on-surface" data-design-text-token="headline-lg">Check your inbox</h2>
{"\n              "}
                  <p className="font-body text-body-md text-on-surface-variant text-pretty" data-design-text-token="body-md">
{"\n                We sent a password reset link to "}
                    <strong id="confirmed-email-text" className="font-label text-on-surface">maya.lin@praxis.edu</strong>
{". The link remains active for 30 minutes.\n              "}
                  </p>
{"\n            "}
                </div>
{"\n          "}
              </header>
{"\n\n          "}
              <div className="rounded-md bg-surface-container-low p-gutter-md flex items-start gap-gutter-md">
{"\n            "}
                <span className="material-symbols-outlined text-title-md text-primary mt-0.5 shrink-0" aria-hidden="true">info</span>
{"\n            "}
                <p className="font-body text-body-md text-on-surface-variant text-pretty" data-design-text-token="body-md">{"\n              Do not see the message? Check your spam folder or request a fresh link below.\n            "}</p>
{"\n          "}
              </div>
{"\n\n          "}
              <div id="resend-toast" hidden role="status" className="rounded bg-secondary-container/60 px-gutter-md py-3 flex items-center gap-gutter-sm">
{"\n            "}
                <span className="material-symbols-outlined text-title-md text-on-secondary-container" aria-hidden="true">check_circle</span>
{"\n            "}
                <span className="font-body text-body-md text-on-secondary-container" data-design-text-token="body-md">A new reset link has been sent.</span>
{"\n          "}
              </div>
{"\n\n          "}
              <div className="flex flex-col gap-gutter-md">
{"\n            "}
                <PraxisButton id="proceed-to-reset-btn" fullWidth>
                  Open reset form
                </PraxisButton>
{"\n\n            "}
                <div className="flex items-center justify-between gap-gutter-md pt-gutter-xs">
{"\n              "}
                  <PraxisButton id="resend-link-btn" size="sm" variant="secondary">Resend reset link</PraxisButton>
                  <PraxisButton id="change-email-btn" size="sm" variant="secondary">Use a different email</PraxisButton>
{"\n            "}
                </div>
{"\n          "}
              </div>
{"\n        "}
            </div>
{"\n\n        "}
            {/* STEP 3: New Password Creation */}
{"\n        "}
            <div id="step-panel-3" hidden className="flex flex-col gap-gutter-xl">
{"\n          "}
              <header className="flex flex-col gap-gutter-sm">
{"\n            "}
                <h2 className="font-headline text-headline-lg text-on-surface" data-design-text-token="headline-lg">Create new password</h2>
{"\n            "}
                <p className="font-body text-body-md text-on-surface-variant text-pretty" data-design-text-token="body-md">{"\n              Choose a strong password you have not used on Praxis before.\n            "}</p>
{"\n          "}
              </header>
{"\n\n          "}
              <form id="new-password-form" className="flex flex-col gap-gutter-lg" noValidate>
{"\n            "}
                {/* New Password */}
{"\n            "}
                <div className="flex flex-col gap-gutter-xs w-full">
{"\n              "}
                  <label htmlFor="new-password-input" className="font-label text-label-md text-on-surface" data-design-text-token="label-md">New password</label>
{"\n              "}
                  <div className="relative flex items-center">
{"\n                "}
                    <span className="material-symbols-outlined text-title-md text-on-surface-variant absolute left-3.5 pointer-events-none" aria-hidden="true">lock</span>
{"\n                "}
                    <input id="new-password-input" name="newPassword" type="password" autoComplete="new-password" required placeholder="Minimum 8 characters" className="w-full pl-11 pr-12 py-3 rounded bg-surface-container-lowest/90 border border-outline-variant/60 text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-colors duration-state-change ease-state-change" />
{"\n                "}
                    <button type="button" data-toggle-for="new-password-input" aria-label="Show new password" className="password-toggle absolute right-1.5 inline-flex items-center justify-center w-9 h-9 rounded-full text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change ease-state-change">
{"\n                  "}
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">visibility</span>
{"\n                "}
                    </button>
{"\n              "}
                  </div>
{"\n            "}
                </div>
{"\n\n            "}
                {/* Confirm New Password */}
{"\n            "}
                <div className="flex flex-col gap-gutter-xs w-full">
{"\n              "}
                  <label htmlFor="confirm-password-input" className="font-label text-label-md text-on-surface" data-design-text-token="label-md">Confirm new password</label>
{"\n              "}
                  <div className="relative flex items-center">
{"\n                "}
                    <span className="material-symbols-outlined text-title-md text-on-surface-variant absolute left-3.5 pointer-events-none" aria-hidden="true">lock_reset</span>
{"\n                "}
                    <input id="confirm-password-input" name="confirmPassword" type="password" autoComplete="new-password" required placeholder="Re-enter new password" className="w-full pl-11 pr-12 py-3 rounded bg-surface-container-lowest/90 border border-outline-variant/60 text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-colors duration-state-change ease-state-change" />
{"\n                "}
                    <button type="button" data-toggle-for="confirm-password-input" aria-label="Show confirm password" className="password-toggle absolute right-1.5 inline-flex items-center justify-center w-9 h-9 rounded-full text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change ease-state-change">
{"\n                  "}
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">visibility</span>
{"\n                "}
                    </button>
{"\n              "}
                  </div>
{"\n            "}
                </div>
{"\n\n            "}
                {/* Password Guidelines */}
{"\n            "}
                <ul className="rounded-md bg-surface-container-low p-gutter-md flex flex-col gap-gutter-xs">
{"\n              "}
                  <li id="rule-length" className="flex items-center gap-gutter-sm font-body text-label-md text-on-surface-variant">
{"\n                "}
                    <span className="material-symbols-outlined text-title-md text-on-surface-variant" aria-hidden="true">radio_button_unchecked</span>
{"\n                "}
                    <span data-design-text-token="label-md">At least 8 characters</span>
{"\n              "}
                  </li>
{"\n              "}
                  <li id="rule-number" className="flex items-center gap-gutter-sm font-body text-label-md text-on-surface-variant">
{"\n                "}
                    <span className="material-symbols-outlined text-title-md text-on-surface-variant" aria-hidden="true">radio_button_unchecked</span>
{"\n                "}
                    <span data-design-text-token="label-md">Includes a number or symbol</span>
{"\n              "}
                  </li>
{"\n            "}
                </ul>
{"\n\n            "}
                <div id="step3-status" hidden role="status" className="rounded bg-surface-container-low px-gutter-md py-3 flex items-center gap-gutter-sm">
{"\n              "}
                  <span id="step3-status-icon" className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">check_circle</span>
{"\n              "}
                  <span id="step3-status-text" className="font-body text-body-md text-on-surface" data-design-text-token="body-md"></span>
{"\n            "}
                </div>
{"\n\n            "}
                <PraxisButton type="submit" fullWidth>
                  Update password
                </PraxisButton>
{"\n          "}
              </form>
{"\n        "}
            </div>
{"\n\n        "}
            <footer className="pt-gutter-xs">
{"\n          "}
              <p className="font-body text-label-md text-on-surface-variant text-center text-pretty" data-design-text-token="label-md">{"\n            Need help? Contact your cohort coordinator or IT support.\n          "}</p>
{"\n        "}
            </footer>
{"\n      "}
          </article>
{"\n    "}
        </section>
{"\n  "}
      </main>
{"\n\n  "}
{"\n\n\n"}
    </Screen>
  );
}
