import { useState, useEffect } from "react";
import Swal from "sweetalert2";

import Navbar from "../Components/Navbar";
import AdminSidebar from "./AdminSidebar";

import {
  getCategories,
  getFoods,
  createFood,
  updateFood,
  deleteFood,
} from "../Services/api";

import "../Styles/FoodManagement.css";

function FoodManagement() {
  const [categories, setCategories] = useState([]);
  const [foods, setFoods] = useState([]);

  const [foodName, setFoodName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");

  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  const loadCategories = async () => {
    try {
      const response =
        await getCategories();

      setCategories(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const loadFoods = async () => {
    try {
      const response =
        await getFoods();

      setFoods(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadCategories();
    loadFoods();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !foodName ||
      !category ||
      !price
    ) {
      Swal.fire({
        icon: "warning",
        title: "All Fields Required",
      });

      return;
    }

    const foodData = {
      name: foodName,
      category: Number(category),
      description:
        foodName + " Description",
      price,
      image,
      status: true,
    };

    try {
      if (editId) {
        await updateFood(
          editId,
          foodData
        );

        Swal.fire({
          icon: "success",
          title: "Food Updated",
        });

        setEditId(null);
      } else {
        await createFood(foodData);

        Swal.fire({
          icon: "success",
          title: "Food Added",
        });
      }

      setFoodName("");
      setCategory("");
      setPrice("");
      setImage("");

      loadFoods();
    } catch (error) {
      console.error(error);

      Swal.fire({
        icon: "error",
        title: "Operation Failed",
      });
    }
  };

  const editFoodItem = (food) => {
    setFoodName(food.name);
    setCategory(food.category);
    setPrice(food.price);
    setImage(food.image || "");

    setEditId(food.id);
  };

  const deleteFoodItem = async (
    id
  ) => {
    const result =
      await Swal.fire({
        title: "Delete Food?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor:
          "#dc3545",
      });

    if (result.isConfirmed) {
      try {
        await deleteFood(id);

        Swal.fire({
          icon: "success",
          title: "Food Deleted",
        });

        loadFoods();
      } catch (error) {
        console.error(error);
      }
    }
  };

  const filteredFoods =
    foods.filter((food) =>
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

          <div className="food-stats-card">
            <h2>{foods.length}</h2>
            <p>Total Food Items</p>
          </div>

          <div className="food-card-box">

            <h4>
              {editId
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
                      setFoodName(
                        e.target.value
                      )
                    }
                  />
                </div>

                <div className="col-lg-2 mb-3">

                  <select
                    className="form-select"
                    value={category}
                    onChange={(e) =>
                      setCategory(
                        e.target.value
                      )
                    }
                  >
                    <option value="">
                      Select Category
                    </option>

                    {categories.map(
                      (cat) => (
                        <option
                          key={cat.id}
                          value={cat.id}
                        >
                          {cat.name}
                        </option>
                      )
                    )}
                  </select>

                </div>

                <div className="col-lg-2 mb-3">

                  <input
                    type="number"
                    className="form-control"
                    placeholder="Price"
                    value={price}
                    onChange={(e) =>
                      setPrice(
                        e.target.value
                      )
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
                      setImage(
                        e.target.value
                      )
                    }
                  />

                </div>

                <div className="col-lg-2 mb-3">

                  <button
                    type="submit"
                    className="btn btn-success w-100"
                  >
                    {editId
                      ? "Update"
                      : "Add Food"}
                  </button>

                </div>

              </div>

            </form>

          </div>

          <div className="food-card-box">

            <input
              type="text"
              className="form-control"
              placeholder="🔍 Search Food..."
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }
            />

          </div>

          <div className="row">

            {filteredFoods.map(
              (food) => (
                <div
                  className="col-md-4 mb-4"
                  key={food.id}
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
                        objectFit:
                          "cover",
                      }}
                    />

                    <div className="card-body">

                      <h5>
                        {food.name}
                      </h5>

                      <p className="text-muted">
                        {
                          food.category_name
                        }
                      </p>

                      <h6 className="text-success">
                        ₹{food.price}
                      </h6>

                    </div>

                    <div className="card-footer bg-white border-0">

                      <button
                        className="btn btn-primary btn-sm me-2"
                        onClick={() =>
                          editFoodItem(
                            food
                          )
                        }
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() =>
                          deleteFoodItem(
                            food.id
                          )
                        }
                      >
                        Delete
                      </button>

                    </div>

                  </div>
                </div>
              )
            )}

          </div>

        </div>

      </div>
    </>
  );
}

export default FoodManagement;