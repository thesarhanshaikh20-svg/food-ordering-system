import { useState, useEffect } from "react";
import Swal from "sweetalert2";

import Navbar from "../Components/Navbar";
import AdminSidebar from "./AdminSidebar";

import "../Styles/CategoryManagement.css";

function CategoryManagement() {
  const defaultCategories = [
    "Pizza",
    "Burger",
    "Pasta",
    "Drinks",
  ];

  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  const [categories, setCategories] = useState(
    JSON.parse(localStorage.getItem("categories")) ||
      defaultCategories
  );

  useEffect(() => {
    localStorage.setItem(
      "categories",
      JSON.stringify(categories)
    );
  }, [categories]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const categoryName = category.trim();

    if (!categoryName) {
      Swal.fire({
        icon: "warning",
        title: "Enter Category Name",
      });
      return;
    }

    const exists = categories.some(
      (item, index) =>
        item.toLowerCase() ===
          categoryName.toLowerCase() &&
        index !== editIndex
    );

    if (exists) {
      Swal.fire({
        icon: "error",
        title: "Category Already Exists",
      });
      return;
    }

    if (editIndex !== null) {
      const updated = [...categories];

      updated[editIndex] = categoryName;

      setCategories(updated);

      Swal.fire({
        icon: "success",
        title: "Category Updated",
      });

      setEditIndex(null);
    } else {
      setCategories([
        ...categories,
        categoryName,
      ]);

      Swal.fire({
        icon: "success",
        title: "Category Added",
      });
    }

    setCategory("");
  };

  const editCategory = (index) => {
    setCategory(categories[index]);
    setEditIndex(index);
  };

  const cancelEdit = () => {
    setEditIndex(null);
    setCategory("");
  };

  const deleteCategory = (index) => {
    Swal.fire({
      title: "Delete Category?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc3545",
    }).then((result) => {
      if (result.isConfirmed) {
        const updated = categories.filter(
          (_, i) => i !== index
        );

        setCategories(updated);

        Swal.fire({
          icon: "success",
          title: "Category Deleted",
        });
      }
    });
  };

  const filteredCategories =
    categories.filter((item) =>
      item
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  return (
    <>
      <Navbar />

      <div className="admin-layout">
        <AdminSidebar />

        <div className="category-content">

          <div className="header-section">
            <h1 className="page-title">
              📂 Category Management
            </h1>

            <div className="stats-card">
              <span>Total Categories</span>
              <h3>{categories.length}</h3>
            </div>
          </div>

          <div className="custom-card">

            <h4>
              {editIndex !== null
                ? "Update Category"
                : "Add New Category"}
            </h4>

            <form
              onSubmit={handleSubmit}
              className="category-form"
            >
              <input
                type="text"
                className="form-control"
                placeholder="Enter Category Name"
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value)
                }
              />

              <button
                type="submit"
                className="btn btn-success"
              >
                {editIndex !== null
                  ? "Update"
                  : "Add"}
              </button>

              {editIndex !== null && (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={cancelEdit}
                >
                  Cancel
                </button>
              )}
            </form>

          </div>

          <div className="custom-card">
            <input
              type="text"
              className="form-control"
              placeholder="🔍 Search Category..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />
          </div>

          <div className="custom-card">

            <div className="table-responsive">

              <table className="table align-middle">

                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Category Name</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>

                  {filteredCategories.length === 0 ? (
                    <tr>
                      <td
                        colSpan="4"
                        className="text-center py-4"
                      >
                        No Category Found
                      </td>
                    </tr>
                  ) : (
                    filteredCategories.map(
                      (item, index) => {
                        const realIndex =
                          categories.indexOf(item);

                        return (
                          <tr key={index}>
                            <td>
                              {index + 1}
                            </td>

                            <td>{item}</td>

                            <td>
                              <span className="badge bg-success">
                                Active
                              </span>
                            </td>

                            <td>
                              <button
                                className="btn btn-primary btn-sm me-2"
                                onClick={() =>
                                  editCategory(
                                    realIndex
                                  )
                                }
                              >
                                ✏ Edit
                              </button>

                              <button
                                className="btn btn-danger btn-sm"
                                onClick={() =>
                                  deleteCategory(
                                    realIndex
                                  )
                                }
                              >
                                🗑 Delete
                              </button>
                            </td>
                          </tr>
                        );
                      }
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
