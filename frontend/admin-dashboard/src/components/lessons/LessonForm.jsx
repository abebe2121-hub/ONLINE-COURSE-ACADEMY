
import { useEffect, useState } from 'react';
import { FiBookOpen, FiFileText, FiHash } from 'react-icons/fi';
import moduleService from '../../services/moduleService';

function LessonForm({
  initialData = {},
  onSubmit,
  submitting = false,
  submitLabel = 'Save Lesson',
}) {
  const [modules, setModules] = useState([]);
  const [loadingModules, setLoadingModules] = useState(true);
  const [moduleError, setModuleError] = useState('');
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    title: initialData.title || '',
    description: initialData.description || '',
    durationSeconds: initialData.durationSeconds ?? 0,
    order: initialData.order ?? 1,
    isPreview: initialData.isPreview ?? false,
    isPublished: initialData.isPublished ?? false,
    moduleId: initialData.moduleId || '',
  });

  useEffect(() => {
    const loadModules = async () => {
      try {
        const response = await moduleService.getAllModules();
        setModules(response.data || []);
      } catch (err) {
        setModuleError(
          err.response?.data?.message || 'Unable to load modules.'
        );
      } finally {
        setLoadingModules(false);
      }
    };

    loadModules();
  }, []);

  const handleChange = (event) => {
    const { name, value, checked, type } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (!formData.title.trim()) {
      setError('Lesson title is required.');
      return;
    }

    if (!formData.moduleId) {
      setError('Please select a module.');
      return;
    }

    if (
      !Number.isInteger(Number(formData.order)) ||
      Number(formData.order) < 1
    ) {
      setError('Lesson order must be a positive whole number.');
      return;
    }

    if (
      !Number.isInteger(Number(formData.durationSeconds)) ||
      Number(formData.durationSeconds) < 0
    ) {
      setError('Duration must be zero or a positive whole number.');
      return;
    }

    try {
      await onSubmit({
        title: formData.title.trim(),
        description: formData.description.trim(),
        durationSeconds: Number(formData.durationSeconds),
        order: Number(formData.order),
        isPreview: formData.isPreview,
        isPublished: formData.isPublished,
        moduleId: Number(formData.moduleId),
      });
    } catch (err) {
      setError(
        err.response?.data?.message || err.message || 'Unable to save lesson.'
      );
    }
  };

  return (
    <form className="management-form lesson-form" onSubmit={handleSubmit}>
      {error && <div className="form-error">{error}</div>}

      <div className="form-group">
        <label htmlFor="moduleId">
          <FiBookOpen /> Select Module
        </label>

        <select
          id="moduleId"
          name="moduleId"
          value={formData.moduleId}
          onChange={handleChange}
          disabled={loadingModules || submitting}
          required
        >
          <option value="">
            {loadingModules ? 'Loading modules...' : 'Choose a module'}
          </option>

          {modules.map((module) => (
            <option key={module.id} value={module.id}>
              {module.title}
            </option>
          ))}
        </select>

        {moduleError && (
          <small className="field-error">{moduleError}</small>
        )}

        {!loadingModules && !moduleError && modules.length === 0 && (
          <small className="field-error">
            Create a module before creating a lesson.
          </small>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="title">
          <FiBookOpen /> Lesson Title
        </label>

        <input
          id="title"
          name="title"
          type="text"
          value={formData.title}
          onChange={handleChange}
          placeholder="Example: Introduction to HTML"
          maxLength={200}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="description">
          <FiFileText /> Lesson Description
        </label>

        <textarea
          id="description"
          name="description"
          rows="5"
          value={formData.description}
          onChange={handleChange}
          placeholder="Explain what students will learn..."
        />
      </div>

      <div className="form-group">
        <label htmlFor="durationSeconds">Duration (seconds)</label>

        <input
          id="durationSeconds"
          name="durationSeconds"
          type="number"
          min="0"
          step="1"
          value={formData.durationSeconds}
          onChange={handleChange}
        />
        <small>For example, 600 seconds equals 10 minutes.</small>
      </div>

      <div className="form-group">
        <label htmlFor="order">
          <FiHash /> Lesson Order
        </label>

        <input
          id="order"
          name="order"
          type="number"
          min="1"
          step="1"
          value={formData.order}
          onChange={handleChange}
          required
        />
      </div>

      <label className="featured-checkbox">
        <input
          type="checkbox"
          name="isPreview"
          checked={formData.isPreview}
          onChange={handleChange}
        />
        <span>Allow students to preview this lesson</span>
      </label>

      <label className="featured-checkbox">
        <input
          type="checkbox"
          name="isPublished"
          checked={formData.isPublished}
          onChange={handleChange}
        />
        <span>Publish this lesson</span>
      </label>

      <div className="form-actions">
        <button
          type="submit"
          className="primary-button"
          disabled={
            submitting ||
            loadingModules ||
            Boolean(moduleError) ||
            modules.length === 0
          }
        >
          {submitting ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  );
}

export default LessonForm;
