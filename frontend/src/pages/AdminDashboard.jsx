function AdminDashboard({
  adminStats,
  setPage
}) {
  return (
    <section className="dashboard-page">

      <div className="dashboard-top">

        <div>
          <span className="eyebrow">
            ADMIN PANEL
          </span>

          <h1>
            Admin Dashboard 👑
          </h1>

          <p>
            Manage PlantCare users and monitor plant collections.
          </p>
        </div>

      </div>

      <div className="dashboard-cards">

        <div>
          <span>👥</span>

          <strong>
            {adminStats.totalUsers}
          </strong>

          <p>
            Total Users
          </p>
        </div>

        <div>
          <span>🌿</span>

          <strong>
            {adminStats.totalPlants}
          </strong>

          <p>
            Total Plants
          </p>
        </div>

        <div>
          <span>🟢</span>

          <strong>
            {adminStats.activeAccounts}
          </strong>

          <p>
            Active Accounts
          </p>
        </div>

      </div>

      <div className="dashboard-bottom">

        <h2>
          Admin Overview
        </h2>

        <div className="quick-actions">

          <button onClick={() => setPage("admin-users")}>
            👥 Manage Users
          </button>

          <button onClick={() => setPage("admin-plants")}>
            🌿 View All Plants
          </button>

          <button onClick={() => setPage("admin-stats")}>
            📊 Plant Statistics
          </button>

        </div>

      </div>

    </section>
  );
}

export default AdminDashboard;