
import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import courseService from '../../services/courseService';
import CourseTable from '../../components/courses/CourseTable';
import Loading from '../../components/common/Loading';

function Courses() {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState('');

  const fetchCourses = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const response = await courseService.getAllCourses({
        page,
        limit: 10,
        search,
        status,
      });

      const result = response.data;

      setCourses(result?.courses || []);
      setTotalPages(result?.totalPages || 1);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to load courses. Check your backend and admin login.'
      );
    } finally {
      setLoading(false);
    }
  }, [page, search, status]);

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  const handleDelete = async (course) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${course.title}"?`
    );

    if (!confirmed) return;

    setDeletingId(course.id);

    try {
      await courseService.deleteCourse(course.id);
      await fetchCourses();
    } catch (err) {
      window.alert(
        err.response?.data?.message || 'Unable to delete this course.'
      );
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <section className="management-page">
      <div className="management-heading">
        <div>
          <p className="eyebrow">ACADEMY MANAGEMENT</p>
          <h1>Courses</h1>
          <p>Manage your academy courses and publication status.</p>
        </div>

        <Link to="/courses/create" className="primary-button">
          + Create Course
        </Link>
      </div>

      <div className="filter-panel">
        <input
          type="search"
          placeholder="Search courses..."
          value={search}
          onChange={(event) => {
            setSearch(event.target.value);
            setPage(1);
          }}
        />

        <select
          value={status}
          onChange={(event) => {
            setStatus(event.target.value);
            setPage(1);
          }}
        >
          <option value="">All Statuses</option>
          <option value="draft">Draft</option>
          <option value="published">Published</option>
          <option value="archived">Archived</option>
        </select>
      </div>

      {error && (
        <div className="form-error" role="alert">
          {error}
          <button type="button" onClick={fetchCourses}>
            Retry
          </button>
        </div>
      )}

      {loading ? (
        <Loading />
      ) : (
        <>
          <CourseTable
            courses={courses}
            onDelete={handleDelete}
            deletingId={deletingId}
          />

          <div className="pagination">
            <button
              disabled={page <= 1}
              onClick={() => setPage((current) => current - 1)}
            >
              Previous
            </button>

            <span>
              Page {page} of {totalPages}
            </span>

            <button
              disabled={page >= totalPages}
              onClick={() => setPage((current) => current + 1)}
            >
              Next
            </button>
          </div>
        </>
      )}
    </section>
  );
}

export default Courses;
