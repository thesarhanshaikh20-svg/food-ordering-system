
import { useEffect, useState } from "react";
import Swal from "sweetalert2";

import Navbar from "../Components/Navbar";
import AdminSidebar from "./AdminSidebar";

import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../Services/api";

import "../Styles/CategoryManagement.css";

const getList = (data) => {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.results)) return data.results;
  return [];
};

function CategoryManagement() {
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const loadCategories = async () => {
    try {
      setLoading(true);
      const data = await getCategories();
      setCategories(getList(data));
    } catch (error) {
      console.error("Category loading error:", error);

      Swal.fire({
        icon: "error",
        title: "Loading Failed",
        text: "Unable to load categories from database.",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const resetForm = () => {
    setCategory("");
    setEditId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const categoryName = category.trim();

    if (!categoryName) {
      Swal.fire({
        icon: "warning",
        title: "Category Name Required",
        text: "Please enter a category name.",
      });
      return;
    }

    const duplicate = categories.some(
      (item) =>
        item.name?.trim().toLowerCase() ===
          categoryName.toLowerCase() &&
        String(item.id) !== String(editId)
    );

    if (duplicate) {
      Swal.fire({
        icon: "warning",
        title: "Category Already Exists",
        text: "Please use a different category name.",
      });
      return;
    }

    try {
      setSaving(true);

      if (editId !== null) {
        await updateCategory(editId, {
          name: categoryName,
        });
      } else {
        await createCategory({
          name: categoryName,
          is_active: true,
        });
      }

      await loadCategories();

      Swal.fire({
        icon: "success",
        title: editId !== null
          ? "Category Updated!"
          : "Category Added!",
        text: "Category saved successfully in database.",
        timer: 1600,
        showConfirmButton: false,
      });

      resetForm();
      window.dispatchEvent(new Event("adminDataUpdated"));
    } catch (error) {
      console.error(
        "Category save error:",
        error.response?.data || error
      );

      Swal.fire({
        icon: "error",
        title: "Operation Failed",
        text: JSON.stringify(
          error.response?.data || "Unable to save category."
        ),
      });
    } finally {
      setSaving(false);
    }
  };

  const editCategoryItem = (item) => {
    setCategory(item.name || "");
    setEditId(item.id);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const cancelEdit = () => {
    resetForm();
  };

  const deleteCategoryItem = async (id) => {
    const result = await Swal.fire({
      title: "Delete Category?",
      text: "Deleting a category may also delete its related food items. Continue only if you intend to remove them.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc3545",
      cancelButtonColor: "#6c757d",
      confirmButtonText: "Yes, Delete",
      cancelButtonText: "Cancel",
    });

    if (!result.isConfirmed) return;

    try {
      await deleteCategory(id);

      if (String(editId) === String(id)) {
        resetForm();
      }

      await loadCategories();

      window.dispatchEvent(new Event("adminDataUpdated"));

      Swal.fire({
        icon: "success",
        title: "Category Deleted!",
        timer: 1500,
        showConfirmButton: false,
      });
    } catch (error) {
      console.error(
        "Category delete error:",
        error.response?.data || error
      );

      Swal.fire({
        icon: "error",
        title: "Delete Failed",
        text: JSON.stringify(
          error.response?.data || "Unable to delete category."
        ),
      });
    }
  };

  const filteredCategories = categories.filter((item) =>
    String(item.name || "")
      .toLowerCase()
      .includes(search.toLowerCase().trim())
  );

  return (
    <>
      <Navbar />

      <div className="admin-layout">
        <AdminSidebar />

        <main className="category-content">
          <div className="category-header-section">
            <div>
              <span className="category-page-label">
                FOODHUB ADMIN PANEL
              </span>

              <h1 className="category-page-title">
                Category Management
              </h1>

              <p>
                Organize and manage your food categories.
              </p>
            </div>

            <div className="category-stats-card">
              <span>Total Categories</span>
              <h3>{categories.length}</h3>
            </div>
          </div>

          <section className="category-custom-card">
            <div className="category-card-heading">
              <div className="category-heading-icon">
                {editId !== null ? "✏️" : "📂"}
              </div>

              <div>
                <h4>
                  {editId !== null
                    ? "Update Category"
                    : "Add New Category"}
                </h4>

                <p>
                  {editId !== null
                    ? "Change the selected category name."
                    : "Create a new category for your menu."}
                </p>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="category-form"
            >
              <input
                type="text"
                className="form-control category-input"
                placeholder="Enter category name..."
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                maxLength={100}
                disabled={saving}
                required
              />

              <button
                type="submit"
                className="category-submit-btn"
                disabled={saving}
              >
                {saving
                  ? "Please wait..."
                  : editId !== null
                    ? "Update Category"
                    : "+ Add Category"}
              </button>

              {editId !== null && (
                <button
                  type="button"
                  className="category-cancel-btn"
                  onClick={cancelEdit}
                  disabled={saving}
                >
                  Cancel
                </button>
              )}
            </form>
          </section>

          <section className="category-custom-card">
            <div className="category-list-heading">
              <div>
                <h4>All Categories</h4>
                <p>
                  Manage your existing food categories.
                </p>
              </div>

              <span className="category-count-badge">
                {filteredCategories.length} Results
              </span>
            </div>

            <div className="category-search-wrapper">
              <span>🔍</span>

              <input
                type="text"
                className="form-control category-search-input"
                placeholder="Search categories..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="table-responsive">
              <table className="table category-table align-middle">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Category Name</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan="4">
                        <div className="category-empty-state">
                          Loading categories...
                        </div>
                      </td>
                    </tr>
                  ) : filteredCategories.length === 0 ? (
                    <tr>
                      <td colSpan="4">
                        <div className="category-empty-state">
                          <span>📦</span>

                          <h5>
                            {search
                              ? "No Matching Categories"
                              : "No Categories Yet"}
                          </h5>

                          <p>
                            {search
                              ? "Try searching with another name."
                              : "Add your first category using the form above."}
                          </p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    filteredCategories.map((item) => (
                      <tr key={item.id}>
                        <td>
                          <span className="category-id">
                            #{item.id}
                          </span>
                        </td>

                        <td>
                          <div className="category-name-cell">
                            <span className="category-row-icon">
                              📂
                            </span>

                            <strong>{item.name}</strong>
                          </div>
                        </td>

                        <td>
                          <span className="category-active-badge">
                            {item.is_active === false
                              ? "Inactive"
                              : "Active"}
                          </span>
                        </td>

                        <td>
                          <div className="category-actions">
                            <button
                              type="button"
                              className="category-edit-btn"
                              onClick={() => editCategoryItem(item)}
                            >
                              ✏️ Edit
                            </button>

                            <button
                              type="button"
                              className="category-delete-btn"
                              onClick={() => deleteCategoryItem(item.id)}
                            >
                              🗑️ Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}

export default CategoryManagement;
