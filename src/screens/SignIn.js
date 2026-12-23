import PraxisLogo from '../components/PraxisLogo';
import PraxisButton from '../components/PraxisButton';
import Screen from '../components/Screen';

const SCRIPT = "(function () {\n      var passwordInput = document.getElementById('password-input');\n      var toggleButton = document.getElementById('toggle-password');\n      var toggleIcon = document.getElementById('toggle-password-icon');\n      var form = document.getElementById('login-form');\n      var emailInput = document.getElementById('email-input');\n      var statusBox = document.getElementById('form-status');\n      var statusText = document.getElementById('form-status-text');\n\n      if (toggleButton && passwordInput && toggleIcon) {\n        toggleButton.addEventListener('click', function () {\n          var isPassword = passwordInput.type === 'password';\n          passwordInput.type = isPassword ? 'text' : 'password';\n          toggleIcon.textContent = isPassword ? 'visibility_off' : 'visibility';\n          toggleButton.setAttribute('aria-label', isPassword ? 'Hide password' : 'Show password');\n        });\n      }\n\n      if (form && emailInput && passwordInput && statusBox && statusText) {\n        form.addEventListener('submit', function (event) {\n          event.preventDefault();\n          var email = emailInput.value.trim();\n          if (!email || !passwordInput.value) {\n            statusText.textContent = 'Enter both your email and password to sign in.';\n            statusBox.hidden = false;\n            return;\n          }\n          statusText.textContent = 'Signing in as ' + email + '…';\n          statusBox.hidden = false;\n        });\n      }\n    })();";

