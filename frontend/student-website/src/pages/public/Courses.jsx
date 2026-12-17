
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaSearch,
  FaLaptopCode,
  FaStar,
  FaClock,
  FaGraduationCap,
  FaArrowRight,
  FaBookOpen,
  FaCode,
  FaDatabase,
  FaProjectDiagram,
  FaGithub,
  FaSpinner,
  FaExclamationCircle,
} from 'react-icons/fa';

import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import courseService from '../../services/courseService';

const phases = [
  {
    number: '01',
    title: 'Web Development Foundations',
    description:
      'Understand the Internet, HTML, CSS and CSS frameworks. Build your first personal portfolio using only HTML and CSS.',
    topics: ['Internet Introduction', 'HTML', 'CSS', 'CSS Frameworks', 'Personal Portfolio'],
    icon: <FaLaptopCode />,
    color: 'from-blue-500 to-indigo-600',
  },
  {
    number: '02',
    title: 'JavaScript Programming',
    description:
      'Learn programming fundamentals, algorithms, problem-solving, arrays, objects and object-oriented programming.',
    topics: ['JavaScript Fundamentals', 'Functions', 'Arrays and Objects', 'Algorithms', 'OOP'],
    icon: <FaCode />,
    color: 'from-amber-500 to-orange-600',
  },
  {
    number: '03',
    title: 'Full-Stack Technologies',
    description:
      'Learn version control, React, Node.js, Express and databases. Connect frontend applications to backend APIs.',
    topics: ['Git and GitHub', 'React.js', 'Node.js', 'Express.js', 'MySQL and REST APIs'],
    icon: <FaDatabase />,
    color: 'from-emerald-500 to-teal-600',
  },
  {
    number: '04',
    title: 'Real-World Projects',
    description:
      'Apply everything you have learned to plan, develop, test and deploy complete full-stack applications.',
    topics: ['Project Planning', 'Frontend Development', 'Backend Development', 'Testing', 'Deployment'],
    icon: <FaProjectDiagram />,
    color: 'from-violet-500 to-purple-600',
  },
];

const isFullStackCourse = (course) => {
  const title = (course.title || '').toLowerCase().replace(/-/g, ' ');
  return title.includes('full stack');
};

