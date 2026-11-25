import { useState } from "react";
import Swal from "sweetalert2";

import Navbar from "../Components/Navbar";
import AdminSidebar from "./AdminSidebar";

function CategoryManagement() {
  const [category, setCategory] = useState("");

  const [search, setSearch] = useState("");

  const [categories, setCategories] = useState(
    JSON.parse(localStorage.getItem("categories")) || [
      "Pizza",
      "Burger",
      "Pasta",
      "Drinks",
    ],
  );

  const [editIndex, setEditIndex] = useState(null);

  const saveCategories = (updatedCategories) => {
    setCategories(updatedCategories);

    localStorage.setItem("categories", JSON.stringify(updatedCategories));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!category.trim()) {
      Swal.fire({
        icon: "warning",
        title: "Category Name Required",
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
      const updatedCategories = [...categories, category];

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

  const filteredCategories = categories.filter((item) =>
    item.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <>
      <Navbar />

      <div className="d-flex">
        <AdminSidebar />

        <div className="container-fluid p-4">
          <h1 className="fw-bold mb-4">📂 Category Management</h1>

          {/* Add Category */}

          <div className="card shadow border-0 mb-4">
            <div className="card-body">
              <h4 className="mb-3">
                {editIndex !== null ? "Update Category" : "Add Category"}
              </h4>

              <form onSubmit={handleSubmit}>
                <div className="row">
                  <div className="col-md-8 mb-2">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter Category Name"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                    />
                  </div>

                  <div className="col-md-4 mb-2">
                    <button type="submit" className="btn btn-success w-100">
                      {editIndex !== null ? "Update Category" : "Add Category"}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>

          {/* Search */}

          <div className="card shadow border-0 mb-4">
            <div className="card-body">
              <input
                type="text"
                className="form-control"
                placeholder="🔍 Search Category..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          {/* Category List */}

          <div className="card shadow border-0">
            <div className="card-body">
              <h4 className="mb-3">Category List</h4>

              <div className="table-responsive">
                <table className="table table-bordered table-hover">
                  <thead className="table-dark">
                    <tr>
                      <th>ID</th>
                      <th>Category Name</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredCategories.map((item, index) => (
                      <tr key={index}>
                        <td>{index + 1}</td>

                        <td>{item}</td>

                        <td>
                          <button
                            className="btn btn-primary btn-sm me-2"
                            onClick={() =>
                              editCategory(categories.indexOf(item))
                            }
                          >
                            Edit
                          </button>

                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() =>
                              deleteCategory(categories.indexOf(item))
                            }
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default CategoryManagement;
