import { useState } from "react";
import ProductCard from "../components/ProductCard";
import products from "../data/products";
import { Link, useSearchParams } from "react-router-dom";

function Products({ onAddToCart, showToast }) {
  const [wishlistIds, setWishlistIds] = useState([]);
  const [searchParams] = useSearchParams();

  const categoryParam = searchParams.get("category");
  const selectCategoryId =
    categoryParam === null ? null : Number(categoryParam);

  // Filter Products by Category
  const filteredProducts =
    selectCategoryId === null
      ? products
      : products.filter(
          (product) => product.categoryId === selectCategoryId
        );

  // Toggle wishlist
  const handleToggleWishlist = (productId) => {
    setWishlistIds((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      }

      return [...prev, productId];
    });
  };

  return (
    <section className="container py-5">
      {/* Page Heading */}
      <div className="mb-4">
        <h2 className="fw-bold mb-2">Our Products</h2>
        <p className="text-secondary mb-0">
          Explore our products.
        </p>
      </div>

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="row g-4">
          {filteredProducts.map((product) => (
            <div
              className="col-12 col-sm-6 col-lg-3"
              key={product.id}
            >
              <ProductCard
                product={product}
                onAddToCart={onAddToCart}
                isWishlisted={wishlistIds.includes(product.id)}
                onToggleWishlist={handleToggleWishlist}
              />
            </div>
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="text-center py-5">
          <h5 className="fw-bold mb-2">
            No Products Found
          </h5>

          <p className="text-secondary mb-3">
            No products are available in this category.
          </p>

          <Link to="/products" className="btn btn-sea-green">
            View All Products
          </Link>
        </div>
      )}
    </section>
  );
}

export default Products;