import { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { Link } from "react-router-dom";
import { BASE_URL } from "./config";
const moment = require("moment");

const PaymentRequestList = () => {

  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const loginUser = localStorage.getItem("loggedUser");

  // Fetch payment request list
  useEffect(() => {
    axios
      .get(BASE_URL + "payment")
      .then((res) => {
        setRequests(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        Swal.fire("Error", "Failed to load payment requests", "error");
        setLoading(false);
      });
  }, []);

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4>Payment Request List</h4>
        <Link to="/memberDashboard" className="btn btn-primary">
          + Add Payment Request
        </Link>
      </div>

      {loading ? (
        <div className="text-center">Loading...</div>
      ) : (
        <table className="table table-bordered table-striped">
          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>Member Id</th>
              <th>Amount</th>
              <th>Tran Id</th>
              <th>Status</th>
              <th>Requested On</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {requests.length > 0 ? (
              requests.map((req, index) => (
                <tr key={req.id}>
                  <td>{index + 1}</td>
                  <td>{req.user_id}</td>
                  <td>BDT {req.total_amount}</td>
                  <td>{req.tranx_id}</td>
                  <td>
                    <span
                      className={`badge ${
                        req.status === "APPROVED"
                          ? "bg-success"
                          : req.status === "REJECTED"
                          ? "bg-danger"
                          : "bg-warning"
                      }`}
                    >
                      {req.status}
                    </span>
                  </td>
                  <td>{moment(req.created_at).format("DD-MM-YYYY")}</td>
                  <td>
                    <Link
                      to={`/payment-request/view/${req.id}`}
                      className="btn btn-sm btn-info"
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center">
                  No payment requests found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default PaymentRequestList;