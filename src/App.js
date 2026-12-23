import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './components/AuthProvider';
import CoHostInviteDialog from './components/CoHostInviteDialog';
import RequireAuth from './components/RequireAuth';
import { homePathForSession } from './lib/auth';
import AdminAssignmentOverview from './screens/AdminAssignmentOverview';
import AllAssignments from './screens/AllAssignments';
import AssignmentDetail from './screens/AssignmentDetail';
import CreateAssignment from './screens/CreateAssignment';
import FeedbackResult from './screens/FeedbackResult';
import ForgotResetPassword from './screens/ForgotResetPassword';
import GroupsBatches from './screens/GroupsBatches';
import InternDashboard from './screens/InternDashboard';
import InternDetails from './screens/InternDetails';
import InternOnboardingGuide from './screens/InternOnboardingGuide';
import InternProfileSettings from './screens/InternProfileSettings';
import Lesson from './screens/Lesson';
import MentorAdminProfileSettings from './screens/MentorAdminProfileSettings';
import MentorDashboard from './screens/MentorDashboard';
import MyProgress from './screens/MyProgress';
import MyTasks from './screens/MyTasks';
import OthersWork from './screens/OthersWork';
import ReportsAnalytics from './screens/ReportsAnalytics';
import ResourceLibrary from './screens/ResourceLibrary';
import ReviewSubmission from './screens/ReviewSubmission';
import SignIn from './screens/SignIn';
import SubmissionConfirmation from './screens/SubmissionConfirmation';
import SubmissionHistoryCertificates from './screens/SubmissionHistoryCertificates';
import Timeline from './screens/Timeline';
import Welcome from './screens/Welcome';

function HomeRedirect() {
  const { ready, session } = useAuth();
  if (!ready) return null;
  if (!session) return <Navigate to="/sign-in" replace />;
  return <Navigate to={homePathForSession(session)} replace />;
}

function PublicOnly({ children }) {
  const { ready, session } = useAuth();
  if (!ready) return null;
  if (session) return <Navigate to={homePathForSession(session)} replace />;
  return children;
}

export default function App() {
  return (
    <>
      <CoHostInviteDialog />
      <Routes>
      <Route path="/" element={<HomeRedirect />} />
      <Route
        path="/sign-in"
        element={
          <PublicOnly>
            <SignIn />
          </PublicOnly>
        }
      />
      <Route
        path="/forgot-password"
        element={
          <PublicOnly>
            <ForgotResetPassword />
          </PublicOnly>
        }
      />
      <Route
        path="/welcome"
        element={
          <RequireAuth allowOnboarding>
            <Welcome />
          </RequireAuth>
        }
      />

      <Route
        path="/dashboard"
        element={
          <RequireAuth role="intern">
            <InternDashboard />
          </RequireAuth>
        }
      />
      <Route
        path="/tasks"
        element={
          <RequireAuth role="intern">
            <MyTasks />
          </RequireAuth>
        }
      />
      <Route
        path="/tasks/assignment"
        element={
          <RequireAuth role="intern">
            <Navigate to="/tasks" replace />
          </RequireAuth>
        }
      />
      <Route
        path="/others"
        element={
          <RequireAuth role="intern">
            <OthersWork />
          </RequireAuth>
        }
      />
      <Route
        path="/tasks/:taskId"
        element={
          <RequireAuth role="intern">
            <AssignmentDetail />
          </RequireAuth>
        }
      />
      <Route
        path="/workspace"
        element={
          <RequireAuth role="intern">
            <Navigate to="/tasks" replace />
          </RequireAuth>
        }
      />
      <Route
        path="/timeline"
        element={
          <RequireAuth role="intern">
            <Timeline />
          </RequireAuth>
        }
      />
      <Route
        path="/lesson"
        element={
          <RequireAuth role="intern">
            <Lesson />
          </RequireAuth>
        }
      />
      <Route
        path="/onboarding"
        element={
          <RequireAuth role="intern">
            <InternOnboardingGuide />
          </RequireAuth>
        }
      />
      <Route
        path="/profile"
        element={
          <RequireAuth role="intern">
            <InternProfileSettings />
          </RequireAuth>
        }
      />
      <Route
        path="/submissions"
        element={
          <RequireAuth role="intern">
            <SubmissionHistoryCertificates />
          </RequireAuth>
        }
      />
      <Route
        path="/submissions/confirmation"
        element={
          <RequireAuth role="intern">
            <SubmissionConfirmation />
          </RequireAuth>
        }
      />
      <Route
        path="/learn"
        element={
          <RequireAuth role="intern">
            <ResourceLibrary />
          </RequireAuth>
        }
      />
      <Route
        path="/notifications"
        element={
          <RequireAuth>
            <HomeRedirect />
          </RequireAuth>
        }
      />
      <Route
        path="/feedback"
        element={
          <RequireAuth role="intern">
            <FeedbackResult />
          </RequireAuth>
        }
      />
      <Route
        path="/progress"
        element={
          <RequireAuth role="intern">
            <MyProgress />
          </RequireAuth>
        }
      />

      <Route
        path="/mentor"
        element={
          <RequireAuth role="mentor">
            <MentorDashboard />
          </RequireAuth>
        }
      />
      <Route
        path="/mentor/assignments"
        element={
          <RequireAuth role="mentor">
            <AllAssignments />
          </RequireAuth>
        }
      />
      <Route
        path="/mentor/assignments/new"
        element={
          <RequireAuth role="mentor">
            <CreateAssignment />
          </RequireAuth>
        }
      />
      <Route
        path="/mentor/assignments/overview"
        element={
          <RequireAuth role="mentor">
            <Navigate to="/mentor/assignments" replace />
          </RequireAuth>
        }
      />
      <Route
        path="/mentor/assignments/:taskId"
        element={
          <RequireAuth role="mentor">
            <AdminAssignmentOverview />
          </RequireAuth>
        }
      />
      <Route
        path="/mentor/submissions"
        element={
          <RequireAuth role="mentor">
            <ReviewSubmission />
          </RequireAuth>
        }
      />
      <Route
        path="/mentor/submissions/:submissionId"
        element={
          <RequireAuth role="mentor">
            <ReviewSubmission />
          </RequireAuth>
        }
      />
      <Route
        path="/mentor/reviews"
        element={
          <RequireAuth role="mentor">
            <Navigate to="/mentor/submissions" replace />
          </RequireAuth>
        }
      />
      <Route
        path="/mentor/reviews/:submissionId"
        element={
          <RequireAuth role="mentor">
            <ReviewSubmission />
          </RequireAuth>
        }
      />
      <Route
        path="/mentor/interns"
        element={
          <RequireAuth role="mentor">
            <InternDetails />
          </RequireAuth>
        }
      />
      <Route
        path="/mentor/interns/:internId"
        element={
          <RequireAuth role="mentor">
            <InternDetails />
          </RequireAuth>
        }
      />
      <Route
        path="/mentor/groups"
        element={
          <RequireAuth role="mentor">
            <GroupsBatches />
          </RequireAuth>
        }
      />
      <Route
        path="/mentor/reports"
        element={
          <RequireAuth role="mentor">
            <ReportsAnalytics />
          </RequireAuth>
        }
      />
      <Route
        path="/mentor/profile"
        element={
          <RequireAuth role="mentor">
            <MentorAdminProfileSettings />
          </RequireAuth>
        }
      />

        <Route path="*" element={<HomeRedirect />} />
      </Routes>
    </>
  );
}
