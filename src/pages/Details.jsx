
import { useState } from "react";
import { useParams } from "react-router-dom";
import products from "../data/products.json";

function Details({ addToCart }) {
  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="not-found">
        <h2>Product Not Found!</h2>
        <p>The product you are looking for does not exist.</p>
      </div>
    );
  }

  const increase = () => {
    setQuantity((prev) => Math.min(prev + 1, 10));
  };

  const decrease = () => {
    setQuantity((prev) => Math.max(prev - 1, 1));
  };

  const reset = () => {
    setQuantity(1);
  };

  const totalPrice = product.price * quantity;

  return (
    <div className="details-page">

      <div className="details-container">

        <div className="details-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="details-info">

          <h1>{product.name}</h1>

          <p><strong>Brand:</strong> {product.brand}</p>

          <p><strong>Category:</strong> {product.category}</p>

          <h2>
            Rs. {product.price.toLocaleString("en-PK")}
          </h2>

          <p className="description">
            {product.description}
          </p>

          <h3>Specifications</h3>

          <div className="specifications">
            {Object.entries(product.specifications).map(
              ([key, value]) => (
                <p key={key}>
                  <strong>{key}:</strong> {value}
                </p>
              )
            )}
          </div>

          <div className="quantity-box">
            <h3>Quantity</h3>

            <div className="counter">
              <button onClick={decrease}>-</button>

              <span>{quantity}</span>

              <button onClick={increase}>+</button>

              <button onClick={reset}>Reset</button>
            </div>
          </div>

          <h2 className="total-price">
            Total: Rs. {totalPrice.toLocaleString("en-PK")}
          </h2>

          <button
            className="add-cart-btn"
            onClick={() => addToCart(quantity)}
          >
            Add to Cart 🛒
          </button>

        </div>

      </div>

    </div>
  );
}

export default Details;