export default function SignIn() {
  return (
    <Screen title="Sign in — Praxis" script={SCRIPT}>
{"\n\n  "}
      <main className="min-h-dvh lg:h-dvh lg:max-h-dvh w-full relative overflow-x-hidden lg:overflow-hidden bg-surface grid grid-cols-1 lg:grid-cols-12 p-gutter-lg lg:p-gutter-xl gap-gutter-xl items-stretch" data-stitch-vh="min-h-[1024px]===min-h-screen">
{"\n    "}
        {/* Subtle atmospheric gradient wash across the light page backdrop */}
{"\n    "}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-br from-mint-teal/15 via-surface to-deep-teal/10"></div>
{"\n\n    "}
        {/* Left Side: Green Gradient Brand Panel */}
{"\n    "}
        <section aria-label="About Praxis" className="relative lg:col-span-6 lg:h-full lg:min-h-0 rounded-lg overflow-hidden bg-gradient-to-br from-mint-teal via-primary-container to-deep-teal p-gutter-xl lg:p-section flex flex-col justify-between shadow-[0_24px_60px_-16px_rgba(6,125,104,0.22)]">
{"\n      "}
          {/* Soft organic radial highlight for editorial depth */}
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
          <div className="relative z-10 flex-1 min-h-0 flex items-center justify-center py-gutter-sm lg:py-gutter-md">
{"\n        "}
            <img src="/images/research-paper-bro.svg?v=theme" alt="Learner reviewing research notes and papers" className="w-auto max-w-[92%] max-h-[220px] sm:max-h-[260px] lg:max-h-full h-auto object-contain drop-shadow-[0_18px_40px_rgba(6,125,104,0.18)]" />
{"\n      "}
          </div>
{"\n\n      "}
          {/* Editorial Tagline on Learning by Doing */}
{"\n      "}
          <div className="relative z-10 max-w-lg flex flex-col gap-gutter-md lg:gap-gutter-lg">
{"\n        "}
            <h1 data-component-id="typography-display" data-component-type="typography" data-component-variant="display" data-design-text-token="display-lg" className="font-display text-display-lg-mobile lg:text-display-lg text-on-primary text-balance">Learn by building real things.</h1>
{"\n        "}
            <p data-component-id="typography-body" data-component-type="typography" data-component-variant="body" data-design-text-token="body-lg" className="font-body text-body-lg text-on-primary-container text-pretty">A calm studio for hands-on practice, thoughtful critique, and steady craft—built for learners and mentors working side by side.</p>
{"\n      "}
          </div>
{"\n    "}
        </section>
{"\n\n    "}
        {/* Right Side: Clean Liquid-Glass Sign-In Card */}
{"\n    "}
        <section aria-label="Sign in" className="relative z-10 lg:col-span-6 lg:h-full lg:min-h-0 flex items-center justify-center py-gutter-lg lg:py-0">
{"\n      "}
          <article data-component-id="card-action" data-component-type="card" data-component-variant="action" className="w-full max-w-[460px] rounded-lg bg-surface-container-lowest/80 backdrop-blur-xl p-gutter-xl lg:p-section shadow-[0_20px_50px_-12px_rgba(6,125,104,0.12)] flex flex-col gap-gutter-xl">
{"\n        "}
            <header className="flex flex-col gap-gutter-sm">
{"\n          "}
              <h2 className="font-headline text-headline-lg text-on-surface" data-design-text-token="headline-lg">Sign in</h2>
{"\n          "}
              <p className="font-body text-body-md text-on-surface-variant text-pretty" data-design-text-token="body-md">{"\n            Welcome back to Praxis. After you sign in, choose intern or mentor and we will open that workspace.\n          "}</p>
{"\n        "}
            </header>
{"\n\n        "}
            <form id="login-form" className="flex flex-col gap-gutter-lg" noValidate>
{"\n          "}
              {/* Email Field */}
{"\n          "}
              <label data-component-id="input-field-icon" data-component-type="input-field" data-component-variant="with-icon" className="flex flex-col gap-gutter-xs w-full">
{"\n            "}
                <span className="font-label text-label-md text-on-surface" data-design-text-token="label-md">Email</span>
{"\n            "}
                <div className="relative flex items-center">
{"\n              "}
                  <span className="material-symbols-outlined text-title-md text-on-surface-variant absolute left-3.5 pointer-events-none" aria-hidden="true">mail</span>
{"\n              "}
                  <input id="email-input" name="email" type="email" autoComplete="email" inputMode="email" required placeholder="clara.vance@praxis.edu" className="w-full pl-11 pr-gutter-md py-3 rounded bg-surface-container-lowest/90 border border-outline-variant/60 text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-colors duration-state-change ease-state-change" />
{"\n            "}
                </div>
{"\n          "}
              </label>
{"\n\n          "}
              {/* Password Field */}
{"\n          "}
              <div className="flex flex-col gap-gutter-xs w-full">
{"\n            "}
                <div className="flex items-center justify-between">
{"\n              "}
                  <label htmlFor="password-input" className="font-label text-label-md text-on-surface" data-design-text-token="label-md">Password</label>
{"\n              "}
                  <a href="#reset-password" className="font-label text-label-md text-primary hover:text-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm transition-colors duration-state-change ease-state-change" data-design-text-token="label-md">Forgot password?</a>
{"\n            "}
                </div>
{"\n            "}
                <div className="relative flex items-center">
{"\n              "}
                  <span className="material-symbols-outlined text-title-md text-on-surface-variant absolute left-3.5 pointer-events-none" aria-hidden="true">lock</span>
{"\n              "}
                  <input id="password-input" name="password" type="password" autoComplete="current-password" required placeholder="Enter your password" className="w-full pl-11 pr-12 py-3 rounded bg-surface-container-lowest/90 border border-outline-variant/60 text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-colors duration-state-change ease-state-change" />
{"\n              "}
                  <button id="toggle-password" data-component-id="button-icon" data-component-type="button" data-component-variant="icon" type="button" aria-label="Show password" className="absolute right-1.5 inline-flex items-center justify-center w-9 h-9 rounded-full text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change ease-state-change">
{"\n                "}
                    <span id="toggle-password-icon" className="material-symbols-outlined text-title-md" aria-hidden="true">visibility</span>
{"\n              "}
                  </button>
{"\n            "}
                </div>
{"\n          "}
              </div>
{"\n\n          "}
              {/* Inline Status / Feedback (hidden by default) */}
{"\n          "}
              <div id="form-status" hidden role="status" className="rounded bg-surface-container-low px-gutter-md py-3 flex items-center gap-gutter-sm">
{"\n            "}
                <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">check_circle</span>
{"\n            "}
                <span id="form-status-text" className="font-body text-body-md text-on-surface" data-design-text-token="body-md"></span>
{"\n          "}
              </div>
{"\n\n          "}
              {/* Primary Action */}
{"\n          "}
              <PraxisButton type="submit" fullWidth>
                Sign in
              </PraxisButton>
{"\n        "}
            </form>
{"\n\n        "}
            <div className="flex flex-col gap-gutter-md">
{"\n          "}
              <div className="flex items-center gap-gutter-md" aria-hidden="true">
{"\n            "}
                <span className="h-px flex-1 bg-outline-variant/60"></span>
{"\n            "}
                <span className="font-label text-label-md text-on-surface-variant" data-design-text-token="label-md">Or</span>
{"\n            "}
                <span className="h-px flex-1 bg-outline-variant/60"></span>
{"\n          "}
              </div>
{"\n          "}
              <PraxisButton id="google-signin" type="button" variant="secondary" fullWidth>
{"\n            "}
                <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
{"\n              "}
                  <path fill="#4285F4" d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z"></path>
{"\n              "}
                  <path fill="#34A853" d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.258c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332C2.438 15.983 5.482 18 9 18z"></path>
{"\n              "}
                  <path fill="#FBBC05" d="M3.964 10.707c-.18-.54-.282-1.117-.282-1.707s.102-1.167.282-1.707V4.961H.957C.347 6.175 0 7.55 0 9s.348 2.825.957 4.039l3.007-2.332z"></path>
{"\n              "}
                  <path fill="#EA4335" d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0 5.482 0 2.438 2.017.957 4.961L3.964 7.293C4.672 5.163 6.656 3.58 9 3.58z"></path>
{"\n            "}
                </svg>
{"\n            "}
                Continue with Google
              </PraxisButton>
{"\n        "}
            </div>
{"\n\n        "}
            <footer className="pt-gutter-sm">
{"\n          "}
              <p className="font-body text-label-md text-on-surface-variant text-center text-pretty" data-design-text-token="label-md">{"\n            Need access? Ask your cohort coordinator for a Praxis invitation.\n          "}</p>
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
