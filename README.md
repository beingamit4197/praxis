# Praxis

Calm studio for hands-on practice, thoughtful critique, and steady craft.

## Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Live site: [https://praxis-learn.web.app](https://praxis-learn.web.app)

## Firebase

This app uses Firebase project `praxis-learning-4197` for Authentication and Cloud Firestore.

Copy `.env.example` to `.env.local` if you need to point at another Firebase web app. The default web config is also loaded from `src/lib/firebaseConfig.js`.

## Demo sign-in

- Intern demo: `maya.lin@praxis.edu`
- Mentor demo: `elena.rostova@praxis.edu`

Demo password for both accounts: `PraxisDemo1!`

You can also continue with Google. After sign-in, Praxis asks whether you are an intern or a mentor, saves that role to Firestore, and then opens the matching workspace with your name, email, and avatar. Choosing mentor requires the passcode `123456`.

## Screens

Auth: sign in, forgot/reset password.

Intern: dashboard, my tasks, PDF task detail and submission, submission confirmation, timeline, notifications, profile, onboarding, progress.

Mentor / admin: dashboard, assignments, create PDF task, task overview, intern submissions, intern details, groups, reports, profile.

Mentors create a task with a PDF, assign interns, and publish. Assigned interns are notified, see the task in pending, and the timeline starts. Interns can submit a PDF, GitHub link, live link, photos, or screenshots. Mentors are notified when a submission arrives.
