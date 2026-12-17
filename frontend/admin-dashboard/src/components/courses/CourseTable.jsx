
import { Link } from 'react-router-dom';

function CourseTable({ courses, onDelete, deletingId }) {
  if (!courses.length) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📚</div>
        <h3>No Courses Found</h3>
        <p>Create your first course to get started.</p>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="course-table">
        <thead>
          <tr>
            <th>Course</th>
            <th>Level</th>
            <th>Price</th>
            <th>Status</th>
            <th>Duration</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {courses.map((course) => (
            <tr key={course.id}>
              <td>
                <div className="course-table-info">
                  {course.thumbnail ? (
                    <img
                      src={course.thumbnail}
                      alt=""
                      className="course-thumbnail"
                    />
                  ) : (
                    <div className="course-thumbnail-placeholder">
                      📘
                    </div>
                  )}

                  <div>
                    <strong>{course.title}</strong>
                    <small>{course.slug}</small>
                  </div>
                </div>
              </td>

              <td>
                <span className="level-badge">
                  {course.level}
                </span>
              </td>

              <td>
                {Number(course.price || 0).toFixed(2)}
              </td>

              <td>
                <span className={`status-pill ${course.status}`}>
                  {course.status}
                </span>
              </td>

              <td>{course.durationHours || 0} hours</td>

              <td>
                <div className="table-actions">
                  <Link
                    className="edit-action"
                    to={`/courses/${course.id}/edit`}
                  >
                    Edit
                  </Link>

                  <button
                    type="button"
                    className="delete-action"
                    disabled={deletingId === course.id}
                    onClick={() => onDelete(course)}
                  >
                    {deletingId === course.id
                      ? 'Deleting...'
                      : 'Delete'}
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

export default CourseTable;
