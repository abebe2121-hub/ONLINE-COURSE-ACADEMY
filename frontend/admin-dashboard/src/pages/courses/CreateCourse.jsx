
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import CourseForm from '../../components/courses/CourseForm';
import courseService from '../../services/courseService';

function CreateCourse() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const handleCreate = async (courseData) => {
    setSubmitting(true);

    try {
      await courseService.createCourse(courseData);
      navigate('/courses', {
        replace: true,
        state: { message: 'Course created successfully.' },
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="management-page">
      <div className="management-heading">
        <div>
          <p className="eyebrow">COURSE MANAGEMENT</p>
          <h1>Create New Course</h1>
          <p>Add a new course to Online Course Academy.</p>
        </div>

        <Link to="/courses" className="secondary-button">
          Back to Courses
        </Link>
      </div>

      <div className="form-panel">
        <div className="form-panel-heading">
          <h2>Course Information</h2>
          <p>
            Fields marked with * are required. Select an existing
            active category ID.
          </p>
        </div>

        <CourseForm
          onSubmit={handleCreate}
          submitting={submitting}
          submitLabel="Create Course"
        />
      </div>
    </section>
  );
}

export default CreateCourse;
