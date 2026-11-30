import { useState, useEffect } from "react";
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

function CategoryManagement() {
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  const [categories, setCategories] = useState([]);

  const loadCategories = async () => {
    try {
      const response =
        await getCategories();

      setCategories(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!category.trim()) {
      Swal.fire({
        icon: "warning",
        title: "Enter Category Name",
      });

      return;
    }

    try {
      if (editId) {
        await updateCategory(
          editId,
          {
            name: category,
          }
        );

        Swal.fire({
          icon: "success",
          title: "Category Updated",
        });

        setEditId(null);
      } else {
        await createCategory({
          name: category,
        });

        Swal.fire({
          icon: "success",
          title: "Category Added",
        });
      }

      setCategory("");

      loadCategories();
    } catch (error) {
      console.error(error);

      Swal.fire({
        icon: "error",
        title: "Operation Failed",
      });
    }
  };

  const editCategoryItem = (
    categoryObj
  ) => {
    setCategory(categoryObj.name);

    setEditId(categoryObj.id);
  };

  const cancelEdit = () => {
    setEditId(null);

    setCategory("");
  };

  const deleteCategoryItem = async (
    id
  ) => {
    const result =
      await Swal.fire({
        title: "Delete Category?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor:
          "#dc3545",
      });

    if (result.isConfirmed) {
      try {
        await deleteCategory(id);

        Swal.fire({
          icon: "success",
          title: "Category Deleted",
        });

        loadCategories();
      } catch (error) {
        console.error(error);
      }
    }
  };

  const filteredCategories =
    categories.filter((item) =>
      item.name
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  return (
    <>
      <Navbar />

      <div className="admin-layout">

        <AdminSidebar />

        <div
          className="category-content"
        >
          <div className="header-section">

            <h1 className="page-title">
              📂 Category Management
            </h1>

            <div className="stats-card">

              <span>
                Total Categories
              </span>

              <h3>
                {
                  categories.length
                }
              </h3>

            </div>

          </div>

          {/* Form */}

          <div className="custom-card">

            <h4>
              {editId
                ? "Update Category"
                : "Add New Category"}
            </h4>

            <form
              onSubmit={
                handleSubmit
              }
              className="category-form"
            >

              <input
                type="text"
                className="form-control"
                placeholder="Enter Category Name"
                value={category}
                onChange={(e) =>
                  setCategory(
                    e.target.value
                  )
                }
              />

              <button
                type="submit"
                className="btn btn-success"
              >
                {editId
                  ? "Update"
                  : "Add"}
              </button>

              {editId && (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={
                    cancelEdit
                  }
                >
                  Cancel
                </button>
              )}

            </form>

          </div>

          {/* Search */}

          <div className="custom-card">

            <input
              type="text"
              className="form-control"
              placeholder="🔍 Search Category..."
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }
            />

          </div>

          {/* Table */}

          <div className="custom-card">

            <div className="table-responsive">

              <table className="table align-middle">

                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>

                  {filteredCategories.length ===
                  0 ? (
                    <tr>
                      <td
                        colSpan="4"
                        className="text-center"
                      >
                        No Categories Found
                      </td>
                    </tr>
                  ) : (
                    filteredCategories.map(
                      (
                        item
                      ) => (
                        <tr
                          key={
                            item.id
                          }
                        >
                          <td>
                            {
                              item.id
                            }
                          </td>

                          <td>
                            {
                              item.name
                            }
                          </td>

                          <td>

                            <span className="badge bg-success">
                              Active
                            </span>

                          </td>

                          <td>

                            <button
                              className="btn btn-primary btn-sm me-2"
                              onClick={() =>
                                editCategoryItem(
                                  item
                                )
                              }
                            >
                              Edit
                            </button>

                            <button
                              className="btn btn-danger btn-sm"
                              onClick={() =>
                                deleteCategoryItem(
                                  item.id
                                )
                              }
                            >
                              Delete
                            </button>

                          </td>

                        </tr>
                      )
                    )
                  )}

                </tbody>

              </table>

            </div>

          </div>

        </div>

      </div>
    </>
  );
}

export default CategoryManagement;