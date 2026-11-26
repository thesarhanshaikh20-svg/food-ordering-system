import { useState } from "react";
import Swal from "sweetalert2";

import Navbar from "../Components/Navbar";
import AdminSidebar from "./AdminSidebar";

import "../Styles/FoodManagement.css";

function FoodManagement() {
  const categories =
    JSON.parse(localStorage.getItem("categories")) || [];

  const [foodName, setFoodName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [search, setSearch] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  const [foods, setFoods] = useState(
    JSON.parse(localStorage.getItem("foods")) || []
  );

  const saveFoods = (updatedFoods) => {
    setFoods(updatedFoods);

    localStorage.setItem(
      "foods",
      JSON.stringify(updatedFoods)
    );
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
        title: "Food Updated Successfully",
      });

      setEditIndex(null);
    } else {
      saveFoods([...foods, newFood]);

      Swal.fire({
        icon: "success",
        title: "Food Added Successfully",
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
      confirmButtonText: "Delete",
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
    food.name
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar />

      <div className="admin-layout">
        <AdminSidebar />

        <div className="food-content">

          <h1 className="page-title">
            🍔 Food Management
          </h1>

          {/* Statistics */}

          <div className="food-stats-card">
            <h2>{foods.length}</h2>
            <p>Total Food Items</p>
          </div>

          {/* Form */}

          <div className="food-card-box">

            <h4>
              {editIndex !== null
                ? "Update Food"
                : "Add New Food"}
            </h4>

            <form onSubmit={handleSubmit}>

              <div className="row">

                <div className="col-lg-3 mb-3">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Food Name"
                    value={foodName}
                    onChange={(e) =>
                      setFoodName(e.target.value)
                    }
                  />
                </div>

                <div className="col-lg-2 mb-3">
                  <select
                    className="form-select"
                    value={category}
                    onChange={(e) =>
                      setCategory(e.target.value)
                    }
                  >
                    <option value="">
                      Select Category
                    </option>

                    {categories.map((cat, index) => (
                      <option
                        key={index}
                        value={cat}
                      >
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="col-lg-2 mb-3">
                  <input
                    type="number"
                    className="form-control"
                    placeholder="Price"
                    value={price}
                    onChange={(e) =>
                      setPrice(e.target.value)
                    }
                  />
                </div>

                <div className="col-lg-3 mb-3">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Image URL"
                    value={image}
                    onChange={(e) =>
                      setImage(e.target.value)
                    }
                  />
                </div>

                <div className="col-lg-2 mb-3">
                  <button
                    type="submit"
                    className="btn btn-success w-100"
                  >
                    {editIndex !== null
                      ? "Update"
                      : "Add Food"}
                  </button>
                </div>

              </div>

            </form>

            {image && (
              <div className="mt-3">
                <img
                  src={image}
                  alt="Preview"
                  style={{
                    height: "150px",
                    borderRadius: "10px",
                  }}
                />
              </div>
            )}

          </div>

          {/* Search */}

          <div className="food-card-box">
            <input
              type="text"
              className="form-control"
              placeholder="🔍 Search Food..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />
          </div>

          {/* Food Cards */}

          <div className="row">

            {filteredFoods.map((food, index) => (
              <div
                className="col-md-4 mb-4"
                key={index}
              >
                <div className="card shadow h-100 border-0">

                  <img
                    src={
                      food.image ||
                      "https://via.placeholder.com/400x250"
                    }
                    alt={food.name}
                    className="card-img-top"
                    style={{
                      height: "220px",
                      objectFit: "cover",
                    }}
                  />

                  <div className="card-body">

                    <h5>
                      {food.name}
                    </h5>

                    <p className="text-muted">
                      {food.category}
                    </p>

                    <h6 className="text-success">
                      ₹{food.price}
                    </h6>

                  </div>

                  <div className="card-footer bg-white border-0">

                    <button
                      className="btn btn-primary btn-sm me-2"
                      onClick={() =>
                        editFood(index)
                      }
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() =>
                        deleteFood(index)
                      }
                    >
                      Delete
                    </button>

                  </div>

                </div>
              </div>
            ))}

          </div>

        </div>

      </div>
    </>
  );
}

export default FoodManagement;