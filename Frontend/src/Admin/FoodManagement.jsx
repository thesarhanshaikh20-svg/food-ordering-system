
import { useEffect, useState } from "react";
import Swal from "sweetalert2";

import Navbar from "../Components/Navbar";
import AdminSidebar from "./AdminSidebar";

import {
  getFoods,
  getCategories,
  createFood,
  updateFood,
  deleteFood,
} from "../Services/api";

import "../Styles/FoodManagement.css";

const PLACEHOLDER_IMAGE =
  "https://placehold.co/600x400?text=FoodHub";

const getList = (data) => {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.results)) return data.results;
  return [];
};

function FoodManagement() {
  const [categories, setCategories] = useState([]);
  const [foods, setFoods] = useState([]);

  const [foodName, setFoodName] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");

  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      setLoading(true);

      const [foodData, categoryData] = await Promise.all([
        getFoods(),
        getCategories(),
      ]);

      setFoods(getList(foodData));
      setCategories(getList(categoryData));
    } catch (error) {
      console.error("Food loading error:", error);

      Swal.fire({
        icon: "error",
        title: "Loading Failed",
        text: "Unable to load foods or categories from database.",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const resetForm = () => {
    setFoodName("");
    setCategory("");
    setDescription("");
    setPrice("");
    setImageFile(null);
    setImagePreview("");
    setEditId(null);

    const fileInput = document.getElementById("food-image-input");
    if (fileInput) fileInput.value = "";
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) {
      setImageFile(null);
      setImagePreview("");
      return;
    }

    if (!file.type.startsWith("image/")) {
      Swal.fire({
        icon: "warning",
        title: "Invalid Image",
        text: "Please select a valid image file.",
      });

      e.target.value = "";
      return;
    }

    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const name = foodName.trim();
    const foodDescription = description.trim();
    const numericPrice = Number(price);

    const selectedCategory = categories.find(
      (item) => String(item.id) === String(category)
    );

    if (!name || !category || !price) {
      Swal.fire({
        icon: "warning",
        title: "All Required Fields",
        text: "Please enter food name, category, and price.",
      });
      return;
    }

    if (!selectedCategory) {
      Swal.fire({
        icon: "warning",
        title: "Invalid Category",
        text: "Please select an existing category.",
      });
      return;
    }

    if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
      Swal.fire({
        icon: "warning",
        title: "Invalid Price",
        text: "Please enter a valid price greater than zero.",
      });
      return;
    }

    const duplicate = foods.some(
      (item) =>
        item.name?.trim().toLowerCase() === name.toLowerCase() &&
        String(
          typeof item.category === "object"
            ? item.category?.id
            : item.category
        ) === String(category) &&
        String(item.id) !== String(editId)
    );

    if (duplicate) {
      Swal.fire({
        icon: "warning",
        title: "Food Already Exists",
        text: "This food item already exists in this category.",
      });
      return;
    }

    const formData = new FormData();

    formData.append("name", name);
    formData.append("category", category);
    formData.append("description", foodDescription);
    formData.append("price", numericPrice.toFixed(2));
    formData.append("is_available", "true");

    if (imageFile) {
      formData.append("image", imageFile);
    }

    try {
      setSaving(true);

      if (editId !== null) {
        await updateFood(editId, formData);
      } else {
        await createFood(formData);
      }

      await loadData();

      await Swal.fire({
        icon: "success",
        title: editId !== null ? "Food Updated!" : "Food Added!",
        text: "Food details have been saved to the database.",
        timer: 1500,
        showConfirmButton: false,
      });

      resetForm();
      window.dispatchEvent(new Event("adminDataUpdated"));
    } catch (error) {
      console.error("Food save error:", error.response?.data || error);

      const errorData = error.response?.data;
      const errorMessage =
        typeof errorData === "string"
          ? errorData
          : errorData
            ? JSON.stringify(errorData)
            : "Unable to save food. Please check your backend.";

      Swal.fire({
        icon: "error",
        title: "Operation Failed",
        text: errorMessage,
      });
    } finally {
      setSaving(false);
    }
  };

  const editFoodItem = (food) => {
    setFoodName(food.name || "");

    setCategory(
      String(
        typeof food.category === "object"
          ? food.category?.id
          : food.category ?? ""
      )
    );

    setDescription(food.description || "");
    setPrice(String(food.price ?? ""));
    setImageFile(null);
    setImagePreview(food.image || "");
    setEditId(food.id);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const deleteFoodItem = async (id) => {
    const result = await Swal.fire({
      title: "Delete Food Item?",
      text: "This food item will be removed from your database.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc3545",
      cancelButtonColor: "#6c757d",
      confirmButtonText: "Yes, Delete",
      cancelButtonText: "Cancel",
    });

    if (!result.isConfirmed) return;

    try {
      await deleteFood(id);

      if (String(editId) === String(id)) {
        resetForm();
      }

      await loadData();

      window.dispatchEvent(new Event("adminDataUpdated"));

      Swal.fire({
        icon: "success",
        title: "Food Deleted!",
        timer: 1500,
        showConfirmButton: false,
      });
    } catch (error) {
      console.error("Food delete error:", error.response?.data || error);

      Swal.fire({
        icon: "error",
        title: "Delete Failed",
        text: "Unable to delete this food item.",
      });
    }
  };

  const getCategoryName = (food) => {
    const categoryId =
      typeof food.category === "object"
        ? food.category?.id
        : food.category;

    const matchingCategory = categories.find(
      (item) => String(item.id) === String(categoryId)
    );

    return matchingCategory?.name || "Uncategorized";
  };

  const filteredFoods = foods.filter((food) => {
    const searchText = search.toLowerCase().trim();

    return (
      String(food.name || "").toLowerCase().includes(searchText) ||
      getCategoryName(food).toLowerCase().includes(searchText) ||
      String(food.description || "").toLowerCase().includes(searchText)
    );
  });

  return (
    <>
      <Navbar />

      <div className="admin-layout">
        <AdminSidebar />

        <main className="food-content">
          <div className="food-header-section">
            <div>
              <span className="food-page-label">
                FOODHUB ADMIN PANEL
              </span>

              <h1 className="food-page-title">
                Food Management
              </h1>

              <p>
                Add, organize, and manage your restaurant menu.
              </p>
            </div>

            <div className="food-stats-card">
              <span>TOTAL FOOD ITEMS</span>
              <h2>{foods.length}</h2>
              <p>Items in your menu</p>
            </div>
          </div>

          <section className="food-card-box">
            <div className="food-card-heading">
              <div className="food-heading-icon">
                {editId !== null ? "✏️" : "🍔"}
              </div>

              <div>
                <h4>
                  {editId !== null ? "Update Food Item" : "Add New Food"}
                </h4>

                <p>Enter the food details below.</p>
              </div>
            </div>

            {categories.length === 0 && (
              <div className="food-category-warning">
                No categories available. Please add a category first
                from Category Management.
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="row">
                <div className="col-lg-6 col-md-6 mb-3">
                  <label className="food-form-label">
                    Food Name *
                  </label>

                  <input
                    type="text"
                    className="form-control food-form-control"
                    placeholder="Example: Cheese Pizza"
                    value={foodName}
                    onChange={(e) => setFoodName(e.target.value)}
                    maxLength={150}
                    disabled={saving}
                    required
                  />
                </div>

                <div className="col-lg-6 col-md-6 mb-3">
                  <label className="food-form-label">
                    Category *
                  </label>

                  <select
                    className="form-select food-form-control"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    disabled={saving || categories.length === 0}
                    required
                  >
                    <option value="">Select Category</option>

                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="col-lg-6 col-md-6 mb-3">
                  <label className="food-form-label">
                    Price (₹) *
                  </label>

                  <input
                    type="number"
                    className="form-control food-form-control"
                    placeholder="Example: 299"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    min="0.01"
                    step="0.01"
                    disabled={saving}
                    required
                  />
                </div>

                <div className="col-lg-6 col-md-6 mb-3">
                  <label className="food-form-label">
                    Food Image (Optional)
                  </label>

                  <input
                    id="food-image-input"
                    type="file"
                    accept="image/*"
                    className="form-control food-form-control"
                    onChange={handleImageChange}
                    disabled={saving}
                  />
                </div>

                <div className="col-12 mb-3">
                  <label className="food-form-label">
                    Food Description (Optional)
                  </label>

                  <textarea
                    className="form-control food-form-control"
                    placeholder="Describe your food item, ingredients, taste, etc."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={4}
                    maxLength={1000}
                    disabled={saving}
                  />
                </div>

                {imagePreview && (
                  <div className="col-12 mb-3">
                    <label className="food-form-label">
                      Image Preview
                    </label>

                    <img
                      src={imagePreview}
                      alt="Food preview"
                      className="food-preview"
                      onError={(e) => {
                        e.currentTarget.src = PLACEHOLDER_IMAGE;
                      }}
                    />
                  </div>
                )}
              </div>

              <div className="food-form-actions">
                <button
                  type="submit"
                  className="food-submit-btn"
                  disabled={saving || categories.length === 0}
                >
                  {saving
                    ? "Please Wait..."
                    : editId !== null
                      ? "Update Food"
                      : "+ Add Food"}
                </button>

                {editId !== null && (
                  <button
                    type="button"
                    className="food-cancel-btn"
                    onClick={resetForm}
                    disabled={saving}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </section>

          <section className="food-card-box">
            <div className="food-list-heading">
              <div>
                <h4>All Food Items</h4>
                <p>Manage your existing menu items.</p>
              </div>

              <span className="food-results-badge">
                {filteredFoods.length} Results
              </span>
            </div>

            <div className="food-search-wrapper">
              <span>🔍</span>

              <input
                type="text"
                className="form-control food-search-input"
                placeholder="Search by food, category or description..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {loading ? (
              <div className="food-empty-state">
                <h5>Loading Food Items...</h5>
              </div>
            ) : filteredFoods.length === 0 ? (
              <div className="food-empty-state">
                <span>🍽️</span>

                <h5>
                  {search ? "No Matching Food Items" : "No Food Items Yet"}
                </h5>

                <p>
                  {search
                    ? "Try searching with another food, category or description."
                    : "Add your first food item using the form above."}
                </p>
              </div>
            ) : (
              <div className="row">
                {filteredFoods.map((food) => (
                  <div
                    className="col-xl-4 col-md-6 mb-4"
                    key={food.id}
                  >
                    <article className="food-item-card">
                      <div className="food-item-image-wrapper">
                        <img
                          src={food.image || PLACEHOLDER_IMAGE}
                          alt={food.name || "Food item"}
                          className="food-item-image"
                          onError={(e) => {
                            e.currentTarget.src = PLACEHOLDER_IMAGE;
                          }}
                        />

                        <span className="food-item-category">
                          {getCategoryName(food)}
                        </span>
                      </div>

                      <div className="food-item-body">
                        <h5>{food.name}</h5>

                        {food.description && (
                          <p className="food-item-description">
                            {food.description}
                          </p>
                        )}

                        <div className="food-item-price">
                          ₹{Number(food.price || 0).toFixed(2)}
                        </div>

                        <div className="food-item-status">
                          <span className="food-item-status-dot" />
                          {food.is_available ? "Active" : "Unavailable"}
                        </div>
                      </div>

                      <div className="food-item-actions">
                        <button
                          type="button"
                          className="food-edit-btn"
                          onClick={() => editFoodItem(food)}
                        >
                          ✏️ Edit
                        </button>

                        <button
                          type="button"
                          className="food-delete-btn"
                          onClick={() => deleteFoodItem(food.id)}
                        >
                          🗑️ Delete
                        </button>
                      </div>
                    </article>
                  </div>
                ))}
              </div>
            )}
          </section>
        </main>
      </div>
    </>
  );
}

export default FoodManagement;
