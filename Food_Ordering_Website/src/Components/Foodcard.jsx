function Foodcard({ name, image, price }) {
  return (
    <div className="card shadow h-100">
      <img
        src={image}
        className="card-img-top"
        alt={name}
        style={{
          height: "220px",
          objectFit: "cover",
        }}
      />

      <div className="card-body">
        <h5>{name}</h5>

        <h6 className="text-success">₹ {price}</h6>

        <button className="btn btn-danger" onClick={() => addToCart(food)}>
          Add To Cart
        </button>
      </div>
    </div>
  );
}

export default Foodcard;
