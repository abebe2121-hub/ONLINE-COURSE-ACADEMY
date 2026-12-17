
import { useEffect, useState } from 'react';

const initialValues = {
  title: '',
  description: '',
  shortDescription: '',
  thumbnail: '',
  price: '0',
  level: 'beginner',
  status: 'draft',
  durationHours: '0',
  categoryId: '',
  instructorId: '',
  isFeatured: false,
};

function CourseForm({
  initialData,
  onSubmit,
  submitting = false,
  submitLabel = 'Create Course',
}) {
  const [formData, setFormData] = useState(initialValues);
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || '',
        description: initialData.description || '',
        shortDescription: initialData.shortDescription || '',
        thumbnail: initialData.thumbnail || '',
        price: String(initialData.price ?? 0),
        level: initialData.level || 'beginner',
        status: initialData.status || 'draft',
        durationHours: String(initialData.durationHours ?? 0),
        categoryId: String(initialData.categoryId || ''),
        instructorId: initialData.instructorId
          ? String(initialData.instructorId)
          : '',
        isFeatured: Boolean(initialData.isFeatured),
      });
    }
  }, [initialData]);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: type === 'checkbox' ? checked : value,
    }));

    setError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (!formData.title.trim()) {
      setError('Course title is required.');
      return;
    }

    if (!formData.description.trim()) {
      setError('Course description is required.');
      return;
    }

    if (!formData.categoryId || Number(formData.categoryId) <= 0) {
      setError('Enter a valid existing category ID.');
      return;
    }

    const payload = {
      title: formData.title.trim(),
      description: formData.description.trim(),
      shortDescription: formData.shortDescription.trim(),
      thumbnail: formData.thumbnail.trim(),
      price: Number(formData.price),
      level: formData.level,
      status: formData.status,
      durationHours: Number(formData.durationHours),
      categoryId: Number(formData.categoryId),
      instructorId: formData.instructorId
        ? Number(formData.instructorId)
        : null,
      isFeatured: formData.isFeatured,
    };

    try {
      await onSubmit(payload);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        'Unable to save the course.'
      );
    }
  };

  return (
    <form className="course-form" onSubmit={handleSubmit}>
      {error && (
        <div className="form-error" role="alert">
          {error}
        </div>
      )}

      <div className="form-grid">
        <div className="form-field full-width">
          <label htmlFor="title">Course Title *</label>
          <input
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Full-Stack Web Development"
            required
          />
        </div>

        <div className="form-field full-width">
          <label htmlFor="shortDescription">Short Description</label>
          <input
            id="shortDescription"
            name="shortDescription"
            value={formData.shortDescription}
            onChange={handleChange}
            placeholder="A complete full-stack development academy."
          />
        </div>

        <div className="form-field full-width">
          <label htmlFor="description">Course Description *</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="6"
            placeholder="Describe the course and what students will learn..."
            required
          />
        </div>

        <div className="form-field full-width">
          <label htmlFor="thumbnail">Thumbnail URL</label>
          <input
            id="thumbnail"
            name="thumbnail"
            type="url"
            value={formData.thumbnail}
            onChange={handleChange}
            placeholder="https://example.com/course-image.jpg"
          />
        </div>

        <div className="form-field">
          <label htmlFor="categoryId">Category ID *</label>
          <input
            id="categoryId"
            name="categoryId"
            type="number"
            min="1"
            value={formData.categoryId}
            onChange={handleChange}
            placeholder="Existing category ID"
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="instructorId">Instructor ID (Optional)</label>
          <input
            id="instructorId"
            name="instructorId"
            type="number"
            min="1"
            value={formData.instructorId}
            onChange={handleChange}
            placeholder="Instructor user ID"
          />
        </div>

        <div className="form-field">
          <label htmlFor="price">Price</label>
          <input
            id="price"
            name="price"
            type="number"
            min="0"
            step="0.01"
            value={formData.price}
            onChange={handleChange}
          />
        </div>

        <div className="form-field">
          <label htmlFor="durationHours">Duration (Hours)</label>
          <input
            id="durationHours"
            name="durationHours"
            type="number"
            min="0"
            step="1"
            value={formData.durationHours}
            onChange={handleChange}
          />
        </div>

        <div className="form-field">
          <label htmlFor="level">Course Level</label>
          <select
            id="level"
            name="level"
            value={formData.level}
            onChange={handleChange}
          >
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="status">Publication Status</label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="draft">Draft</option>
            <option value="published">Published</option>
            <option value="archived">Archived</option>
          </select>
        </div>
      </div>

      <label className="featured-checkbox">
        <input
          type="checkbox"
          name="isFeatured"
          checked={formData.isFeatured}
          onChange={handleChange}
        />
        <span>Feature this course on the platform</span>
      </label>

      <div className="form-actions">
        <button
          type="submit"
          className="primary-button"
          disabled={submitting}
        >
          {submitting ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  );
}

export default CourseForm;
