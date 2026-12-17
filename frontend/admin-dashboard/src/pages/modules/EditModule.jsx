
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import ModuleForm from '../../components/modules/ModuleForm';
import moduleService from '../../services/moduleService';

function EditModule() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [moduleData, setModuleData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadModule = async () => {
      try {
        setLoading(true);
        const response = await moduleService.getModuleById(id);
        setModuleData(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message || 'Unable to load module.'
        );
      } finally {
        setLoading(false);
      }
    };

    loadModule();
  }, [id]);

  const handleUpdateModule = async (updatedData) => {
    setSubmitting(true);

    try {
      await moduleService.updateModule(id, updatedData);
      alert('Module updated successfully!');
      navigate('/modules');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="management-page">Loading module...</div>;
  }

  if (error || !moduleData) {
    return (
      <section className="management-page">
        <div className="form-error">
          {error || 'Module not found.'}
        </div>
        <Link to="/modules" className="secondary-button">
          Back to Modules
        </Link>
      </section>
    );
  }

  return (
    <section className="management-page">
      <div className="management-heading">
        <div>
          <span className="page-eyebrow">ACADEMY MANAGEMENT</span>
          <h1>Edit Module</h1>
          <p>Update module information and publishing status.</p>
        </div>

        <Link to="/modules" className="secondary-button">
          <FiArrowLeft /> Back to Modules
        </Link>
      </div>

      <div className="form-card">
        <ModuleForm
          initialData={moduleData}
          onSubmit={handleUpdateModule}
          submitting={submitting}
          submitLabel="Update Module"
        />
      </div>
    </section>
  );
}

export default EditModule;
