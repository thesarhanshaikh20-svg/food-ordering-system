import { useState } from "react";
import Swal from "sweetalert2";

import Navbar from "../Components/Navbar";
import AdminSidebar from "./AdminSidebar";

import "../Styles/CategoryManagement.css";

function CategoryManagement() {
  const [category, setCategory] = useState("");

  const [search, setSearch] = useState("");

  const [editIndex, setEditIndex] = useState(null);

  const [categories, setCategories] = useState(
    JSON.parse(localStorage.getItem("categories")) || [
      "Pizza",
      "Burger",
      "Pasta",
      "Drinks",
    ]
  );

  const saveCategories = (updatedCategories) => {
    setCategories(updatedCategories);

    localStorage.setItem(
      "categories",
      JSON.stringify(updatedCategories)
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!category.trim()) {
      Swal.fire({
        icon: "warning",
        title: "Enter Category Name",
      });

      return;
    }

    if (editIndex !== null) {
      const updatedCategories = [...categories];

      updatedCategories[editIndex] = category;

      saveCategories(updatedCategories);

      Swal.fire({
        icon: "success",
        title: "Category Updated",
      });

      setEditIndex(null);
    } else {
      const updatedCategories = [
        ...categories,
        category,
      ];

      saveCategories(updatedCategories);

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

  const deleteCategory = (index) => {
    Swal.fire({
      title: "Delete Category?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc3545",
      confirmButtonText: "Delete",
    }).then((result) => {
      if (result.isConfirmed) {
        const updatedCategories = [...categories];

        updatedCategories.splice(index, 1);

        saveCategories(updatedCategories);

        Swal.fire({
          icon: "success",
          title: "Category Deleted",
        });
      }
    });
  };

  const filteredCategories = categories.filter(
    (item) =>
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

          <h1 className="page-title">
            📂 Category Management
          </h1>

          <div className="category-card">
            <h4>
              {editIndex !== null
                ? "Update Category"
                : "Add Category"}
            </h4>

            <form onSubmit={handleSubmit}>
              <div className="row">

                <div className="col-md-8 mb-3">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter Category Name"
                    value={category}
                    onChange={(e) =>
                      setCategory(e.target.value)
                    }
                  />
                </div>

                <div className="col-md-4 mb-3">
                  <button
                    type="submit"
                    className="btn btn-success w-100"
                  >
                    {editIndex !== null
                      ? "Update"
                      : "Add Category"}
                  </button>
                </div>

              </div>
            </form>
          </div>

          <div className="category-card">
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

          <div className="category-card">
            <h4>Category List</h4>

            <div className="table-responsive">

              <table className="table table-hover">

                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Category</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredCategories.map(
                    (item, index) => (
                      <tr key={index}>
                        <td>{index + 1}</td>

                        <td>{item}</td>

                        <td>
                          <button
                            className="btn btn-primary btn-sm me-2"
                            onClick={() =>
                              editCategory(
                                categories.indexOf(item)
                              )
                            }
                          >
                            Edit
                          </button>

                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() =>
                              deleteCategory(
                                categories.indexOf(item)
                              )
                            }
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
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