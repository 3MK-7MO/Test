import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useTest } from "../context/TestContext";

function Details() {
  const { ID } = useParams();
  const [product, setProduct] = useState(null);

 





  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${ID}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [ID]);

  if (!product) {
    return (
      <div className="container mt-5 text-center">
        <div className="spinner-border text-dark" role="status" />
        <p className="mt-3">Loading product...</p>
      </div>
    );
  }












  
  return (
    <div className="container mt-5">
      <div className="row align-items-center g-4">

 






        {/* Image */}
        <div className="col-12 col-md-6 text-center">
          <img
            src={product.image}
            alt={product.title}
            className="img-fluid rounded shadow-sm"
            style={{ maxHeight: "400px", objectFit: "contain" }}
          />
        </div>

        {/* Details */}
        <div className="col-12 col-md-6">
          <h2 className="fw-bold mb-3">{product.title}</h2>

          <p className="text-muted">
            {product.description}
          </p>

          <h4 className="text-primary fw-bold mb-3">
            ${product.price}
          </h4>

          <div className="d-flex gap-2">
            <button className="btn btn-dark px-4">
              Add to Cart
            </button>

            <Link to="/" className="btn btn-outline-secondary px-4">
              Back
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Details;
