function Home({ setPage }) {
  return (
    <div className="bg-light">

      {/* HERO SECTION */}
      <section className="container py-5">
        <div className="row align-items-center g-5 py-lg-5">

          <div className="col-lg-6">

            <span className="badge rounded-pill text-bg-success px-3 py-2 mb-3">
              🌿 SMART PLANT CARE
            </span>

            <h1 className="display-3 fw-bold text-dark mb-4">
              Take care of your
              <span className="text-success d-block">
                green friends.
              </span>
            </h1>

            <p className="lead text-secondary mb-4">
              PlantCare helps you organize your plants, remember
              their watering routine and keep track of everything
              they need to grow beautifully.
            </p>

            <div className="d-flex flex-wrap gap-3 mb-5">

              <button
                className="btn btn-success btn-lg px-4"
                onClick={() => setPage("register")}
              >
                Get Started →
              </button>

              <button
                className="btn btn-outline-success btn-lg px-4"
                onClick={() => setPage("about")}
              >
                Explore PlantCare
              </button>

            </div>

            {/* SMALL STATS */}
            <div className="row g-3">

              <div className="col-4">
                <div className="bg-white rounded-4 p-3 shadow-sm h-100">
                  <h3 className="fw-bold text-success mb-1">100+</h3>
                  <small className="text-secondary">
                    Plant Types
                  </small>
                </div>
              </div>

              <div className="col-4">
                <div className="bg-white rounded-4 p-3 shadow-sm h-100">
                  <h3 className="fw-bold text-success mb-1">24/7</h3>
                  <small className="text-secondary">
                    Care Tracking
                  </small>
                </div>
              </div>

              <div className="col-4">
                <div className="bg-white rounded-4 p-3 shadow-sm h-100">
                  <h3 className="fw-bold text-success mb-1">Easy</h3>
                  <small className="text-secondary">
                    To Manage
                  </small>
                </div>
              </div>

            </div>

          </div>


          {/* HERO IMAGE */}
          <div className="col-lg-6">

            <div className="position-relative">

              <img
                src="https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=1000&q=85"
                alt="Green plant"
                className="img-fluid rounded-5 shadow-lg w-100"
                style={{
                  height: "520px",
                  objectFit: "cover"
                }}
              />

              <div
                className="position-absolute bottom-0 start-0 m-4 bg-white rounded-4 shadow p-3 d-flex align-items-center gap-3"
              >
                <div
                  className="bg-success-subtle rounded-circle d-flex align-items-center justify-content-center"
                  style={{
                    width: "52px",
                    height: "52px",
                    fontSize: "24px"
                  }}
                >
                  🌱
                </div>

                <div>
                  <strong className="d-block">
                    Plant Health
                  </strong>

                  <small className="text-success">
                    ● Looking great!
                  </small>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>


      {/* FEATURES */}
      <section className="container py-5">

        <div className="text-center mb-5">

          <span className="text-success fw-semibold">
            WHY PLANTCARE?
          </span>

          <h2 className="display-6 fw-bold mt-2">
            Everything your plants need.
          </h2>

          <p className="text-secondary">
            Simple tools that make everyday plant care easier.
          </p>

        </div>


        <div className="row g-4">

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
                Watering Tracking
              </h3>

              <p className="text-secondary mb-0">
                Keep track of your watering routine and never
                forget an important care day.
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
                Sunlight Information
              </h3>

              <p className="text-secondary mb-0">
                Store sunlight requirements and help your plants
                receive the right amount of light.
              </p>

            </div>
          </div>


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
                🌿
              </div>

              <h3 className="h4 fw-bold">
                Plant Collection
              </h3>

              <p className="text-secondary mb-0">
                Keep your entire plant collection organized and
                easy to access.
              </p>

            </div>
          </div>

        </div>
      </section>


      {/* CALL TO ACTION */}
      <section className="container py-5 mb-4">

        <div className="bg-success text-white rounded-5 p-4 p-md-5 shadow">

          <div className="row align-items-center g-4">

            <div className="col-md-8">

              <span className="text-white-50 fw-semibold">
                READY TO START?
              </span>

              <h2 className="display-6 fw-bold mt-2 mb-2">
                Give your plants the care they deserve.
              </h2>

              <p className="mb-0 text-white-50">
                Create your collection and start managing
                your plants today.
              </p>

            </div>

            <div className="col-md-4 text-md-end">

              <button
                className="btn btn-light btn-lg px-4"
                onClick={() => setPage("register")}
              >
                Create Free Account →
              </button>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}

export default Home;