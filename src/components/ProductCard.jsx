
import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <Link
      to={`/product/${product.id}`}
      className="product-card"
    >
      <div className="product-image">
        <img
          src={product.image}
          alt={product.name}
        />
      </div>

      <div className="product-info">
        <h3>{product.name}</h3>

        <p>Brand: {product.brand}</p>

        <p>Category: {product.category}</p>

        <h4>
          Rs. {product.price.toLocaleString("en-PK")}
        </h4>

        <span className="view-btn">
          View Details →
        </span>
      </div>
    </Link>
  );
}

export default ProductCard;
