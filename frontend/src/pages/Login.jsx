function Login({
  loginEmail,
  setLoginEmail,
  loginPassword,
  setLoginPassword,
  handleLogin,
  setPage
}) {
    return (
    <div className="bg-light min-vh-100">

      <section className="container py-5">

        <div className="row justify-content-center">

          <div className="col-12 col-md-8 col-lg-5">

            <div className="text-center mb-4">

              <div
                className="bg-success-subtle rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center"
                style={{
                  width: "70px",
                  height: "70px",
                  fontSize: "32px"
                }}
              >
                🌿
              </div>

              <span className="text-success fw-semibold">
                WELCOME BACK
              </span>

              <h1 className="display-6 fw-bold mt-2">
                Login to PlantCare
              </h1>

              <p className="text-secondary">
                Continue taking care of your plants.
              </p>

            </div>


            <div className="bg-white rounded-5 shadow-sm p-4 p-md-5">

              <form onSubmit={handleLogin}>

                {/* EMAIL */}
                <div className="mb-4">

                  <label className="form-label fw-semibold">
                    Email Address
                  </label>

                  <input
                    type="email"
                    className="form-control form-control-lg"
                    placeholder="you@example.com"
                    value={loginEmail}
onChange={(e) => setLoginEmail(e.target.value)}
                    required
                  />

                </div>


                {/* PASSWORD */}
                <div className="mb-4">

                  <label className="form-label fw-semibold">
                    Password
                  </label>

                  <input
                    type="password"
                    className="form-control form-control-lg"
                    placeholder="Enter your password"
                    value={loginPassword}
onChange={(e) => setLoginPassword(e.target.value)}
                    required
                  />

<button
  type="button"
  className="btn btn-link text-success p-0"
  onClick={() => setPage("forgot-password")}
>
  Forgot Password?
</button>
                </div>


                {/* LOGIN */}
                <button
                  type="submit"
                  className="btn btn-success btn-lg w-100"
                >
                  Login →
                </button>

              </form>


              {/* REGISTER */}
              <div className="text-center mt-4 pt-4 border-top">

                <p className="text-secondary mb-2">
                  Don't have an account?
                </p>

                <button
                  className="btn btn-outline-success"
                  onClick={() => setPage("register")}
                >
                  Create Account
                </button>

              </div>

            </div>


            {/* BACK */}
            <div className="text-center mt-4">

              <button
                className="btn btn-link text-success text-decoration-none"
                onClick={() => setPage("home")}
              >
                ← Back to Home
              </button>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}

export default Login;