function Courses() {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState('');
  const [activeLevel, setActiveLevel] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadCourses = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await courseService.getAllCourses();

        const publishedCourses = response.data?.courses || [];

        // This academy currently offers Full-Stack Web Development only.
        const fullStackCourses = publishedCourses.filter(isFullStackCourse);

        setCourses(fullStackCourses);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            'Unable to load courses. Please check your backend server.'
        );
      } finally {
        setLoading(false);
      }
    };

    loadCourses();
  }, []);

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        (course.title || '').toLowerCase().includes(searchText) ||
        (course.description || '').toLowerCase().includes(searchText);

      const matchesLevel =
        activeLevel === 'all' ||
        (course.level || '').toLowerCase() === activeLevel;

      return matchesSearch && matchesLevel;
    });
  }, [courses, search, activeLevel]);

  return (
    <div className="min-h-screen bg-[var(--page)] text-[var(--text)]">
      <Navbar />

      <main>
        {/* Hero section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-blue-700 via-indigo-700 to-violet-800 px-4 py-20 text-white sm:px-6">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-blue-400/20 blur-3xl" />

          <div className="relative mx-auto max-w-7xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur">
              <FaGraduationCap />
              Learn. Practice. Build.
            </span>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Full-Stack Web Development Academy
            </h1>

            <p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-blue-100 sm:text-lg">
              Start with HTML and CSS, master JavaScript, learn modern
              frontend and backend technologies, and build real-world
              full-stack projects.
            </p>

            <div className="mx-auto mt-9 flex max-w-xl items-center gap-3 rounded-2xl bg-white p-2 shadow-2xl">
              <FaSearch className="ml-3 shrink-0 text-slate-400" />

              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search Full-Stack course..."
                className="min-w-0 flex-1 bg-transparent px-2 py-3 text-sm text-slate-800 outline-none placeholder:text-slate-400"
                aria-label="Search courses"
              />

              <button
                type="button"
                onClick={() => setSearch('')}
                className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
              >
                Clear
              </button>
            </div>
          </div>
        </section>

        {/* Four phases */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
              Your learning journey
            </p>

            <h2 className="mt-2 text-3xl font-extrabold text-[var(--heading)] sm:text-4xl">
              Four Phases to Become a Full-Stack Developer
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[var(--muted)]">
              Follow a structured learning path from web development
              fundamentals to professional full-stack projects.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {phases.map((phase) => (
              <article
                key={phase.number}
                className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/50 hover:shadow-xl"
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${phase.color} text-2xl text-white shadow-lg`}
                  >
                    {phase.icon}
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs font-extrabold uppercase tracking-widest text-blue-600">
                      Phase {phase.number}
                    </p>

                    <h3 className="mt-1 text-xl font-extrabold text-[var(--heading)]">
                      {phase.title}
                    </h3>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-7 text-[var(--muted)]">
                  {phase.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {phase.topics.map((topic) => (
                    <span
                      key={topic}
                      className="rounded-full border border-[var(--border)] bg-[var(--page)] px-3 py-1.5 text-xs font-semibold text-[var(--text)]"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Actual published course */}
        <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
          <div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
                Start learning today
              </p>

              <h2 className="mt-2 text-3xl font-extrabold text-[var(--heading)]">
                Available Full-Stack Course
              </h2>

              <p className="mt-3 text-sm text-[var(--muted)]">
                Courses published by our academy appear here.
              </p>
            </div>

            <select
              value={activeLevel}
              onChange={(event) => setActiveLevel(event.target.value)}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm font-medium text-[var(--heading)] outline-none focus:border-blue-500"
              aria-label="Filter by level"
            >
              <option value="all">All Levels</option>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>

          {loading ? (
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-6 py-16 text-center">
              <FaSpinner className="mx-auto animate-spin text-4xl text-blue-600" />
              <p className="mt-4 font-semibold text-[var(--muted)]">
                Loading published courses...
              </p>
            </div>
          ) : error ? (
            <div className="rounded-2xl border border-red-300 bg-red-50 px-6 py-12 text-center text-red-700">
              <FaExclamationCircle className="mx-auto text-4xl" />
              <h3 className="mt-4 text-xl font-bold">
                Could Not Load Courses
              </h3>
              <p className="mt-2 text-sm">{error}</p>

              <button
                type="button"
                onClick={() => window.location.reload()}
                className="mt-6 rounded-xl bg-red-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-red-700"
              >
                Try Again
              </button>
            </div>
          ) : filteredCourses.length > 0 ? (
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {filteredCourses.map((course) => (
                <article
                  key={course.id}
                  className="group overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-500/40 hover:shadow-2xl"
                >
                  <div className="relative flex h-48 items-center justify-center overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-700">
                    {course.thumbnail ? (
                      <img
                        src={course.thumbnail}
                        alt={course.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    ) : (
                      <FaLaptopCode className="text-7xl text-white/90 transition-transform duration-500 group-hover:scale-125" />
                    )}

                    {course.isFeatured && (
                      <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-xs font-extrabold text-blue-700 shadow">
                        Featured
                      </span>
                    )}

                    <span className="absolute right-4 top-4 rounded-full bg-black/30 px-3 py-1.5 text-xs font-bold capitalize text-white backdrop-blur">
                      {course.level || 'Beginner'}
                    </span>
                  </div>

                  <div className="p-6">
                    <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                      Full-Stack Web Development
                    </span>

                    <h3 className="mt-3 text-xl font-extrabold leading-7 text-[var(--heading)] transition-colors group-hover:text-blue-600">
                      {course.title}
                    </h3>

                    <p className="mt-3 line-clamp-3 text-sm leading-6 text-[var(--muted)]">
                      {course.shortDescription || course.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-4 border-t border-[var(--border)] pt-5 text-xs font-medium text-[var(--muted)]">
                      <span className="flex items-center gap-2">
                        <FaClock className="text-blue-500" />
                        {course.durationHours || 0} hours
                      </span>

                      <span className="flex items-center gap-2">
                        <FaBookOpen className="text-blue-500" />
                        Four learning phases
                      </span>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-3">
                      <div>
                        <p className="text-xs text-[var(--muted)]">
                          Course price
                        </p>

                        <p className="mt-1 text-lg font-extrabold text-emerald-500">
                          {Number(course.price) === 0
                            ? 'Free'
                            : Number(course.price).toFixed(2)}
                        </p>
                      </div>

                      <Link
                        to={`/courses/${course.id}`}
                        className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white transition-all hover:bg-blue-700 hover:shadow-lg"
                      >
                        View Course
                        <FaArrowRight className="transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-[var(--border)] bg-[var(--surface)] px-6 py-16 text-center">
              <FaSearch className="mx-auto text-4xl text-[var(--muted)]" />

              <h3 className="mt-5 text-xl font-bold text-[var(--heading)]">
                {courses.length === 0
                  ? 'No Published Full-Stack Course Yet'
                  : 'No Matching Courses Found'}
              </h3>

              <p className="mx-auto mt-2 max-w-lg text-sm leading-7 text-[var(--muted)]">
                {courses.length === 0
                  ? 'The Full-Stack Web Development course will appear here after an administrator creates and publishes it.'
                  : 'Try another search term or change the level filter.'}
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setActiveLevel('all');
                }}
                className="mt-6 rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
              >
                Reset Filters
              </button>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Courses;
