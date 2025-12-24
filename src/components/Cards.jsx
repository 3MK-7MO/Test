import { useEffect, useState } from "react";
import { Link } from "react-router-dom";


export default function Cards() {

  const [array, setarray] = useState([]);




  useEffect(() => {


    function AllData() {
      fetch('https://fakestoreapi.com/products')
        .then(response => response.json())
        .then(data => setarray(data));

    }


    AllData()

  }, []);






  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Our Products</h2>

      <div className="row g-4">
        {array.map((item) => (
          <div key={item.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
            <div className="card h-100 shadow-sm">

              <Link to={`/Details/${item.id}`}>


                <img
                  src={item.image}
                  className="card-img-top"
                  alt={item.title}
                  style={{ height: "200px", objectFit: "cover" }}
                />
              </Link>

              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{item.title}</h5>

                <p className="card-text text-muted">
                  {item.description.slice(0, 30)}...
                </p>

                <div className="mt-auto">
                  <h6 className="text-primary fw-bold">
                    Price: {item.price}
                  </h6>

                  <button className="btn btn-dark w-100 mt-2">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>

  );
}
