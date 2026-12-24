function AdminPlants({ plants, setPage, deletePlant }) {
  return (
    <section className="inner-page">

      <div className="collection-heading">

        <div>
          <span className="eyebrow">
            ADMIN PANEL
          </span>

          <h1>All Plants</h1>

          <p>
            View all plants in PlantCare.
          </p>
        </div>

        <button
          className="primary-btn"
          onClick={() => setPage("admin")}
        >
          ← Back to Admin Dashboard
        </button>

      </div>

      <div className="collection-grid">

        {plants.length === 0 ? (
          <p>No plants found.</p>
        ) : (
      plants.map((plant) => {
  console.log("PLANT DATA:", plant);

  return (
    <article
      className="collection-card"
      key={plant._id || plant.id}
    >
      <div className="collection-image">

        {plant.image ? (
          <img
            src={
              plant.image.startsWith("/uploads/")
                ? `http://localhost:5000${plant.image}`
                : plant.image
            }
            alt={plant.name}
          />
        ) : (
          <div>🌿</div>
        )}

      </div>

      <div className="collection-info">

        <span>
          {plant.category || plant.type}
        </span>

        <h2>{plant.name}</h2>

        <div className="plant-owner">

          <strong>
            👤 {plant.user?.name || "Unknown User"}
          </strong>

          <small>
            📧 {plant.user?.email || "Email not available"}
          </small>

        </div>

        <div className="care-row">

          <div>
            <small>💧 Water</small>

            <strong>
              {plant.wateringFrequency || plant.water}
            </strong>
          </div>

          <div>
            <small>☀️ Light</small>

            <strong>
              {plant.sunlight}
            </strong>
          </div>

        </div>

        {plant.description && (
          <p>{plant.description}</p>
        )}
              <button
  className="btn btn-outline-danger"
  onClick={() => deletePlant(plant._id || plant.id)}
>
  Delete
</button>
      </div>

    </article>
          );
       })
    )}
      </div>

    </section>
  );
}

export default AdminPlants;