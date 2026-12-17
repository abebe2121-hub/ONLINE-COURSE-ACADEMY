
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import ModuleForm from '../../components/modules/ModuleForm';
import moduleService from '../../services/moduleService';

function CreateModule() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const handleCreateModule = async (moduleData) => {
    setSubmitting(true);

    try {
      await moduleService.createModule(moduleData);
      alert('Module created successfully!');
      navigate('/modules');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="management-page">
      <div className="management-heading">
        <div>
          <span className="page-eyebrow">ACADEMY MANAGEMENT</span>
          <h1>Create Module</h1>
          <p>Add a new learning module to an existing course.</p>
        </div>

        <Link to="/modules" className="secondary-button">
          <FiArrowLeft /> Back to Modules
        </Link>
      </div>

      <div className="form-card">
        <ModuleForm
          onSubmit={handleCreateModule}
          submitting={submitting}
          submitLabel="Create Module"
        />
      </div>
    </section>
  );
}

export default CreateModule;
