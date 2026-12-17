
import {
  Routes,
  Route,
  Navigate,
} from 'react-router-dom';

import useAdminAuth from '../hooks/useAdminAuth';
import AdminLayout from '../layouts/AdminLayout';

// Authentication
import AdminLogin from '../pages/auth/AdminLogin';

// Dashboard
import Dashboard from '../pages/dashboard/Dashboard';

// Courses
import Courses from '../pages/courses/Courses';
import CreateCourse from '../pages/courses/CreateCourse';
import EditCourse from '../pages/courses/EditCourse';

// Categories
import Categories from '../pages/categories/Categories';
import CreateCategory from '../pages/categories/CreateCategory';

// Modules
import Modules from '../pages/modules/Modules';
import CreateModule from '../pages/modules/CreateModule';
import EditModule from '../pages/modules/EditModule';

// Lessons
import Lessons from '../pages/lessons/Lessons';
import CreateLesson from '../pages/lessons/CreateLesson';
import EditLesson from '../pages/lessons/EditLesson';

// Protect admin pages
function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAdminAuth();

  if (loading) {
    return <div className="page-loading">Loading...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

function AdminRoutes() {
  const { isAuthenticated } = useAdminAuth();

  return (
    <Routes>
      {/* Admin Login */}
      <Route
        path="/login"
        element={
          isAuthenticated
            ? <Navigate to="/dashboard" replace />
            : <AdminLogin />
        }
      />

      {/* Default Route */}
      <Route
        path="/"
        element={<Navigate to="/dashboard" replace />}
      />

      {/* All Protected Admin Pages */}
      <Route
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        {/* Course Management */}
        <Route
          path="/courses"
          element={<Courses />}
        />
        <Route
          path="/courses/create"
          element={<CreateCourse />}
        />
        <Route
          path="/courses/:id/edit"
          element={<EditCourse />}
        />

        {/* Category Management */}
        <Route
          path="/categories"
          element={<Categories />}
        />
        <Route
          path="/categories/create"
          element={<CreateCategory />}
        />

        {/* Module Management */}
        <Route
          path="/modules"
          element={<Modules />}
        />
        <Route
          path="/modules/create"
          element={<CreateModule />}
        />
        <Route
          path="/modules/:id/edit"
          element={<EditModule />}
        />

        {/* Lesson Management */}
        <Route
          path="/lessons"
          element={<Lessons />}
        />
        <Route
          path="/lessons/create"
          element={<CreateLesson />}
        />
        <Route
          path="/lessons/:id/edit"
          element={<EditLesson />}
        />
      </Route>

      {/* Not Found */}
      <Route
        path="*"
        element={<Navigate to="/dashboard" replace />}
      />
    </Routes>
  );
}

export default AdminRoutes;
