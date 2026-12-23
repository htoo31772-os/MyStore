
import { useState } from "react";

function ProductCard({
  product,
  onAddToCart,
  isWishlisted,
  onToggleWishlist,
}) {
  const [quantity, setQuantity] = useState(
    product.stock > 0 ? 1 : 0
  );

  const isOutOfStock = product.stock <= 0;

  // Calculate total price
  const totalPrice = product.price * quantity;

  // Increase quantity
  const increaseQuantity = () => {
    setQuantity((prev) => {
      if (prev < product.stock) {
        return prev + 1;
      }

      return prev;
    });
  };

  // Decrease quantity
  const decreaseQuantity = () => {
    setQuantity((prev) => {
      if (prev > 1) {
        return prev - 1;
      }

      return prev;
    });
  };

  // Add to cart
  const handleAddToCart = () => {
    if (isOutOfStock || quantity < 1 || !onAddToCart) {
      return;
    }
    onAddToCart({
      product_id: product.id,
      quantity,
    });
  };

  return (
    <div className="card product-card h-100 border-0 shadow-sm position-relative">
      {/* Product Image */}
      <div className="ratio ratio-4x3 bg-light">
        <img
          src={product.image}
          alt={product.name}
          className="w-100 h-100 object-fit-contain p-3"
        />
      </div>

      {/* Wishlist */}
      <button
        type="button"
        className={`btn btn-light border-0 product-wishlist-button position-absolute top-0 start-0 m-2 ${isWishlisted ? "text-danger" : "text-secondary"
          }`}
        onClick={() => onToggleWishlist?.(product.id)}
        aria-label={
          isWishlisted
            ? "Remove from wishlist"
            : "Add to wishlist"
        }
        aria-pressed={Boolean(isWishlisted)}
      >
        {isWishlisted ? "♥" : "♡"}
      </button>

      <div className="card-body d-flex flex-column">
        {/* Product Name */}
        <h5 className="card-title fw-bold mb-2">
          {product.name}
        </h5>

        {/* Description */}
        <p className="text-secondary small mb-3">
          {product.description}
        </p>

        {/* Price & Stock Status */}
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="product-price fw-bold mb-0">
            {product.currency}{product.price.toFixed(2)}
          </h5>

          {isOutOfStock ? (
            <span className="badge bg-danger">
              Out of Stock
            </span>
          ) : (
            <span className="badge bg-success">
              Available: {product.stock}
            </span>
          )}
        </div>

        {/* Quantity Selector */}
        <div className="d-flex align-items-center gap-2 mb-3">
          <span className="small fw-semibold">
            Quantity:
          </span>

          <button
            type="button"
            className="btn btn-outline-secondary btn-sm"
            onClick={decreaseQuantity}
            disabled={isOutOfStock || quantity <= 1}
            aria-label="Decrease quantity"
          >
            -
          </button>

          <span className="fw-bold px-2">
            {quantity}
          </span>

          <button
            type="button"
            className="btn btn-outline-secondary btn-sm"
            onClick={increaseQuantity}
            disabled={isOutOfStock || quantity >= product.stock}
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>

        {/* Total Price */}
        <div className="d-flex justify-content-between align-items-center mb-3">
          <span className="text-secondary small">
            Total Price
          </span>

          <span className="fw-bold product-price">
            {product.currency}{totalPrice.toFixed(2)}
          </span>
        </div>

        {/* Add to Cart */}
        <button
          type="button"
          className="btn btn-sea-green w-100 mt-auto"
          onClick={handleAddToCart}
          disabled={isOutOfStock || !onAddToCart}
        >
          {isOutOfStock ? "Out of Stock" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
