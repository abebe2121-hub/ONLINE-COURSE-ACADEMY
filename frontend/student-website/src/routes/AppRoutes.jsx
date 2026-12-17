
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  Navigate,
} from 'react-router-dom';

import Home from '../pages/public/Home';
import Courses from '../pages/public/Courses';
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import Dashboard from '../pages/student/Dashboard';
import MyCourses from '../pages/student/MyCourses';
import LearningRoom from '../pages/student/LearningRoom';
import CourseDetails from '../pages/public/CourseDetails';

import useAuth from '../hooks/useAuth';

function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="font-semibold text-blue-700">
          Checking your account...
        </p>
      </div>
    );
  }

  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-6 text-center dark:bg-gray-950">
      <h1 className="text-6xl font-bold text-blue-700">404</h1>

      <h2 className="mt-4 text-2xl font-bold dark:text-white">
        Page Not Found
      </h2>

      <p className="mt-3 text-gray-500">
        The page you are looking for does not exist.
      </p>

      <Link
        to="/"
        className="mt-6 rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white transition hover:bg-blue-800"
      >
        Back to Home
      </Link>
    </div>
  );
}

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

<Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }
/>
<Route
  path="/my-courses"
  element={
    <ProtectedRoute>
      <MyCourses />
    </ProtectedRoute>
  }
/>
<Route
  path="/learning-room/:courseId"
  element={
    <ProtectedRoute>
      <LearningRoom />
    </ProtectedRoute>
  }
/>
<Route path="/courses/:id" element={<CourseDetails />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
