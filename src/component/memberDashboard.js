import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import { NavDropdown } from "react-bootstrap";
import responseData from "./response";
import { BASE_URL } from "./config";

const MemberDashboard = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const loginUser = localStorage.getItem("loggedUser");

  const [productData, setProductData] = useState({});

  const products = [
    { id: 1, name: "Product 1", image: "/img-1.jpg", price: 12000 },
    { id: 2, name: "Product 2", image: "/img-2.jpg", price: 13000 },
    { id: 3, name: "Product 3", image: "/img-3.jpg", price: 14000 },
    { id: 4, name: "Product 4", image: "/img-4.jpg", price: 15000 },
    { id: 5, name: "Product 5", image: "/img-5.jpg", price: 18000 },
    { id: 6, name: "Product 6", image: "/img-6.jpg", price: 20000 },
  ];

  const logout = () => {
    axios
      .post(BASE_URL + "users/logout", "")
      .then((res) => {
        if (res.data === responseData.LOGOUT) {
          navigate("/");
        }
      })
      .catch((err) => console.log(err));
  };

  const handleQuantityChange = (productId, quantity) => {
    setProductData((prev) => ({
      ...prev,
      [productId]: {
        ...prev[productId],
        quantity,
      },
    }));
  };

  const handlePaymentMethodChange = (productId, method) => {
    setProductData((prev) => ({
      ...prev,
      [productId]: {
        ...prev[productId],
        paymentMethod: method,
      },
    }));
  };

  const handlePaymentRequest = (productId) => {
    const product = products.find((p) => p.id === productId);
    const quantity = Number(productData[productId]?.quantity || 1);
    const paymentMethod = productData[productId]?.paymentMethod || "credit";
    const totalAmount = product.price * quantity;

    const data = {
      userId: loginUser,
      productId,
      quantity,
      paymentMethod,
      totalAmount,
    };

    console.log("Sending to server:", data);

    axios
      .post(BASE_URL + "payment", data)
      .then((res) => {
        console.log("Server response:", res.data);
        Swal.fire("Payment request sent successfully!");
        navigate("/payment-request-invoice");
      })
      .catch((err) => {
        console.error("Error response:", err.response?.data || err.message);
        Swal.fire({
  icon: "error",
  title: "Payment Request Failed",
  text: err.response ? JSON.stringify(err.response.data) : err.message
});
      });
  };

  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">
            Member Dashboard
          </a>
          <NavDropdown title={loginUser}>
            <NavDropdown.Item onClick={logout}>Logout</NavDropdown.Item>
          </NavDropdown>
        </div>
      </nav>

      <div className="image-grid">
        {products.map((product) => (
          <div className="image-card" key={product.id}>
            <img src={product.image} alt={product.name} />

            <p className="product-price">৳{product.price}</p>

            <input
              type="number"
              min="1"
              placeholder="Quantity"
              value={productData[product.id]?.quantity || ""}
              onChange={(e) =>
                handleQuantityChange(product.id, e.target.value)
              }
              className="input-field"
            />

            <select
              value={productData[product.id]?.paymentMethod || ""}
              onChange={(e) =>
                handlePaymentMethodChange(product.id, e.target.value)
              }
              className="input-field"
            >
              <option value="">Select Payment Method</option>
              <option value="credit">Credit Card</option>
              <option value="debit">Debit Card</option>
              <option value="bkash">Bkash</option>
              <option value="Nagad">Nagad</option>
            </select>

            <button
              className="request-btn"
              onClick={() => handlePaymentRequest(product.id)}
            >
              Request Payment
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MemberDashboard;