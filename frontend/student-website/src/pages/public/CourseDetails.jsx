
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  FaArrowLeft,
  FaArrowRight,
  FaBookOpen,
  FaCheckCircle,
  FaClock,
  FaGraduationCap,
  FaLaptopCode,
  FaSpinner,
} from 'react-icons/fa';

import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import courseService from '../../services/courseService';
import { useAuth } from '../../hooks/useAuth';

const phases = [
  {
    number: 1,
    title: 'Web Development Foundations',
    topics: [
      'Introduction to the Internet',
      'HTML Fundamentals',
      'CSS Fundamentals',
      'CSS Frameworks',
      'Personal Portfolio using HTML and CSS',
    ],
  },
  {
    number: 2,
    title: 'JavaScript Programming',
    topics: [
      'JavaScript Fundamentals',
      'Variables and Data Types',
      'Functions and Arrays',
      'Objects and Object-Oriented Programming',
      'Algorithms and Problem Solving',
    ],
  },
  {
    number: 3,
    title: 'Full-Stack Technologies',
    topics: [
      'Git and GitHub',
      'React.js',
      'Node.js',
      'Express.js',
      'MySQL Database',
      'REST APIs and Frontend Integration',
    ],
  },
  {
    number: 4,
    title: 'Real-World Projects',
    topics: [
      'Project Planning and Design',
      'Frontend Development',
      'Backend Development',
      'Database Integration',
      'Testing and Deployment',
      'Final Full-Stack Project',
    ],
  },
];

