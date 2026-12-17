
import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiPlus,
  FiSearch,
  FiTrash2,
  FiRefreshCw,
} from 'react-icons/fi';

import categoryService from '../../services/categoryService';
import Loading from '../../components/common/Loading';

function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const loadCategories = useCallback(async () => {
    try {
      setLoading(true);
      setError('');

      const response = await categoryService.getAllCategories({
        page,
        limit: 10,
        search,
      });

      const result = response.data;

      setCategories(result.categories || []);
      setTotalPages(result.totalPages || 1);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to load categories.'
      );
    } finally {
      setLoading(false);
    }
  }, [page, search]);

  useEffect(() => {
    loadCategories();
  }, [loadCategories]);

  const handleDelete = async (category) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${category.name}"?`
    );

    if (!confirmed) return;

    try {
      await categoryService.deleteCategory(category.id);
      await loadCategories();
    } catch (err) {
      alert(
        err.response?.data?.message ||
        'Unable to delete this category.'
      );
    }
  };

  const handleToggleStatus = async (category) => {
    try {
      await categoryService.updateCategory(category.id, {
        isActive: !category.isActive,
      });

      await loadCategories();
    } catch (err) {
      alert(
        err.response?.data?.message ||
        'Unable to update category status.'
      );
    }
  };

  return (
    <section className="management-page">
      <div className="management-heading">
        <div>
          <span className="page-eyebrow">ACADEMY MANAGEMENT</span>
          <h1>Categories</h1>
          <p>Organize and manage your course categories.</p>
        </div>

        <Link to="/categories/create" className="primary-button">
          <FiPlus /> Create Category
        </Link>
      </div>

      <div className="management-toolbar">
        <div className="search-box">
          <FiSearch />
          <input
            type="search"
            value={search}
            placeholder="Search categories..."
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(1);
            }}
          />
        </div>

        <button
          type="button"
          className="secondary-button"
          onClick={loadCategories}
        >
          <FiRefreshCw /> Refresh
        </button>
      </div>

      {error && <div className="form-error">{error}</div>}

      {loading ? (
        <Loading message="Loading categories..." />
      ) : categories.length === 0 ? (
        <div className="empty-state">
          <h3>No categories found</h3>
          <p>Create your first category to organize your courses.</p>
          <Link to="/categories/create" className="primary-button">
            <FiPlus /> Create Category
          </Link>
        </div>
      ) : (
        <>
          <div className="management-table-wrapper">
            <table className="management-table">
              <thead>
                <tr>
                  <th>Category</th>
                  <th>Description</th>
                  <th>Status</th>
                  <th>Created</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {categories.map((category) => (
                  <tr key={category.id}>
                    <td>
                      <div className="category-name-cell">
                        {category.image ? (
                          <img
                            src={category.image}
                            alt=""
                            className="category-thumbnail"
                          />
                        ) : (
                          <div className="category-thumbnail-placeholder">
                            {category.name?.charAt(0).toUpperCase()}
                          </div>
                        )}

                        <div>
                          <strong>{category.name}</strong>
                          <small>{category.slug}</small>
                        </div>
                      </div>
                    </td>

                    <td>
                      {category.description || 'No description'}
                    </td>

                    <td>
                      <button
                        type="button"
                        className={`status-badge ${
                          category.isActive
                            ? 'status-published'
                            : 'status-archived'
                        }`}
                        onClick={() => handleToggleStatus(category)}
                      >
                        {category.isActive ? 'Active' : 'Inactive'}
                      </button>
                    </td>

                    <td>
                      {category.createdAt
                        ? new Date(category.createdAt).toLocaleDateString()
                        : '—'}
                    </td>

                    <td>
                      <button
                        type="button"
                        className="icon-button delete-button"
                        title="Delete category"
                        onClick={() => handleDelete(category)}
                      >
                        <FiTrash2 />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pagination">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((current) => current - 1)}
            >
              Previous
            </button>

            <span>Page {page} of {totalPages}</span>

            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => setPage((current) => current + 1)}
            >
              Next
            </button>
          </div>
        </>
      )}
    </section>
  );
}

export default Categories;
