
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiPlus,
  FiEdit,
  FiTrash2,
  FiVideo,
  FiRefreshCw,
} from 'react-icons/fi';

import lessonService from '../../services/lessonService';
import LessonVideoPreview from '../../components/lessons/LessonVideoPreview';

function Lessons() {
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');

  const loadLessons = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await lessonService.getAllLessons();
      setLessons(response.data || []);
    } catch (err) {
      setError(
        err.response?.data?.message || 'Unable to load lessons.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLessons();
  }, []);

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this lesson and its stored video?'
    );

    if (!confirmed) return;

    try {
      await lessonService.deleteLesson(id);
      alert('Lesson deleted successfully!');
      await loadLessons();
    } catch (err) {
      alert(
        err.response?.data?.message || 'Unable to delete lesson.'
      );
    }
  };

  const filteredLessons = lessons.filter((lesson) => {
    if (filter === 'published') return lesson.isPublished;
    if (filter === 'draft') return !lesson.isPublished;
    if (filter === 'video') return Boolean(lesson.videoUrl);
    return true;
  });

  const formatDuration = (seconds = 0) => {
    const totalSeconds = Number(seconds) || 0;
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const remainingSeconds = totalSeconds % 60;

    if (hours > 0) {
      return `${hours}:${String(minutes).padStart(2, '0')}:${String(
        remainingSeconds
      ).padStart(2, '0')}`;
    }

    return `${minutes}:${String(remainingSeconds).padStart(2, '0')}`;
  };

  return (
    <section className="management-page">
      {/* Heading */}
      <div className="management-heading">
        <div>
          <span className="page-eyebrow">
            ACADEMY MANAGEMENT
          </span>
          <h1>Lessons</h1>
          <p>Manage learning content and lesson videos.</p>
        </div>

        <Link to="/lessons/create" className="primary-button">
          <FiPlus /> Create Lesson
        </Link>
      </div>

      {/* Toolbar */}
      <div className="management-toolbar">
        <div>
          <strong>{lessons.length}</strong> Total Lessons
        </div>

        <div className="toolbar-actions">
          <select
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
          >
            <option value="all">All Lessons</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
            <option value="video">With Video</option>
          </select>

          <button
            type="button"
            className="secondary-button"
            onClick={loadLessons}
            disabled={loading}
          >
            <FiRefreshCw /> Refresh
          </button>
        </div>
      </div>

      {/* Error */}
      {error && <div className="form-error">{error}</div>}

      {/* Loading */}
      {loading ? (
        <div className="empty-state">
          Loading lessons...
        </div>
      ) : filteredLessons.length === 0 ? (
        <div className="empty-state">
          <FiVideo size={38} />
          <h3>No Lessons Found</h3>
          <p>
            Create your first lesson inside a learning module.
          </p>

          <Link to="/lessons/create" className="primary-button">
            <FiPlus /> Create Lesson
          </Link>
        </div>
      ) : (
        <div className="management-table-wrapper">
          <table className="management-table">
            <thead>
              <tr>
                <th>Order</th>
                <th>Lesson</th>
                <th>Module</th>
                <th>Duration</th>
                <th>Status</th>
                <th>Preview</th>
                <th>Video Preview</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredLessons.map((lesson) => (
                <tr key={lesson.id}>
                  <td>
                    <span className="module-order">
                      {lesson.order}
                    </span>
                  </td>

                  <td>
                    <div className="table-title">
                      <strong>{lesson.title}</strong>
                      <small>
                        {lesson.description || 'No description'}
                      </small>
                    </div>
                  </td>

                  <td>
                    {lesson.module?.title || 'Unknown Module'}
                  </td>

                  <td>
                    {formatDuration(lesson.durationSeconds)}
                  </td>

                  <td>
                    <span
                      className={`status-badge ${
                        lesson.isPublished ? 'published' : 'draft'
                      }`}
                    >
                      {lesson.isPublished ? 'Published' : 'Draft'}
                    </span>
                  </td>

                  <td>
                    {lesson.isPreview ? 'Yes' : 'No'}
                  </td>

                  {/* Video Preview */}
                  <td>
                    <LessonVideoPreview
                      videoUrl={lesson.videoUrl}
                      title={lesson.title}
                    />
                  </td>

                  {/* Actions */}
                  <td>
                    <div className="table-actions">
                      <Link
                        to={`/lessons/${lesson.id}/edit`}
                        className="icon-button edit-button"
                        title="Edit lesson and manage video"
                      >
                        <FiEdit />
                      </Link>

                      <button
                        type="button"
                        className="icon-button delete-button"
                        title="Delete lesson"
                        onClick={() => handleDelete(lesson.id)}
                      >
                        <FiTrash2 />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default Lessons;
