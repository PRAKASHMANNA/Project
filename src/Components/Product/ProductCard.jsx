import { Link } from "react-router-dom";
import { useContext } from "react";

import { CartContext } from "../Context/CartContext";
export default function ProductCard({ item }) {
  const { id, image, title, price } = item;
  const { addToCart } = useContext(CartContext);

  return (
    <>
      <div className="col-md-4 mb-4" key={item.id}>
        <Link to={`/products/${item.id}`}>
          <div className="card h-100">
            <div className="card-header text-center">
              <img
                src={image}
                alt=""
                className="img-fluid"
                style={{ height: "200px", objectFit: "contain" }}
              />
            </div>
            {/* <div className="card-body bg-card">
              <p className="fs-3 fw-semibold mb-2">Title: <span className="fs-4">{title}</span></p> */}
            {/* <h5 className="card-title">Title: {title}</h5>
              <h3 className="card-text">Category: {category}</h3> */}
            {/* <h1 className="card-text">Price: ₹{price}</h1>
              <div className="d-flex justify-content-evenly">
                <button className="btn btn-one rounded-4">Add To Cart</button>
                <button className="btn btn-danger rounded-4">🛒buy now</button>
              </div> */}

            <div className="card-body bg-card">
              <h1
                className="mb-2"
                style={{ fontSize: "1.5rem", fontWeight: "600" }}
              >
                Title:{" "}
                <span style={{ fontSize: "1rem", fontWeight: "400" }}>
                  {title}
                </span>
              </h1>

              <h2
                className="mb-3"
                style={{ fontSize: "1.25rem", fontWeight: "600" }}
              >
                Price:{" "}
                <span style={{ fontSize: "1rem", fontWeight: "400" }}>
                  ₹{price}
                </span>
              </h2>

              <div className="d-flex justify-content-evenly mt-3">
                <button className="btn btn-warning rounded-4 fw-bold"
                 onClick={(e) => {
                    e.preventDefault(); 
                    //addToCart(item);
                    addToCart({ ...item });    // adds item to cart
                  }}
                >
                  ADD TO CART
                </button>
                <button className="btn btn-danger rounded-4 fw-bold">
                  🛒 BUY NOW
                </button>
              </div>
            </div>
          </div>
        </Link>
      </div>
    </>
  );
}
