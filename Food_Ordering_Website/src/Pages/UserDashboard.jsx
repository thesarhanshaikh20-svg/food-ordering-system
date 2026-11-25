import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

import "../Styles/UserDashboard.css";

function UserDashboard() {
  const orders = JSON.parse(localStorage.getItem("orders")) || [];

  const totalOrders = orders.length;

  const pendingOrders = orders.filter(
    (order) => order.status === "Pending"
  ).length;

  const deliveredOrders = orders.filter(
    (order) => order.status === "Delivered"
  ).length;

  return (
    <>
      <Navbar />

      <div className="dashboard-page">
        <div className="container">

          <h1 className="dashboard-title">
            👤 User Dashboard
          </h1>

          <div className="row">

            <div className="col-md-4 mb-4">
              <div className="dashboard-card total-card">
                <h2>{totalOrders}</h2>
                <p>Total Orders</p>
              </div>
            </div>

            <div className="col-md-4 mb-4">
              <div className="dashboard-card pending-card">
                <h2>{pendingOrders}</h2>
                <p>Pending Orders</p>
              </div>
            </div>

            <div className="col-md-4 mb-4">
              <div className="dashboard-card delivered-card">
                <h2>{deliveredOrders}</h2>
                <p>Delivered Orders</p>
              </div>
            </div>

          </div>

          <div className="recent-orders">

            <h3>Recent Orders</h3>

            {orders.length === 0 ? (
              <div className="alert alert-warning">
                No Orders Found
              </div>
            ) : (
              <div className="table-responsive">

                <table className="table table-striped">

                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Date</th>
                      <th>Status</th>
                      <th>Total</th>
                    </tr>
                  </thead>

                  <tbody>
                    {orders.map((order, index) => (
                      <tr key={index}>
                        <td>{index + 1}</td>
                        <td>{order.date}</td>
                        <td>{order.status}</td>
                        <td>₹{order.total}</td>
                      </tr>
                    ))}
                  </tbody>

                </table>

              </div>
            )}

          </div>

        </div>
      </div>

      <Footer />
    </>
  );
}

export default UserDashboard;
