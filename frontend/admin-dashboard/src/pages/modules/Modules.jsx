
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiPlus,
  FiEdit,
  FiTrash2,
  FiBookOpen,
  FiRefreshCw,
} from 'react-icons/fi';
import moduleService from '../../services/moduleService';

function Modules() {
  const [modules, setModules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');

  const loadModules = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await moduleService.getAllModules();
      setModules(response.data || []);
    } catch (err) {
      setError(
        err.response?.data?.message || 'Unable to load modules.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadModules();
  }, []);

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this module?'
    );

    if (!confirmed) return;

    try {
      await moduleService.deleteModule(id);
      alert('Module deleted successfully!');
      await loadModules();
    } catch (err) {
      alert(
        err.response?.data?.message || 'Unable to delete module.'
      );
    }
  };

  const filteredModules = modules.filter((module) => {
    if (filter === 'published') return module.isPublished;
    if (filter === 'draft') return !module.isPublished;
    return true;
  });

  return (
    <section className="management-page">
      <div className="management-heading">
        <div>
          <span className="page-eyebrow">ACADEMY MANAGEMENT</span>
          <h1>Modules</h1>
          <p>Organize and manage learning modules inside your courses.</p>
        </div>

        <Link to="/modules/create" className="primary-button">
          <FiPlus /> Create Module
        </Link>
      </div>

      <div className="management-toolbar">
        <div>
          <strong>{modules.length}</strong> Total Modules
        </div>

        <div className="toolbar-actions">
          <select
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
          >
            <option value="all">All Modules</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>

          <button
            type="button"
            className="secondary-button"
            onClick={loadModules}
          >
            <FiRefreshCw /> Refresh
          </button>
        </div>
      </div>

      {error && <div className="form-error">{error}</div>}

      {loading ? (
        <div className="empty-state">Loading modules...</div>
      ) : filteredModules.length === 0 ? (
        <div className="empty-state">
          <FiBookOpen size={38} />
          <h3>No Modules Found</h3>
          <p>Create your first module to organize course lessons.</p>
          <Link to="/modules/create" className="primary-button">
            <FiPlus /> Create Module
          </Link>
        </div>
      ) : (
        <div className="management-table-wrapper">
          <table className="management-table">
            <thead>
              <tr>
                <th>Order</th>
                <th>Module</th>
                <th>Course</th>
                <th>Lessons</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredModules.map((module) => (
                <tr key={module.id}>
                  <td>
                    <span className="module-order">
                      {module.order}
                    </span>
                  </td>

                  <td>
                    <div className="table-title">
                      <strong>{module.title}</strong>
                      <small>
                        {module.description || 'No description'}
                      </small>
                    </div>
                  </td>

                  <td>
                    {module.course?.title || 'Unknown Course'}
                  </td>

                  <td>{module.lessons?.length || 0}</td>

                  <td>
                    <span
                      className={`status-badge ${
                        module.isPublished ? 'published' : 'draft'
                      }`}
                    >
                      {module.isPublished ? 'Published' : 'Draft'}
                    </span>
                  </td>

                  <td>
                    <div className="table-actions">
                      <Link
                        to={`/modules/${module.id}/edit`}
                        className="icon-button edit-button"
                        title="Edit module"
                      >
                        <FiEdit />
                      </Link>

                      <button
                        type="button"
                        className="icon-button delete-button"
                        title="Delete module"
                        onClick={() => handleDelete(module.id)}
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

export default Modules;
