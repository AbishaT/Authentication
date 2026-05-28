function Dashboard() {

  const handleLogout = () => {
    localStorage.removeItem("token");

    window.location.href = "/";
  };

  return (
    <div className="dashboard-container">

      <div className="dashboard-box">

        <h1>Welcome Abisha 👋</h1>

        <p>
          Successfully Logged Into MERN Authentication System 🚀
        </p>

        <div className="dashboard-card">
          <h3>User Authentication</h3>
          <p>JWT Authentication Active ✅</p>
        </div>

        <div className="dashboard-card">
          <h3>Database</h3>
          <p>MongoDB Connected Successfully ✅</p>
        </div>

        <div className="dashboard-card">
          <h3>Security</h3>
          <p>Protected Routes Enabled 🔐</p>
        </div>

        <button onClick={handleLogout}>
          Logout
        </button>

      </div>

    </div>
  );
}

export default Dashboard;