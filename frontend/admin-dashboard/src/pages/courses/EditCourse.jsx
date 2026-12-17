
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';

import CourseForm from '../../components/courses/CourseForm';
import courseService from '../../services/courseService';
import Loading from '../../components/common/Loading';

function EditCourse() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCourse = async () => {
      setLoading(true);
      setError('');

      try {
        const response = await courseService.getCourseById(id);
        setCourse(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message || 'Unable to load this course.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCourse();
  }, [id]);

  const handleUpdate = async (courseData) => {
    setSubmitting(true);

    try {
      await courseService.updateCourse(id, courseData);

      navigate('/courses', {
        replace: true,
        state: { message: 'Course updated successfully.' },
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loading />;

  if (error) {
    return (
      <section className="management-page">
        <div className="form-error">{error}</div>
        <Link to="/courses" className="secondary-button">
          Back to Courses
        </Link>
      </section>
    );
  }

  return (
    <section className="management-page">
      <div className="management-heading">
        <div>
          <p className="eyebrow">COURSE MANAGEMENT</p>
          <h1>Edit Course</h1>
          <p>Update your course information and publication status.</p>
        </div>

        <Link to="/courses" className="secondary-button">
          Back to Courses
        </Link>
      </div>

      <div className="form-panel">
        <div className="form-panel-heading">
          <h2>{course.title}</h2>
          <p>Update the fields below and save your changes.</p>
        </div>

        <CourseForm
          initialData={course}
          onSubmit={handleUpdate}
          submitting={submitting}
          submitLabel="Save Changes"
        />
      </div>
    </section>
  );
}

export default EditCourse;
