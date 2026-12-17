
import { useEffect, useState, useCallback } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  FaArrowLeft,
  FaArrowRight,
  FaBookOpen,
  FaCheckCircle,
  FaChevronDown,
  FaChevronRight,
  FaClock,
  FaPlay,
  FaSpinner,
  FaTrophy,
} from 'react-icons/fa';

import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import VideoPlayer from '../../components/video/VideoPlayer';
import learningService from '../../services/learningService';

function formatDuration(seconds = 0) {
  const totalSeconds = Math.max(0, Number(seconds) || 0);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const remainingSeconds = totalSeconds % 60;

  if (hours > 0) {
    return `${hours}h ${minutes}m ${remainingSeconds}s`;
  }

  return minutes > 0
    ? `${minutes}m ${remainingSeconds}s`
    : `${remainingSeconds}s`;
}

function LearningRoom() {
  const { courseId } = useParams();

  const [course, setCourse] = useState(null);
  const [activeLesson, setActiveLesson] = useState(null);
  const [lessonProgress, setLessonProgress] = useState(null);
  const [watchedSeconds, setWatchedSeconds] = useState(0);
  const [courseProgress, setCourseProgress] = useState(0);

  const [loading, setLoading] = useState(true);
  const [lessonLoading, setLessonLoading] = useState(false);
  const [savingProgress, setSavingProgress] = useState(false);

  const [error, setError] = useState('');
  const [expandedModules, setExpandedModules] = useState({});

  const modules = course?.modules || [];

  const lessons = modules.flatMap((module) =>
    (module.lessons || []).map((lesson) => ({
      ...lesson,
      moduleTitle: module.title,
    }))
  );

  // Load one lesson.
  const loadLesson = async (lessonId) => {
    try {
      setLessonLoading(true);
      setError('');

      const response = await learningService.getLesson(lessonId);

      // learningService returns Axios response.data.
      // Backend JSON: { success, message, data: { lesson, progress } }
      const data = response?.data;

      if (!data?.lesson) {
        throw new Error('Lesson data was not returned by the server.');
      }

      setActiveLesson(data.lesson);
      setLessonProgress(data.progress || null);
      setWatchedSeconds(data.progress?.watchedSeconds || 0);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        'Unable to load this lesson.'
      );
    } finally {
      setLessonLoading(false);
    }
  };

  // Load course content.
  const loadCourse = useCallback(async () => {
    try {
      setLoading(true);
      setError('');

      const response =
        await learningService.getCourseContent(courseId);

      // Backend JSON: { success, message, data: { course } }
      const courseData = response?.data?.course;

      if (!courseData) {
        throw new Error('Course data was not returned by the server.');
      }

      setCourse(courseData);

      const initialExpanded = {};

      (courseData.modules || []).forEach((module) => {
        initialExpanded[module.id] = true;
      });

      setExpandedModules(initialExpanded);

      const firstLesson = (courseData.modules || [])
        .flatMap((module) => module.lessons || [])[0];

      if (firstLesson) {
        await loadLesson(firstLesson.id);
      } else {
        setActiveLesson(null);
        setLessonProgress(null);
        setWatchedSeconds(0);
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        'Unable to load course content.'
      );
    } finally {
      setLoading(false);
    }
  }, [courseId]);

  useEffect(() => {
    loadCourse();
  }, [loadCourse]);

  const toggleModule = (moduleId) => {
    setExpandedModules((previous) => ({
      ...previous,
      [moduleId]: !previous[moduleId],
    }));
  };

  // Save lesson progress.
  const saveProgress = async (isCompleted = false) => {
    if (!activeLesson || savingProgress) return;

    try {
      setSavingProgress(true);

      const duration = Number(
        activeLesson.durationSeconds || 0
      );

      const seconds = isCompleted
        ? duration
        : duration > 0
          ? Math.min(Math.floor(watchedSeconds), duration)
          : Math.floor(watchedSeconds);

      const response =
        await learningService.updateLessonProgress(
          activeLesson.id,
          {
            watchedSeconds: seconds,
            isCompleted,
          }
        );

      // learningService returns the backend JSON body.
      // Backend JSON: { success, message, data: { progress, courseProgress } }
      const data = response?.data;

      if (!data) {
        throw new Error('Progress data was not returned by the server.');
      }

      setLessonProgress(data.progress || null);

      setWatchedSeconds(
        data.progress?.watchedSeconds || 0
      );

      setCourseProgress(
        data.courseProgress?.percentage || 0
      );

      setError('');
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        'Unable to save lesson progress.'
      );
    } finally {
      setSavingProgress(false);
    }
  };

  const currentIndex = lessons.findIndex(
    (lesson) => lesson.id === activeLesson?.id
  );

  const goToLesson = (index) => {
    if (index >= 0 && index < lessons.length) {
      loadLesson(lessons[index].id);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />

        <div className="flex min-h-[60vh] items-center justify-center">
          <FaSpinner className="animate-spin text-3xl text-indigo-600" />
        </div>

        <Footer />
      </>
    );
  }

  if (error && !course) {
    return (
      <>
        <Navbar />

        <div className="mx-auto max-w-3xl px-6 py-24 text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Unable to open Learning Room
          </h2>

          <p className="mt-3 text-red-500">{error}</p>

          <Link
            to="/my-courses"
            className="mt-6 inline-flex rounded-xl bg-indigo-600 px-6 py-3 text-white"
          >
            Back to My Courses
          </Link>
        </div>

        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50 dark:bg-gray-950">

        {/* Course Header */}
        <div className="border-b border-gray-200 bg-white px-4 py-4 dark:border-gray-800 dark:bg-gray-900">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">

            <div className="min-w-0">
              <Link
                to="/my-courses"
                className="mb-2 inline-flex items-center gap-2 text-sm text-indigo-600"
              >
                <FaArrowLeft />
                My Courses
              </Link>

              <h1 className="truncate text-xl font-bold text-gray-900 dark:text-white">
                {course?.title}
              </h1>
            </div>

            <div className="hidden min-w-44 sm:block">
              <div className="mb-1 flex justify-between text-xs text-gray-500">
                <span>Course progress</span>
                <span>{courseProgress}%</span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
                <div
                  className="h-full rounded-full bg-indigo-600 transition-all"
                  style={{
                    width: `${courseProgress}%`,
                  }}
                />
              </div>
            </div>

          </div>
        </div>

        {/* Main Learning Layout */}
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 lg:grid-cols-3">

          {/* Video and Lesson Information */}
          <section className="min-w-0 lg:col-span-2">

            {/* Video Player */}
            <div className="overflow-hidden rounded-2xl bg-black shadow-lg">

              {lessonLoading ? (
                <div className="flex aspect-video items-center justify-center">
                  <FaSpinner className="animate-spin text-3xl text-white" />
                </div>
              ) : activeLesson?.videoUrl ? (
                <VideoPlayer
                  key={activeLesson.id}
                  videoUrl={activeLesson.videoUrl}
                  title={activeLesson.title}
                  onTimeUpdate={(event) => {
                    setWatchedSeconds(
                      Math.floor(event.currentTarget.currentTime)
                    );
                  }}
                  onPause={() => saveProgress(false)}
                  onEnded={() => saveProgress(true)}
                />
              ) : (
                <div className="flex aspect-video flex-col items-center justify-center gap-3 text-white">
                  <FaPlay className="text-4xl" />
                  <p>Video is not available for this lesson.</p>
                </div>
              )}

            </div>

            {error && course && (
              <p className="mt-3 text-sm text-red-500">
                {error}
              </p>
            )}

            {/* Lesson Information */}
            <div className="mt-6 rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900">

              <div className="flex flex-wrap items-center justify-between gap-3">

                <div>
                  <p className="text-sm font-medium text-indigo-600">
                    {activeLesson?.module?.title ||
                      lessons[currentIndex]?.moduleTitle ||
                      'Course lesson'}
                  </p>

                  <h2 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">
                    {activeLesson?.title || 'Select a lesson'}
                  </h2>
                </div>

                {lessonProgress?.isCompleted && (
                  <span className="flex items-center gap-2 rounded-full bg-green-100 px-3 py-2 text-sm font-semibold text-green-700">
                    <FaCheckCircle />
                    Completed
                  </span>
                )}

              </div>

              <p className="mt-4 leading-7 text-gray-600 dark:text-gray-300">
                {activeLesson?.description ||
                  'Choose a lesson from the course curriculum to start learning.'}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-gray-500">

                <span className="flex items-center gap-2">
                  <FaClock />
                  {formatDuration(activeLesson?.durationSeconds)}
                </span>

                <span className="flex items-center gap-2">
                  <FaBookOpen />
                  Lesson {Math.max(currentIndex + 1, 0)} of {lessons.length}
                </span>

                {savingProgress && (
                  <span className="flex items-center gap-2 text-indigo-600">
                    <FaSpinner className="animate-spin" />
                    Saving progress...
                  </span>
                )}

              </div>

              {/* Lesson Navigation */}
              <div className="mt-6 flex flex-wrap justify-between gap-3">

                <button
                  onClick={() => goToLesson(currentIndex - 1)}
                  disabled={currentIndex <= 0 || lessonLoading}
                  className="flex items-center gap-2 rounded-xl border border-gray-300 px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-gray-700 dark:text-white dark:hover:bg-gray-800"
                >
                  <FaArrowLeft />
                  Previous
                </button>

                <button
                  onClick={() => saveProgress(true)}
                  disabled={
                    !activeLesson ||
                    lessonProgress?.isCompleted ||
                    savingProgress
                  }
                  className="flex items-center gap-2 rounded-xl bg-green-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <FaCheckCircle />
                  Mark Complete
                </button>

                <button
                  onClick={() => goToLesson(currentIndex + 1)}
                  disabled={
                    currentIndex >= lessons.length - 1 ||
                    lessonLoading
                  }
                  className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40 dark:text-white"
                >
                  Next
                  <FaArrowRight />
                </button>

              </div>
            </div>
          </section>

          {/* Course Curriculum */}
          <aside className="h-fit overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">

            <div className="border-b border-gray-200 p-5 dark:border-gray-800">

              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                  Course Content
                </h2>

                <FaBookOpen className="text-indigo-600" />
              </div>

              <p className="mt-2 text-sm text-gray-500">
                {modules.length} modules · {lessons.length} lessons
              </p>

              <div className="mt-4 h-2 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
                <div
                  className="h-full rounded-full bg-indigo-600 transition-all"
                  style={{
                    width: `${courseProgress}%`,
                  }}
                />
              </div>

              <p className="mt-2 text-xs text-gray-500">
                {courseProgress}% completed
              </p>

            </div>

            <div className="max-h-[650px] overflow-y-auto">

              {modules.map((module, index) => (
                <div
                  key={module.id}
                  className="border-b border-gray-100 dark:border-gray-800"
                >

                  <button
                    onClick={() => toggleModule(module.id)}
                    className="flex w-full items-center justify-between gap-3 p-4 text-left transition hover:bg-gray-50 dark:hover:bg-gray-800"
                  >

                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600">
                        Module {index + 1}
                      </p>

                      <h3 className="mt-1 font-semibold text-gray-900 dark:text-white">
                        {module.title}
                      </h3>

                      <p className="mt-1 text-xs text-gray-500">
                        {module.lessons?.length || 0} lessons
                      </p>
                    </div>

                    {expandedModules[module.id] ? (
                      <FaChevronDown className="text-gray-400" />
                    ) : (
                      <FaChevronRight className="text-gray-400" />
                    )}

                  </button>

                  {expandedModules[module.id] && (
                    <div className="pb-2">

                      {(module.lessons || []).map((lesson) => {
                        const isActive =
                          activeLesson?.id === lesson.id;

                        const isCompleted =
                          isActive &&
                          Boolean(lessonProgress?.isCompleted);

                        return (
                          <button
                            key={lesson.id}
                            onClick={() => loadLesson(lesson.id)}
                            disabled={lessonLoading}
                            className={`flex w-full items-center gap-3 px-4 py-3 text-left transition disabled:cursor-wait ${
                              isActive
                                ? 'border-l-4 border-indigo-600 bg-indigo-50 dark:bg-indigo-950/40'
                                : 'hover:bg-gray-50 dark:hover:bg-gray-800'
                            }`}
                          >

                            <span
                              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                                isCompleted
                                  ? 'bg-green-100 text-green-600'
                                  : isActive
                                    ? 'bg-indigo-600 text-white'
                                    : 'bg-gray-100 text-gray-500 dark:bg-gray-800'
                              }`}
                            >
                              {isCompleted ? (
                                <FaCheckCircle size={14} />
                              ) : (
                                <FaPlay size={11} />
                              )}
                            </span>

                            <span className="min-w-0 flex-1">

                              <span
                                className={`block truncate text-sm font-medium ${
                                  isActive
                                    ? 'text-indigo-700 dark:text-indigo-300'
                                    : 'text-gray-700 dark:text-gray-200'
                                }`}
                              >
                                {lesson.title}
                              </span>

                              <span className="mt-1 block text-xs text-gray-500">
                                {formatDuration(lesson.durationSeconds)}
                              </span>

                            </span>

                          </button>
                        );
                      })}

                    </div>
                  )}

                </div>
              ))}

              {modules.length === 0 && (
                <p className="p-6 text-center text-sm text-gray-500">
                  No published modules are available.
                </p>
              )}

            </div>
          </aside>

        </div>

        {/* Learning Motivation */}
        <div className="mx-auto max-w-7xl px-4 pb-8">
          <div className="flex items-center gap-3 rounded-2xl border border-indigo-100 bg-indigo-50 p-5 dark:border-indigo-900 dark:bg-indigo-950/30">

            <FaTrophy className="text-2xl text-indigo-600" />

            <div>
              <h3 className="font-bold text-gray-900 dark:text-white">
                Keep learning!
              </h3>

              <p className="text-sm text-gray-600 dark:text-gray-300">
                Complete your lessons to make progress toward your certificate.
              </p>
            </div>

          </div>
        </div>

      </main>

      <Footer />
    </>
  );
}

export default LearningRoom;
