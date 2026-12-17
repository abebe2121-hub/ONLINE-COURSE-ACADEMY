
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import CategoryForm from '../../components/categories/CategoryForm';
import categoryService from '../../services/categoryService';

function CreateCategory() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const handleCreateCategory = async (categoryData) => {
    try {
      setSubmitting(true);

      await categoryService.createCategory(categoryData);

      alert('Category created successfully!');
      navigate('/categories');
    } catch (error) {
      throw error;
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="management-page">
      <div className="management-heading">
        <div>
          <span className="page-eyebrow">ACADEMY MANAGEMENT</span>
          <h1>Create Category</h1>
          <p>Add a new category to organize your courses.</p>
        </div>

        <Link to="/categories" className="secondary-button">
          <FiArrowLeft /> Back to Categories
        </Link>
      </div>

      <div className="form-card">
        <CategoryForm
          onSubmit={handleCreateCategory}
          submitting={submitting}
          submitLabel="Create Category"
        />
      </div>
    </section>
  );
}

export default CreateCategory;
