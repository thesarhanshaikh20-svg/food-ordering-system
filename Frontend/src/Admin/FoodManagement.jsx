
import { useEffect, useState } from "react";
import Swal from "sweetalert2";

import Navbar from "../Components/Navbar";
import AdminSidebar from "./AdminSidebar";

import "../Styles/FoodManagement.css";

const FOOD_KEY = "foods";
const CATEGORY_KEY = "categories";
const PLACEHOLDER_IMAGE =
  "https://placehold.co/600x400?text=FoodHub";

const readLocalData = (key) => {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
};

function FoodManagement() {
  const [categories, setCategories] = useState([]);
  const [foods, setFoods] = useState([]);

  const [foodName, setFoodName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");

  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setCategories(readLocalData(CATEGORY_KEY));
    setFoods(readLocalData(FOOD_KEY));
  }, []);

  const saveFoods = (updatedFoods) => {
    localStorage.setItem(FOOD_KEY, JSON.stringify(updatedFoods));
    setFoods(updatedFoods);

    // Refresh Admin Dashboard statistics
    window.dispatchEvent(new Event("adminDataUpdated"));
  };

  const resetForm = () => {
    setFoodName("");
    setCategory("");
    setPrice("");
    setImage("");
    setEditId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const name = foodName.trim();
    const selectedCategory = categories.find(
      (item) => String(item.id) === String(category)
    );
    const numericPrice = Number(price);
    const imageUrl = image.trim();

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
        text: "Please enter a price greater than zero.",
      });
      return;
    }

    if (imageUrl) {
      try {
        const parsedUrl = new URL(imageUrl);

        if (!["http:", "https:"].includes(parsedUrl.protocol)) {
          throw new Error("Invalid image URL");
        }
      } catch {
        Swal.fire({
          icon: "warning",
          title: "Invalid Image URL",
          text: "Enter a valid image URL starting with http:// or https://.",
        });
        return;
      }
    }

    const duplicate = foods.some(
      (item) =>
        item.name?.trim().toLowerCase() === name.toLowerCase() &&
        String(item.category) === String(category) &&
        String(item.id) !== String(editId)
    );

    if (duplicate) {
      Swal.fire({
        icon: "warning",
        title: "Food Already Exists",
        text: "This food item is already in the selected category.",
      });
      return;
    }

    setSaving(true);

    const foodData = {
      name,
      category: Number(category),
      category_name: selectedCategory.name,
      description: `${name} Description`,
      price: numericPrice,
      image: imageUrl,
      status: true,
    };

    try {
      let updatedFoods;

      if (editId !== null) {
        updatedFoods = foods.map((item) =>
          String(item.id) === String(editId)
            ? { ...item, ...foodData }
            : item
        );
      } else {
        updatedFoods = [
          ...foods,
          {
            id: Date.now(),
            ...foodData,
          },
        ];
      }

      saveFoods(updatedFoods);

      await Swal.fire({
        icon: "success",
        title: editId !== null ? "Food Updated!" : "Food Added!",
        text:
          editId !== null
            ? "Food details have been updated."
            : "Your new food item has been added.",
        timer: 1500,
        showConfirmButton: false,
      });

      resetForm();
    } catch (error) {
      console.error("Food save error:", error);

      Swal.fire({
        icon: "error",
        title: "Operation Failed",
        text: "Unable to save this food item.",
      });
    } finally {
      setSaving(false);
    }
  };

  const editFoodItem = (food) => {
    setFoodName(food.name || "");
    setCategory(String(food.category ?? ""));
    setPrice(String(food.price ?? ""));
    setImage(food.image || "");
    setEditId(food.id);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const deleteFoodItem = async (id) => {
    const result = await Swal.fire({
      title: "Delete Food Item?",
      text: "This food item will be removed from your menu list.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc3545",
      cancelButtonColor: "#6c757d",
      confirmButtonText: "Yes, Delete",
      cancelButtonText: "Cancel",
    });

    if (!result.isConfirmed) return;

    try {
      const updatedFoods = foods.filter(
        (item) => String(item.id) !== String(id)
      );

      saveFoods(updatedFoods);

      if (String(editId) === String(id)) {
        resetForm();
      }

      Swal.fire({
        icon: "success",
        title: "Food Deleted!",
        timer: 1500,
        showConfirmButton: false,
      });
    } catch (error) {
      console.error("Food delete error:", error);

      Swal.fire({
        icon: "error",
        title: "Delete Failed",
        text: "Unable to delete this food item.",
      });
    }
  };

  const getCategoryName = (food) => {
    const matchingCategory = categories.find(
      (item) => String(item.id) === String(food.category)
    );

    return (
      matchingCategory?.name ||
      food.category_name ||
      "Uncategorized"
    );
  };

  const filteredFoods = foods.filter((food) => {
    const searchText = search.toLowerCase().trim();

    return (
      String(food.name || "").toLowerCase().includes(searchText) ||
      getCategoryName(food).toLowerCase().includes(searchText)
    );
  });

  return (
    <>
      <Navbar />

      <div className="admin-layout">
        <AdminSidebar />

        <main className="food-content">
          {/* Page Header */}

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
              <span> TOTAL FOOD ITEMS </span>
              <h2>{foods.length}</h2>
              <p>Items in your menu</p>
            </div>
          </div>

          {/* Add / Edit Food Form */}

          <section className="food-card-box">
            <div className="food-card-heading">
              <div className="food-heading-icon">
                {editId !== null ? "✏️" : "🍔"}
              </div>

              <div>
                <h4>
                  {editId !== null ? "Update Food Item" : "Add New Food"}
                </h4>

                <p>
                  Enter the food details below.
                </p>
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
                    maxLength={100}
                    disabled={saving}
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
                  />
                </div>

                <div className="col-lg-6 col-md-6 mb-3">
                  <label className="food-form-label">
                    Image URL (Optional)
                  </label>

                  <input
                    type="url"
                    className="form-control food-form-control"
                    placeholder="https://example.com/food.jpg"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    disabled={saving}
                  />
                </div>

                {image.trim() && (
                  <div className="col-12 mb-3">
                    <label className="food-form-label">
                      Image Preview
                    </label>

                    <img
                      src={image}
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

          {/* Food List */}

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
                placeholder="Search by food or category..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {filteredFoods.length === 0 ? (
              <div className="food-empty-state">
                <span>🍽️</span>

                <h5>
                  {search ? "No Matching Food Items" : "No Food Items Yet"}
                </h5>

                <p>
                  {search
                    ? "Try searching with another food or category name."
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

                        <div className="food-item-price">
                          ₹{Number(food.price || 0).toFixed(2)}
                        </div>

                        <div className="food-item-status">
                          <span className="food-item-status-dot" />
                          Active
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
