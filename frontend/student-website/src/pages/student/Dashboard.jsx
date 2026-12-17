
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaBookOpen,
  FaCheckCircle,
  FaGraduationCap,
  FaArrowRight,
  FaPlayCircle,
  FaSpinner,
  FaExclamationCircle,
  FaLayerGroup,
} from 'react-icons/fa';

import useAuth from '../../hooks/useAuth';
import studentService from '../../services/studentService';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';

function Dashboard() {
  const { user } = useAuth();

  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await studentService.getDashboard();
        setDashboard(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          'Unable to load your dashboard. Please try again.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  const enrollments = dashboard?.enrollments || [];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

        {/* Welcome */}
        <section className="mb-10 overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-800 p-8 text-white shadow-xl sm:p-12">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
              <p className="mb-3 font-semibold text-blue-200">
                STUDENT LEARNING CENTER
              </p>

              <h1 className="text-3xl font-extrabold sm:text-4xl">
                Welcome back, {user?.fullName?.split(' ')[0] || 'Student'}!
              </h1>

              <p className="mt-4 max-w-xl leading-7 text-blue-100">
                Continue your learning journey, explore new skills,
                and make progress toward your goals.
              </p>

              <Link
                to="/courses"
                className="mt-7 inline-flex items-center gap-3 rounded-xl bg-white px-6 py-3 font-bold text-blue-700 transition hover:-translate-y-1 hover:bg-blue-50"
              >
                Explore Courses
                <FaArrowRight />
              </Link>
            </div>

            <div className="hidden h-36 w-36 items-center justify-center rounded-full border border-white/30 bg-white/10 md:flex">
              <FaGraduationCap className="text-7xl text-white" />
            </div>
          </div>
        </section>

        {/* Loading */}
        {loading && (
          <div className="flex min-h-60 items-center justify-center">
            <FaSpinner className="animate-spin text-4xl text-blue-700" />
            <span className="ml-3 font-semibold text-gray-600 dark:text-gray-300">
              Loading your dashboard...
            </span>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-300">
            <FaExclamationCircle className="mb-3 text-2xl" />
            <p>{error}</p>

            <button
              onClick={() => window.location.reload()}
              className="mt-4 rounded-lg bg-red-600 px-5 py-2 font-semibold text-white hover:bg-red-700"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Dashboard Content */}
        {!loading && !error && dashboard && (
          <>
            {/* Statistics */}
            <section className="mb-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

              <StatCard
                title="Enrolled Courses"
                value={dashboard.totalEnrolledCourses ?? 0}
                icon={<FaBookOpen />}
                description="Courses you have joined"
                color="blue"
              />

              <StatCard
                title="Completed Lessons"
                value={dashboard.completedLessons ?? 0}
                icon={<FaCheckCircle />}
                description="Lessons you have completed"
                color="green"
              />

              <StatCard
                title="My Learning"
                value={enrollments.length}
                icon={<FaLayerGroup />}
                description="Your current course list"
                color="purple"
              />

            </section>

            {/* Enrolled Courses */}
            <section>
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white">
                    My Enrolled Courses
                  </h2>

                  <p className="mt-2 text-gray-500 dark:text-gray-400">
                    Continue learning from where you stopped.
                  </p>
                </div>

                <Link
                  to="/courses"
                  className="inline-flex items-center gap-2 font-semibold text-blue-700 hover:text-blue-900 dark:text-blue-400"
                >
                  Browse All
                  <FaArrowRight />
                </Link>
              </div>

              {enrollments.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center dark:border-gray-700 dark:bg-gray-900">
                  <FaBookOpen className="mx-auto text-5xl text-gray-300" />

                  <h3 className="mt-5 text-xl font-bold text-gray-800 dark:text-white">
                    No Courses Yet
                  </h3>

                  <p className="mx-auto mt-3 max-w-md text-gray-500 dark:text-gray-400">
                    You haven't enrolled in any courses yet.
                    Explore our courses and start learning today.
                  </p>

                  <Link
                    to="/courses"
                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-700 px-6 py-3 font-bold text-white transition hover:bg-blue-800"
                  >
                    Explore Courses
                    <FaArrowRight />
                  </Link>
                </div>
              ) : (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {enrollments.map((enrollment) => (
                    <article
                      key={enrollment.id}
                      className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-gray-800 dark:bg-gray-900"
                    >
                      {enrollment.course?.thumbnail ? (
                        <img
                          src={enrollment.course.thumbnail}
                          alt={enrollment.course.title}
                          className="h-48 w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-48 items-center justify-center bg-gradient-to-br from-blue-600 to-indigo-800">
                          <FaGraduationCap className="text-6xl text-white/80" />
                        </div>
                      )}

                      <div className="p-6">
                        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold capitalize text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                          {enrollment.course?.level || 'Course'}
                        </span>

                        <h3 className="mt-4 text-xl font-bold text-gray-900 dark:text-white">
                          {enrollment.course?.title || 'Untitled Course'}
                        </h3>

                        <p className="mt-3 line-clamp-2 text-sm leading-6 text-gray-500 dark:text-gray-400">
                          {enrollment.course?.shortDescription ||
                            'Continue your learning journey with this course.'}
                        </p>

                        <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4 dark:border-gray-800">
                          <span className="text-sm font-semibold text-gray-600 dark:text-gray-300">
                            {Number(enrollment.progress || 0)}% completed
                          </span>

                          <Link
                            to="/my-courses"
                            className="inline-flex items-center gap-2 font-bold text-blue-700 transition hover:text-indigo-700 dark:text-blue-400"
                          >
                            Continue
                            <FaPlayCircle />
                          </Link>
                        </div>

                        <div className="mt-3 h-2 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-blue-600 to-indigo-600"
                            style={{
                              width: `${Math.min(
                                100,
                                Math.max(0, Number(enrollment.progress || 0))
                              )}%`,
                            }}
                          />
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}

function StatCard({ title, value, icon, description, color }) {
  const colors = {
    blue: 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300',
    green: 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300',
    purple: 'bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300',
  };

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-gray-800 dark:bg-gray-900">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-gray-500 dark:text-gray-400">
            {title}
          </p>

          <h3 className="mt-3 text-3xl font-extrabold text-gray-900 dark:text-white">
            {value}
          </h3>
        </div>

        <div className={`flex h-14 w-14 items-center justify-center rounded-2xl text-2xl ${colors[color]}`}>
          {icon}
        </div>
      </div>

      <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
        {description}
      </p>
    </div>
  );
}

export default Dashboard;
