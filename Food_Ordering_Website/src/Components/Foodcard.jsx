
import { Link } from "react-router-dom";
import { FaShoppingCart, FaStar } from "react-icons/fa";

import "../Styles/Foodcard.css";

function Foodcard({ food, onAddToCart }) {
  if (!food) return null;

  return (
    <div className="food-card">
      <div className="food-card-image-wrapper">
        <img
          src={food.image}
          alt={food.name}
          className="food-card-image"
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src =
              "https://placehold.co/600x400?text=Food+Image";
          }}
        />

        <span className="food-card-category">
          {food.category}
        </span>
      </div>

      <div className="food-card-content">
        <div className="food-card-meta">
          <span>{food.category}</span>

          <small>
            <FaStar /> {food.rating || "4.5"}
          </small>
        </div>

        <h4>{food.name}</h4>

        <h5 className="food-card-price">
          ₹{food.price}
        </h5>

        <div className="food-card-buttons">
          <Link
            to="/food-details"
            state={{ food }}
            className="food-card-details-btn"
          >
            Details
          </Link>

          <button
            type="button"
            className="food-card-cart-btn"
            onClick={() => onAddToCart?.(food)}
          >
            <FaShoppingCart /> Add Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default Foodcard;