function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    let isMounted = true;

    const loadCourse = async () => {
      try {
        setLoading(true);
        setError('');
        setCourse(null);

        const response = await courseService.getCourseById(id);

        const loadedCourse =
          response?.data?.course ||
          response?.data;

        if (!loadedCourse || !loadedCourse.id) {
          throw new Error('Course information was not found.');
        }

        // The public API may not include the status field.
        // Only reject the course when a status is provided
        // and it is explicitly not published.
        if (
          loadedCourse.status &&
          loadedCourse.status !== 'published'
        ) {
          throw new Error('This course is not currently available.');
        }

        if (isMounted) {
          setCourse(loadedCourse);
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err.response?.data?.message ||
              err.message ||
              'Unable to load course details.'
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    if (id) {
      loadCourse();
    }

    return () => {
      isMounted = false;
    };
  }, [id]);

  const handleEnrollment = async () => {
    if (!user) {
      navigate('/login', {
        state: { from: `/courses/${id}` },
      });
      return;
    }

    if (user.role !== 'student') {
      setError('Only student accounts can enroll in this course.');
      return;
    }

    try {
      setEnrolling(true);
      setError('');
      setMessage('');

      await courseService.enrollInCourse(id);

      setMessage('You have successfully enrolled in this course!');

      setTimeout(() => {
        navigate('/my-courses');
      }, 1200);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Enrollment failed. Please try again.'
      );
    } finally {
      setEnrolling(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[var(--page)] text-[var(--text)]">
        <Navbar />

        <div className="flex min-h-[60vh] flex-col items-center justify-center">
          <FaSpinner className="animate-spin text-4xl text-blue-600" />

          <p className="mt-4 text-sm font-semibold text-[var(--muted)]">
            Loading course details...
          </p>
        </div>

        <Footer />
      </div>
    );
  }

  if (error && !course) {
    return (
      <div className="min-h-screen bg-[var(--page)] text-[var(--text)]">
        <Navbar />

        <div className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-6 text-center">
          <FaBookOpen className="text-5xl text-blue-600" />

          <h2 className="mt-5 text-2xl font-extrabold text-[var(--heading)]">
            Course Unavailable
          </h2>

          <p className="mt-3 text-sm text-red-500">
            {error}
          </p>

          <Link
            to="/courses"
            className="mt-6 rounded-xl bg-blue-600 px-6 py-3 font-bold text-white hover:bg-blue-700"
          >
            Browse Courses
          </Link>
        </div>

        <Footer />
      </div>
    );
  }

  if (!course) {
    return null;
  }

  return (
    <div className="min-h-screen bg-[var(--page)] text-[var(--text)]">
      <Navbar />

      <main>
        <section className="bg-gradient-to-br from-blue-700 via-indigo-700 to-violet-800 px-4 py-16 text-white sm:px-6">
          <div className="mx-auto max-w-7xl">
            <Link
              to="/courses"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-100 transition hover:text-white"
            >
              <FaArrowLeft />
              Back to Courses
            </Link>

            <div className="mt-10 grid items-center gap-10 lg:grid-cols-2">
              <div>
                <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-wider">
                  Full-Stack Web Development
                </span>

                <h1 className="mt-6 text-4xl font-extrabold leading-tight sm:text-5xl">
                  {course.title}
                </h1>

                <p className="mt-5 max-w-2xl leading-8 text-blue-100">
                  {course.description || course.shortDescription}
                </p>

                <div className="mt-7 flex flex-wrap gap-5 text-sm font-semibold text-blue-100">
                  <span className="flex items-center gap-2">
                    <FaGraduationCap />
                    {course.level || 'Beginner'}
                  </span>

                  <span className="flex items-center gap-2">
                    <FaClock />
                    {course.durationHours || 0} hours
                  </span>

                  <span className="flex items-center gap-2">
                    <FaBookOpen />
                    Four phases
                  </span>
                </div>
              </div>

              <div className="overflow-hidden rounded-3xl border border-white/20 bg-white/10 p-4 shadow-2xl backdrop-blur">
                {course.thumbnail ? (
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    className="h-64 w-full rounded-2xl object-cover"
                  />
                ) : (
                  <div className="flex h-64 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600">
                    <FaLaptopCode className="text-8xl text-white" />
                  </div>
                )}

                <div className="p-4">
                  <p className="text-sm text-blue-100">
                    Course price
                  </p>

                  <p className="mt-1 text-3xl font-extrabold">
                    {Number(course.price) === 0
                      ? 'Free'
                      : Number(course.price).toFixed(2)}
                  </p>

                  <button
                    type="button"
                    onClick={handleEnrollment}
                    disabled={enrolling}
                    className="mt-5 flex w-full items-center justify-center gap-3 rounded-xl bg-white px-6 py-4 font-extrabold text-blue-700 transition hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {enrolling ? (
                      <>
                        <FaSpinner className="animate-spin" />
                        Enrolling...
                      </>
                    ) : (
                      <>
                        Enroll in This Course
                        <FaArrowRight />
                      </>
                    )}
                  </button>

                  {message && (
                    <p className="mt-4 text-center text-sm font-semibold text-green-200">
                      {message}
                    </p>
                  )}

                  {error && course && (
                    <p className="mt-4 text-center text-sm font-semibold text-red-200">
                      {error}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
              Course curriculum
            </p>

            <h2 className="mt-2 text-3xl font-extrabold text-[var(--heading)] sm:text-4xl">
              Your Four Learning Phases
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[var(--muted)]">
              Progress step by step from beginner web development
              fundamentals to building complete applications.
            </p>
          </div>

          <div className="space-y-6">
            {phases.map((phase) => (
              <article
                key={phase.number}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm transition hover:border-blue-500/50 hover:shadow-lg sm:p-8"
              >
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-600 text-xl font-extrabold text-white">
                    {String(phase.number).padStart(2, '0')}
                  </div>

                  <div className="flex-1">
                    <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
                      Phase {phase.number}
                    </p>

                    <h3 className="mt-1 text-xl font-extrabold text-[var(--heading)]">
                      {phase.title}
                    </h3>

                    <div className="mt-5 grid gap-3 sm:grid-cols-2">
                      {phase.topics.map((topic) => (
                        <div
                          key={topic}
                          className="flex items-center gap-3 rounded-xl bg-[var(--page)] p-3 text-sm font-medium text-[var(--text)]"
                        >
                          <FaCheckCircle className="shrink-0 text-emerald-500" />
                          {topic}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-blue-500/20 bg-blue-500/5 p-8 text-center">
            <FaGraduationCap className="mx-auto text-4xl text-blue-600" />

            <h3 className="mt-4 text-2xl font-extrabold text-[var(--heading)]">
              Ready to Start Learning?
            </h3>

            <p className="mt-3 text-sm text-[var(--muted)]">
              Enroll and begin your Full-Stack Web Development journey.
            </p>

            <button
              type="button"
              onClick={handleEnrollment}
              disabled={enrolling}
              className="mt-6 rounded-xl bg-blue-600 px-8 py-4 font-bold text-white transition hover:bg-blue-700 disabled:opacity-60"
            >
              {enrolling ? 'Enrolling...' : 'Enroll Now'}
            </button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default CourseDetails;
