
import { useEffect, useState } from 'react';
import { FiBookOpen, FiFileText, FiHash } from 'react-icons/fi';
import courseService from '../../services/courseService';

function ModuleForm({
  initialData = {},
  onSubmit,
  submitting = false,
  submitLabel = 'Save Module',
}) {
  const [courses, setCourses] = useState([]);
  const [loadingCourses, setLoadingCourses] = useState(true);
  const [courseError, setCourseError] = useState('');

  const [formData, setFormData] = useState({
    title: initialData.title || '',
    description: initialData.description || '',
    order: initialData.order ?? 1,
    isPublished: initialData.isPublished ?? false,
    courseId: initialData.courseId || '',
  });

  const [error, setError] = useState('');

  useEffect(() => {
    const loadCourses = async () => {
      try {
        setLoadingCourses(true);
        setCourseError('');

        const response = await courseService.getAllCourses({
          page: 1,
          limit: 100,
        });

        const courseList = response.data?.courses || [];
        setCourses(courseList);
      } catch (err) {
        setCourseError(
          err.response?.data?.message || 'Unable to load courses.'
        );
      } finally {
        setLoadingCourses(false);
      }
    };

    loadCourses();
  }, []);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (!formData.title.trim()) {
      setError('Module title is required.');
      return;
    }

    if (!formData.courseId) {
      setError('Please select a course.');
      return;
    }

    if (
      !Number.isInteger(Number(formData.order)) ||
      Number(formData.order) < 1
    ) {
      setError('Module order must be a positive whole number.');
      return;
    }

    try {
      await onSubmit({
        title: formData.title.trim(),
        description: formData.description.trim(),
        order: Number(formData.order),
        isPublished: formData.isPublished,
        courseId: Number(formData.courseId),
      });
    } catch (err) {
      setError(
        err.response?.data?.message || err.message || 'Unable to save module.'
      );
    }
  };

  return (
    <form className="management-form module-form" onSubmit={handleSubmit}>
      {error && <div className="form-error">{error}</div>}

      <div className="form-group">
        <label htmlFor="courseId">
          <FiBookOpen /> Select Course
        </label>

        <select
          id="courseId"
          name="courseId"
          value={formData.courseId}
          onChange={handleChange}
          disabled={loadingCourses || submitting}
          required
        >
          <option value="">
            {loadingCourses ? 'Loading courses...' : 'Choose a course'}
          </option>

          {courses.map((course) => (
            <option key={course.id} value={course.id}>
              {course.title}
            </option>
          ))}
        </select>

        {courseError && <small className="field-error">{courseError}</small>}

        {!loadingCourses && !courseError && courses.length === 0 && (
          <small className="field-error">
            No courses found. Create a course before creating a module.
          </small>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="title">
          <FiBookOpen /> Module Title
        </label>

        <input
          id="title"
          type="text"
          name="title"
          placeholder="Example: HTML Fundamentals"
          value={formData.title}
          onChange={handleChange}
          maxLength={200}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="description">
          <FiFileText /> Description
        </label>

        <textarea
          id="description"
          name="description"
          rows="5"
          placeholder="Describe what students will learn in this module..."
          value={formData.description}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label htmlFor="order">
          <FiHash /> Module Order
        </label>

        <input
          id="order"
          type="number"
          name="order"
          min="1"
          step="1"
          value={formData.order}
          onChange={handleChange}
          required
        />
        <small>Determines the order in which modules appear.</small>
      </div>

      <label className="featured-checkbox">
        <input
          type="checkbox"
          name="isPublished"
          checked={formData.isPublished}
          onChange={handleChange}
        />
        <span>Publish this module</span>
      </label>

      <div className="form-actions">
        <button
          type="submit"
          className="primary-button"
          disabled={
            submitting ||
            loadingCourses ||
            Boolean(courseError) ||
            courses.length === 0
          }
        >
          {submitting ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  );
}

export default ModuleForm;
