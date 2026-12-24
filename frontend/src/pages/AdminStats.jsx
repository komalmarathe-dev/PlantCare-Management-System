function AdminStats({ adminStats, setPage }) {
  return (
    <section className="inner-page">

      <div className="form-wrapper">

        <div className="form-heading">
          <span className="eyebrow">
            ADMIN PANEL
          </span>

          <h1>Plant Statistics</h1>

          <p>
            Overview of plants in PlantCare.
          </p>

          <button
            className="primary-btn"
            onClick={() => setPage("admin")}
          >
            ← Back to Admin Dashboard
          </button>
        </div>

        <div className="dashboard-cards">

          <div>
            <span>🌿</span>
            <strong>{adminStats.totalPlants}</strong>
            <p>Total Plants</p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default AdminStats;