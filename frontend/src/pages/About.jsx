function About({ setPage }) {
  return (
    <div className="bg-light min-vh-100">

      {/* TOP NAVIGATION */}
      <div className="container pt-4">
        <div className="d-flex flex-wrap gap-2">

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


      {/* ABOUT HERO */}
      <section className="container py-5">

        <div className="row align-items-center g-5 py-lg-5">

          <div className="col-lg-6">

            <span className="badge rounded-pill text-bg-success px-3 py-2 mb-3">
              🌱 ABOUT PLANTCARE
            </span>

            <h1 className="display-3 fw-bold text-dark mb-4">
              Helping you
              <span className="text-success d-block">
                grow better.
              </span>
            </h1>

            <p className="lead text-secondary mb-4">
              PlantCare is a simple space for people who love
              plants and want an easier way to manage them.
            </p>

            <p className="text-secondary mb-4">
              From your first houseplant to a growing indoor
              garden, PlantCare keeps your collection,
              watering routine and important plant information
              organized in one place.
            </p>

            <button
              className="btn btn-success btn-lg px-4"
              onClick={() => setPage("register")}
            >
              Start Using PlantCare →
            </button>

          </div>


          {/* IMAGE */}
          <div className="col-lg-6">

            <div className="position-relative">

              <img
                src="https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=900&q=85"
                alt="Green plants"
                className="img-fluid rounded-5 shadow-lg w-100"
                style={{
                  height: "500px",
                  objectFit: "cover"
                }}
              />

              <div
                className="position-absolute bottom-0 end-0 m-4 bg-white rounded-4 shadow p-3"
              >
                <div className="fw-bold">
                  🌿 Your Plant Collection
                </div>

                <small className="text-secondary">
                  Everything organized in one place
                </small>
              </div>

            </div>

          </div>

        </div>

      </section>


      {/* VALUES */}
      <section className="container pb-5">

        <div className="text-center mb-5">

          <span className="text-success fw-semibold">
            WHAT WE BELIEVE
          </span>

          <h2 className="display-6 fw-bold mt-2">
            Plant care should be simple.
          </h2>

          <p className="text-secondary">
            Designed around the things plant owners actually need.
          </p>

        </div>


        <div className="row g-4">

          <div className="col-md-4">
            <div className="bg-white rounded-4 shadow-sm p-4 h-100">

              <div
                className="bg-success-subtle rounded-4 d-flex align-items-center justify-content-center mb-4"
                style={{
                  width: "60px",
                  height: "60px",
                  fontSize: "28px"
                }}
              >
                🌱
              </div>

              <h3 className="h4 fw-bold">
                Grow With Confidence
              </h3>

              <p className="text-secondary mb-0">
                Keep important plant information organized
                so you can care for your plants with confidence.
              </p>

            </div>
          </div>


          <div className="col-md-4">
            <div className="bg-white rounded-4 shadow-sm p-4 h-100">

              <div
                className="bg-primary-subtle rounded-4 d-flex align-items-center justify-content-center mb-4"
                style={{
                  width: "60px",
                  height: "60px",
                  fontSize: "28px"
                }}
              >
                💧
              </div>

              <h3 className="h4 fw-bold">
                Stay Consistent
              </h3>

              <p className="text-secondary mb-0">
                Track watering and everyday care routines
                without making plant care complicated.
              </p>

            </div>
          </div>


          <div className="col-md-4">
            <div className="bg-white rounded-4 shadow-sm p-4 h-100">

              <div
                className="bg-warning-subtle rounded-4 d-flex align-items-center justify-content-center mb-4"
                style={{
                  width: "60px",
                  height: "60px",
                  fontSize: "28px"
                }}
              >
                ☀️
              </div>

              <h3 className="h4 fw-bold">
                Keep Plants Happy
              </h3>

              <p className="text-secondary mb-0">
                Store sunlight and care information to help
                every plant get the attention it needs.
              </p>

            </div>
          </div>

        </div>

      </section>


      {/* BOTTOM CTA */}
      <section className="container pb-5">

        <div className="bg-success text-white rounded-5 p-4 p-md-5">

          <div className="row align-items-center g-4">

            <div className="col-md-8">

              <h2 className="fw-bold mb-2">
                Ready to build your plant collection?
              </h2>

              <p className="text-white-50 mb-0">
                Start organizing your plants with PlantCare.
              </p>

            </div>

            <div className="col-md-4 text-md-end">

              <button
                className="btn btn-success btn-lg px-4"
                onClick={() => setPage("register")}
              >
                Get Started →

              </button>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}

export default About;