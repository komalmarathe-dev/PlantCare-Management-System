function Dashboard({ plants, setPage }) {
  return (
    <div
  className="min-vh-100"
  style={{ background: "#f6faf7" }}
>

      {/* HEADER */}
      <section className="container pt-5">

        <div
  className="rounded-5 p-4 p-md-5 shadow-sm"
  style={{
    background: "#eaf5ef",
    color: "#1f3b2d",
    border: "1px solid #d5e8dc"
  }}
>

          <div className="row align-items-center g-4">

            <div className="col-md-8">

              <span className="badge rounded-pill bg-success px-3 py-2 mb-3">
                🌿 YOUR PLANT SPACE
              </span>

              <h1
  className="display-5 fw-bold mb-2"
  style={{ color: "#1f3b2d" }}
>
                Welcome back!
              </h1>

              <p className="text-secondary mb-0">
  Keep your plants healthy, organized and growing.
</p>

            </div>

            <div className="col-md-4 text-md-end">

              <button
                className="btn btn-success btn-lg px-4"
                onClick={() => setPage("add")}
              >
                + Add Plant
              </button>

            </div>

          </div>

        </div>

      </section>


      {/* CARE OVERVIEW */}
      <section className="container py-5">

        <div className="d-flex justify-content-between align-items-end mb-4">

          <div>
            <span className="text-success fw-semibold">
              OVERVIEW
            </span>

            <h2 className="fw-bold mt-1 mb-0">
              Plant care at a glance
            </h2>
          </div>

        </div>


        <div className="row g-4">

          <div className="col-md-4">

            <div className="bg-white rounded-4 shadow-sm p-4 h-100">

              <div className="d-flex justify-content-between align-items-start">

                <div>
                  <small className="text-secondary">
                    MY PLANTS
                  </small>

                  <h2 className="display-6 fw-bold mt-2 mb-1">
                    {plants.length}
                  </h2>

                  <p className="text-secondary mb-0">
                    Plants in your collection
                  </p>
                </div>

                <span
                  className="bg-success-subtle rounded-4 d-flex align-items-center justify-content-center"
                  style={{
                    width: "55px",
                    height: "55px",
                    fontSize: "25px"
                  }}
                >
                  🌿
                </span>

              </div>

            </div>

          </div>


          <div className="col-md-4">

            <div className="bg-white rounded-4 shadow-sm p-4 h-100">

              <div className="d-flex justify-content-between align-items-start">

                <div>
                  <small className="text-secondary">
                    WATERING
                  </small>

                  <h2 className="h3 fw-bold mt-2 mb-1">
                    Stay Consistent
                  </h2>

                  <p className="text-secondary mb-0">
                    Keep your watering routine on track.
                  </p>
                </div>

                <span
                  className="bg-primary-subtle rounded-4 d-flex align-items-center justify-content-center"
                  style={{
                    width: "55px",
                    height: "55px",
                    fontSize: "25px"
                  }}
                >
                  💧
                </span>

              </div>

            </div>

          </div>


          <div className="col-md-4">

            <div className="bg-white rounded-4 shadow-sm p-4 h-100">

              <div className="d-flex justify-content-between align-items-start">

                <div>
                  <small className="text-secondary">
                    SUNLIGHT
                  </small>

                  <h2 className="h3 fw-bold mt-2 mb-1">
                    Check Your Plants
                  </h2>

                  <p className="text-secondary mb-0">
                    Review each plant's light needs.
                  </p>
                </div>

                <span
                  className="bg-warning-subtle rounded-4 d-flex align-items-center justify-content-center"
                  style={{
                    width: "55px",
                    height: "55px",
                    fontSize: "25px"
                  }}
                >
                  ☀️
                </span>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* PLANT COLLECTION */}
      <section className="container pb-5">

        <div className="d-flex justify-content-between align-items-end mb-4">

          <div>
            <span className="text-success fw-semibold">
              COLLECTION
            </span>

            <h2 className="fw-bold mt-1 mb-0">
              Your plants
            </h2>
          </div>

          {plants.length > 0 && (
            <button
              className="btn btn-outline-success"
              onClick={() => setPage("plants")}
            >
              View All →
            </button>
          )}

        </div>


        {plants.length === 0 ? (

          <div className="bg-white rounded-5 shadow-sm text-center p-5">

            <div
              className="bg-success-subtle rounded-circle mx-auto mb-4 d-flex align-items-center justify-content-center"
              style={{
                width: "85px",
                height: "85px",
                fontSize: "40px"
              }}
            >
              🌱
            </div>

            <h3 className="fw-bold">
              Your collection is empty
            </h3>

            <p className="text-secondary mb-4">
              Add your first plant and start building
              your personal collection.
            </p>

            <button
              className="btn btn-success btn-lg px-4"
              onClick={() => setPage("add")}
            >
              + Add Your First Plant
            </button>

          </div>

        ) : (

          <div className="row g-4">

            {plants.slice(0, 4).map((plant) => (

              <div
                className="col-sm-6 col-lg-3"
                key={plant._id || plant.id}
              >

                <div className="card border-0 rounded-4 shadow-sm overflow-hidden h-100">

                  <div
                    className="bg-success-subtle"
                    style={{ height: "190px" }}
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
                        style={{ fontSize: "50px" }}
                      >
                        🌿
                      </div>
                    )}

                  </div>


                  <div className="card-body p-4">

                    <small className="text-success fw-semibold">
                      {plant.category || "Indoor Plant"}
                    </small>

                    <h3 className="h5 fw-bold mt-2 mb-3">
                      {plant.name}
                    </h3>

                    <div className="border-top pt-3">

                      <div className="d-flex justify-content-between">

                        <small className="text-secondary">
                          💧 Water
                        </small>

                        <small className="fw-semibold">
                          {plant.wateringFrequency || "Regular"}
                        </small>

                      </div>

                    </div>

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </section>


      {/* QUICK ACTIONS */}
      <section className="container pb-5">

        <div
  className="rounded-5 p-4 p-md-5"
  style={{
    background: "#eaf5ef",
    color: "#1f3b2d",
    border: "1px solid #d5e8dc"
  }}
>
          <div className="row align-items-center g-4">

            <div className="col-md-6">

              <span className="text-success fw-semibold">
                QUICK ACTION
              </span>

              <h2 className="fw-bold mt-2">
                Keep growing your collection.
              </h2>

             <p className="text-secondary mb-0">
  Add another plant or explore everything
  already in your collection.
</p>

            </div>

           <div className="col-md-6">

  <div className="d-flex gap-2 justify-content-md-end">

    <button
      className="btn btn-success btn-lg"
      onClick={() => setPage("add")}
    >
      + Add Plant
    </button>

    <button
      className="btn btn-outline-success btn-lg"
      onClick={() => setPage("plants")}
    >
      My Plants
    </button>

  </div>

</div>
          </div>

        </div>

      </section>

    </div>
  );
}

export default Dashboard;