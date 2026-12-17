
import { Link } from 'react-router-dom';
import {
  FiEdit,
  FiTrash2,
  FiBookOpen,
  FiLayers,
} from 'react-icons/fi';

function ModuleTable({ modules, onDelete, onTogglePublish }) {
  if (!modules.length) {
    return (
      <div className="module-empty-state">
        <FiLayers size={42} />
        <h3>No modules found</h3>
        <p>Create your first learning phase to organize your course.</p>
        <Link to="/modules/create" className="primary-button">
          Create First Module
        </Link>
      </div>
    );
  }

  return (
    <div className="table-container">
      <table className="management-table module-table">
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
          {modules.map((module) => (
            <tr key={module.id}>
              <td>
                <span className="module-order">
                  {String(module.order).padStart(2, '0')}
                </span>
              </td>

              <td>
                <div className="module-title-cell">
                  <span className="module-icon">
                    <FiBookOpen />
                  </span>

                  <div>
                    <strong>{module.title}</strong>
                    <small>
                      {module.description
                        ? `${module.description.slice(0, 65)}${module.description.length > 65 ? '...' : ''}`
                        : 'No description'}
                    </small>
                  </div>
                </div>
              </td>

              <td>{module.course?.title || `Course #${module.courseId}`}</td>

              <td>
                <span className="module-lesson-count">
                  {module.lessons?.length || 0} lessons
                </span>
              </td>

              <td>
                <button
                  type="button"
                  className={`status-toggle ${module.isPublished ? 'active' : 'inactive'}`}
                  onClick={() => onTogglePublish(module)}
                  title="Change publication status"
                >
                  {module.isPublished ? 'Published' : 'Draft'}
                </button>
              </td>

              <td>
                <div className="module-actions">
                  <Link
                    to={`/modules/${module.id}/edit`}
                    className="module-action edit"
                    title="Edit module"
                  >
                    <FiEdit />
                  </Link>

                  <button
                    type="button"
                    className="module-action delete"
                    title="Delete module"
                    onClick={() => onDelete(module.id)}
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
  );
}

export default ModuleTable;
