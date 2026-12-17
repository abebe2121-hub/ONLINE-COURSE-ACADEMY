
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaBookOpen,
  FaPlayCircle,
  FaSearch,
  FaGraduationCap,
  FaSpinner,
  FaArrowRight,
  FaCheckCircle,
} from 'react-icons/fa';

import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import studentService from '../../services/studentService';

function MyCourses() {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await studentService.getDashboard();
        setCourses(response.data.enrollments || []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          'Unable to load your enrolled courses.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  const filteredCourses = courses.filter((enrollment) => {
    const title = enrollment.course?.title?.toLowerCase() || '';
    const matchesSearch = title.includes(search.toLowerCase());

    const progress = Number(enrollment.progress || 0);

    const matchesStatus =
      status === 'all' ||
      (status === 'completed' && progress >= 100) ||
      (status === 'learning' && progress < 100);

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

        <section className="mb-10">
          <div className="flex items-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-2xl text-blue-700 dark:bg-blue-950 dark:text-blue-300">
              <FaBookOpen />
            </div>

            <div>
              <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">
                My Courses
              </h1>

              <p className="mt-1 text-gray-500 dark:text-gray-400">
                Manage and continue your learning journey.
              </p>
            </div>
          </div>
        </section>

        {/* Filters */}
        <section className="mb-8 flex flex-col gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:flex-row">
          <div className="relative flex-1">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search your courses..."
              className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-gray-900 outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-100 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:focus:ring-blue-900"
            />
          </div>

          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-700 outline-none focus:border-blue-600 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
          >
            <option value="all">All Courses</option>
            <option value="learning">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </section>

        {/* Loading */}
        {loading && (
          <div className="flex min-h-60 items-center justify-center">
            <FaSpinner className="animate-spin text-4xl text-blue-700" />
            <span className="ml-3 text-gray-600 dark:text-gray-300">
              Loading courses...
            </span>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-xl bg-red-50 p-6 text-red-700 dark:bg-red-950 dark:text-red-300">
            {error}
          </div>
        )}

        {/* Courses */}
        {!loading && !error && (
          <>
            <div className="mb-5 flex items-center justify-between">
              <p className="font-semibold text-gray-700 dark:text-gray-300">
                {filteredCourses.length} course(s) found
              </p>

              <Link
                to="/courses"
                className="inline-flex items-center gap-2 font-semibold text-blue-700 hover:text-blue-900 dark:text-blue-400"
              >
                Explore Courses
                <FaArrowRight />
              </Link>
            </div>

            {filteredCourses.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center dark:border-gray-700 dark:bg-gray-900">
                <FaGraduationCap className="mx-auto text-5xl text-gray-300" />

                <h2 className="mt-5 text-xl font-bold text-gray-900 dark:text-white">
                  No Courses Found
                </h2>

                <p className="mt-3 text-gray-500 dark:text-gray-400">
                  Try another search or explore available courses.
                </p>

                <Link
                  to="/courses"
                  className="mt-6 inline-flex rounded-xl bg-blue-700 px-6 py-3 font-bold text-white hover:bg-blue-800"
                >
                  Browse Courses
                </Link>
              </div>
            ) : (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredCourses.map((enrollment) => {
                  const course = enrollment.course;
                  const progress = Math.min(
                    100,
                    Math.max(0, Number(enrollment.progress || 0))
                  );

                  return (
                    <article
                      key={enrollment.id}
                      className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-gray-800 dark:bg-gray-900"
                    >
                      {course?.thumbnail ? (
                        <img
                          src={course.thumbnail}
                          alt={course.title}
                          className="h-48 w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-48 items-center justify-center bg-gradient-to-br from-blue-600 to-purple-800">
                          <FaGraduationCap className="text-6xl text-white" />
                        </div>
                      )}

                      <div className="p-6">
                        <div className="flex items-center justify-between gap-3">
                          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold capitalize text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                            {course?.level || 'Course'}
                          </span>

                          {progress >= 100 && (
                            <span className="flex items-center gap-1 text-xs font-bold text-green-600">
                              <FaCheckCircle />
                              Completed
                            </span>
                          )}
                        </div>

                        <h2 className="mt-4 text-xl font-bold text-gray-900 dark:text-white">
                          {course?.title || 'Untitled Course'}
                        </h2>

                        <p className="mt-3 line-clamp-2 text-sm leading-6 text-gray-500 dark:text-gray-400">
                          {course?.shortDescription || 'Continue learning.'}
                        </p>

                        <div className="mt-6 flex justify-between text-sm font-semibold text-gray-600 dark:text-gray-300">
                          <span>Learning Progress</span>
                          <span>{progress}%</span>
                        </div>

                        <div className="mt-3 h-2 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-blue-600 to-indigo-600"
                            style={{ width: `${progress}%` }}
                          />
                        </div>

                        <Link
                          to={`/learning-room/${enrollment.courseId}`}
                          className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-3 font-bold text-white transition hover:bg-blue-800"
                        >
                          <FaPlayCircle />
                          Continue Learning
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default MyCourses;
