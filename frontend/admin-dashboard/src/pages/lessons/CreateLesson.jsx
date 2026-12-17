
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import LessonForm from '../../components/lessons/LessonForm';
import lessonService from '../../services/lessonService';

function CreateLesson() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const handleCreateLesson = async (lessonData) => {
    setSubmitting(true);

    try {
      await lessonService.createLesson(lessonData);
      alert('Lesson created successfully! You can now upload its video.');
      navigate('/lessons');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="management-page">
      <div className="management-heading">
        <div>
          <span className="page-eyebrow">ACADEMY MANAGEMENT</span>
          <h1>Create Lesson</h1>
          <p>Add a lesson to one of your learning modules.</p>
        </div>

        <Link to="/lessons" className="secondary-button">
          <FiArrowLeft /> Back to Lessons
        </Link>
      </div>

      <div className="form-card">
        <LessonForm
          onSubmit={handleCreateLesson}
          submitting={submitting}
          submitLabel="Create Lesson"
        />
      </div>
    </section>
  );
}

export default CreateLesson;
