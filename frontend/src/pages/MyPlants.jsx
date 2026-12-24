function MyPlants({
  filteredPlants,
  search,
  setSearch,
  setPage,
  setEditingPlantId,
  setPlantName,
  setPlantType,
  setWatering,
  setSunlight,
  setDescription,
  setPlantImage,
  setPlantFile,
  deletePlant
}) {
  return (
    <div className="bg-light min-vh-100">

      {/* HEADER */}
      <section className="container pt-5">

        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-3">

          <div>
            <span className="text-success fw-semibold">
              MY COLLECTION
            </span>

            <h1 className="display-5 fw-bold mt-2 mb-2">
              Your plants.
            </h1>

            <p className="text-secondary mb-0">
              Keep your growing collection organized.
            </p>
          </div>

          <button
            className="btn btn-success btn-lg px-4"
            onClick={() => setPage("add")}
          >
            + Add Plant
          </button>

        </div>

      </section>


      {/* SEARCH + NAVIGATION */}
      <section className="container py-4">

        <div className="bg-white rounded-4 shadow-sm p-3">

          <div className="row g-3 align-items-center">

            <div className="col-md-8">

              <div className="input-group">

                <span className="input-group-text bg-light border-0">
                  🔍
                </span>

                <input
                  type="text"
                  className="form-control bg-light border-0 py-3"
                  placeholder="Search your plants..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />

              </div>

            </div>

            <div className="col-md-4">

              <div className="d-flex gap-2 justify-content-md-end">

                <button
                  className="btn btn-outline-success"
                  onClick={() => setPage("home")}
                >
                  ← Home
                </button>

                <button
                  className="btn btn-outline-success"
                  onClick={() => setPage("dashboard")}
                >
                  Dashboard
                </button>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* PLANTS */}
      <section className="container pb-5">

        {filteredPlants.length === 0 ? (

          <div className="bg-white rounded-5 shadow-sm text-center p-5">

            <div
              className="bg-success-subtle rounded-circle mx-auto mb-4 d-flex align-items-center justify-content-center"
              style={{
                width: "90px",
                height: "90px",
                fontSize: "42px"
              }}
            >
              🌱
            </div>

            <h2 className="fw-bold">
              No plants found
            </h2>

            <p className="text-secondary mb-4">
              Add a plant to start building your collection.
            </p>

            <button
              className="btn btn-success btn-lg px-4"
              onClick={() => setPage("add")}
            >
              + Add Plant
            </button>

          </div>

        ) : (

          <div className="row g-4">

            {filteredPlants.map((plant) => (

              <div
                className="col-sm-6 col-lg-4"
                key={plant.id || plant._id}
              >

                <div className="card border-0 rounded-4 shadow-sm overflow-hidden h-100">

                  {/* IMAGE */}
                  <div
                    className="bg-success-subtle"
                    style={{ height: "230px" }}
                  >

                    {plant.image ? (
                      <img
                        src={
                          plant.image?.startsWith("/uploads/")
                            ? `http://localhost:5000${plant.image}`
                            : plant.image
                        }
                        alt={plant.name}
                        className="w-100 h-100"
                        style={{ objectFit: "cover" }}
                      />
                    ) : (
                      <div
                        className="w-100 h-100 d-flex align-items-center justify-content-center"
                        style={{ fontSize: "60px" }}
                      >
                        🌿
                      </div>
                    )}

                  </div>


                  {/* DETAILS */}
                  <div className="card-body p-4">

                    <small className="text-success fw-semibold">
                      {plant.category || plant.type || "Indoor Plant"}
                    </small>

                    <h2 className="h4 fw-bold mt-2 mb-3">
                      {plant.name}
                    </h2>


                    {/* CARE INFO */}
                    <div className="row g-2 mb-3">

                      <div className="col-6">

                        <div className="bg-light rounded-3 p-3">

                          <small className="text-secondary d-block">
                            💧 Water
                          </small>

                          <strong className="small">
                            {plant.wateringFrequency ||
                              plant.water ||
                              "Regular"}
                          </strong>

                        </div>

                      </div>


                      <div className="col-6">

                        <div className="bg-light rounded-3 p-3">

                          <small className="text-secondary d-block">
                            ☀️ Light
                          </small>

                          <strong className="small">
                            {plant.sunlight || "Not set"}
                          </strong>

                        </div>

                      </div>

                    </div>


                    {plant.description && (
                      <p className="text-secondary small mb-4">
                        {plant.description}
                      </p>
                    )}


                    {/* ACTIONS */}
                    <div className="d-flex gap-2 pt-2 border-top">

                      <button
                        className="btn btn-outline-success flex-grow-1"
                        onClick={() => {
                          setEditingPlantId(plant.id || plant._id);
                          setPlantName(plant.name);
                          setPlantType(
                            plant.category || plant.type || ""
                          );
                          setWatering(
                            plant.wateringFrequency ||
                            plant.water ||
                            ""
                          );
                          setSunlight(plant.sunlight || "");
                          setDescription(plant.description || "");
                          setPlantImage(plant.image || "");
                          setPlantFile(null);
                          setPage("add");
                        }}
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-outline-danger"
                        onClick={() =>
                          deletePlant(plant.id || plant._id)
                        }
                      >
                        Delete
                      </button>

                    </div>

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </section>

    </div>
  );
}

export default MyPlants;