import React, { useContext } from "react";
import { CartContext } from "../Context/CartContext";

export default function Cart() {
  const { cartItems, removeFromCart, updateQuantity } = useContext(CartContext);

  const subtotal = cartItems
    .reduce((acc, item) => acc + item.price * item.quantity, 0)
    .toFixed(2);
    // why because if we use tofixed(0)then value should be like 120, 110 if we use tofixed(3)then value should be like 120.300, 110.450 etc..
    // so for better option 2 it looks better like 100.25 rupees.

  return (
    <div className="container py-4 mb-5">
      <h2 className="mb-4 fw-bold">🛒 Your Cart</h2>

      {cartItems.length === 0 ? (
        <div className="card p-4 text-center shadow-sm">
          <h5 className="text-muted mb-3">Your cart is empty.</h5>
          <p className="fs-5 fw-semibold">Subtotal (0 items): ₹0.00</p>
        </div>
      ) : (
        <>
          {cartItems.map((item) => (
            <div key={item.id} className="card mb-3 shadow-sm">
              <div className="row g-0 align-items-center">
                
                <div className="col-md-3 text-center">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="img-fluid p-2"
                    style={{ maxHeight: "120px", objectFit: "contain" }}
                  />
                </div>

                
                <div className="col-md-7">
                  <div className="card-body">
                    <h5 className="card-title fw-semibold mb-2">{item.title}</h5>
                    <p className="card-text fs-6 mb-1">Price: ₹{item.price}</p>

                    <div className="d-flex align-items-center gap-3 mt-2">
                      <button
                        className="btn btn-sm btn-outline-secondary"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                      >
                        −
                      </button>
                      <span className="fw-bold">{item.quantity}</span>
                      <button
                        className="btn btn-sm btn-outline-secondary"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                
                <div className="col-md-2 text-center">
                  <button
                    className="btn btn-sm btn-outline-danger"
                    style={{ marginTop: "40px" }}
                    onClick={() => removeFromCart(item.id)}
                  >
                    🗑 Remove
                  </button>
                </div>
              </div>
            </div>
          ))}

          
          <div className="text-end mt-4">
            <h5 className="fw-bold">
              Subtotal ({cartItems.length} items): ₹{subtotal}
            </h5>
          </div>
        </>
      )}
    </div>
  );
}