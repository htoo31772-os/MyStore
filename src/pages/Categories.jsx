
import { Link } from "react-router-dom";
import categories from "../data/categories";
import products from "../data/products";

function Categories() {
  return (
    <section className="container py-5">
      {/* Page Heading */}
      <div className="text-center mb-5">
        <h2 className="fw-bold mb-2">
          Explore Our Categories
        </h2>

        <p className="text-secondary mb-0">
          Discover products that match your needs.
        </p>
      </div>

      {/* Category Cards */}
      <div className="row g-4">
        {categories.map((category) => {
          const productCount = products.filter(
            (product) => product.categoryId === category.id
          ).length;

          return (
            <div
              className="col-12 col-sm-6 col-lg-4"
              key={category.id}
            >
              <div className="card h-100 border-0 shadow-sm">
                {/* Category Image */}
                <div className="ratio ratio-4x3 bg-light">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-100 h-100 object-fit-contain p-3"
                  />
                </div>

                {/* Category Information */}
                <div className="card-body d-flex flex-column">
                  <h5 className="fw-bold mb-2">
                    {category.name}
                  </h5>

                  <p className="text-secondary small mb-2">
                    {category.description}
                  </p>

                  <p className="text-secondary small mb-3">
                    {productCount} Products
                  </p>

                  <Link
                    to={`/products?category=${category.id}`}
                    className="btn btn-sea-green w-100 mt-auto"
                  >
                    View Products
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Categories;
