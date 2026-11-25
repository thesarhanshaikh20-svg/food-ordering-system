import { useState } from "react";
import Swal from "sweetalert2";

import Navbar from "../Components/Navbar";
import AdminSidebar from "./AdminSidebar";

function FoodManagement() {
  const categories = JSON.parse(localStorage.getItem("categories")) || [];

  const [foodName, setFoodName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [search, setSearch] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  const [foods, setFoods] = useState(
    JSON.parse(localStorage.getItem("foods")) || [],
  );

  const saveFoods = (updatedFoods) => {
    setFoods(updatedFoods);

    localStorage.setItem("foods", JSON.stringify(updatedFoods));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!foodName || !category || !price) {
      Swal.fire({
        icon: "warning",
        title: "All Fields Required",
      });
      return;
    }

    const newFood = {
      name: foodName,
      category,
      price,
      image,
    };

    if (editIndex !== null) {
      const updatedFoods = [...foods];

      updatedFoods[editIndex] = newFood;

      saveFoods(updatedFoods);

      Swal.fire({
        icon: "success",
        title: "Food Updated",
      });

      setEditIndex(null);
    } else {
      saveFoods([...foods, newFood]);

      Swal.fire({
        icon: "success",
        title: "Food Added",
      });
    }

    setFoodName("");
    setCategory("");
    setPrice("");
    setImage("");
  };

  const editFood = (index) => {
    setFoodName(foods[index].name);
    setCategory(foods[index].category);
    setPrice(foods[index].price);
    setImage(foods[index].image);

    setEditIndex(index);
  };

  const deleteFood = (index) => {
    Swal.fire({
      title: "Delete Food?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc3545",
    }).then((result) => {
      if (result.isConfirmed) {
        const updatedFoods = [...foods];

        updatedFoods.splice(index, 1);

        saveFoods(updatedFoods);

        Swal.fire({
          icon: "success",
          title: "Food Deleted",
        });
      }
    });
  };

  const filteredFoods = foods.filter((food) =>
    food.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <>
      <Navbar />

      <div className="d-flex">
        <AdminSidebar />

        <div className="container-fluid p-4">
          <h1 className="fw-bold mb-4">🍔 Food Management</h1>

          {/* Add Food */}

          <div className="card shadow border-0 mb-4">
            <div className="card-body">
              <h4 className="mb-3">
                {editIndex !== null ? "Update Food" : "Add Food"}
              </h4>

              <form onSubmit={handleSubmit}>
                <div className="row">
                  <div className="col-md-3 mb-2">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Food Name"
                      value={foodName}
                      onChange={(e) => setFoodName(e.target.value)}
                    />
                  </div>

                  <div className="col-md-2 mb-2">
                    <select
                      className="form-select"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                    >
                      <option value="">Category</option>

                      {categories.map((cat, index) => (
                        <option key={index} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="col-md-2 mb-2">
                    <input
                      type="number"
                      className="form-control"
                      placeholder="Price"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                    />
                  </div>

                  <div className="col-md-3 mb-2">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Image URL"
                      value={image}
                      onChange={(e) => setImage(e.target.value)}
                    />
                  </div>

                  <div className="col-md-2 mb-2">
                    <button className="btn btn-success w-100" type="submit">
                      {editIndex !== null ? "Update" : "Add"}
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
                placeholder="🔍 Search Food..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          {/* Food List */}

          <div className="card shadow border-0">
            <div className="card-body">
              <h4 className="mb-3">Food List</h4>

              <div className="table-responsive">
                <table className="table table-bordered table-hover">
                  <thead className="table-dark">
                    <tr>
                      <th>ID</th>
                      <th>Image</th>
                      <th>Name</th>
                      <th>Category</th>
                      <th>Price</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredFoods.map((food, index) => (
                      <tr key={index}>
                        <td>{index + 1}</td>

                        <td>
                          <img
                            src={food.image || "https://via.placeholder.com/60"}
                            alt={food.name}
                            width="60"
                            height="60"
                            style={{
                              objectFit: "cover",
                            }}
                          />
                        </td>

                        <td>{food.name}</td>

                        <td>{food.category}</td>

                        <td>₹{food.price}</td>

                        <td>
                          <button
                            className="btn btn-primary btn-sm me-2"
                            onClick={() => editFood(index)}
                          >
                            Edit
                          </button>

                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => deleteFood(index)}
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

export default FoodManagement;
