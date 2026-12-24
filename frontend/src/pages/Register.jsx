function Register({
  name,
  setName,
  email,
  setEmail,
  registerPassword,
  setRegisterPassword,
  confirmPassword,
  setConfirmPassword,
  handleRegister,
  setPage
}) {  return (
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
                🌱
              </div>

              <span className="text-success fw-semibold">
                JOIN PLANTCARE
              </span>

              <h1 className="display-6 fw-bold mt-2">
                Create your account
              </h1>

              <p className="text-secondary">
                Start building your personal plant collection.
              </p>

            </div>


            <div className="bg-white rounded-5 shadow-sm p-4 p-md-5">

              <form onSubmit={handleRegister}>

                {/* NAME */}
                <div className="mb-4">

                  <label className="form-label fw-semibold">
                    Your Name
                  </label>

                  <input
                    type="text"
                    className="form-control form-control-lg"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />

                </div>


                {/* EMAIL */}
                <div className="mb-4">

                  <label className="form-label fw-semibold">
                    Email Address
                  </label>

                  <input
                    type="email"
                    className="form-control form-control-lg"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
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
                    placeholder="Create a password"
                    value={registerPassword}
onChange={(e) => setRegisterPassword(e.target.value)}                    required
                  />

                </div>

{/* CONFIRM PASSWORD */}
<div className="mb-4">

  <label className="form-label fw-semibold">
    Confirm Password
  </label>

  <input
    type="password"
    className="form-control form-control-lg"
    placeholder="Confirm your password"
    value={confirmPassword}
    onChange={(e) => setConfirmPassword(e.target.value)}
    required
  />

</div>
                <button
                  type="submit"
                  className="btn btn-success btn-lg w-100"
                >
                  Create Account →
                </button>

              </form>


              {/* LOGIN */}
              <div className="text-center mt-4 pt-4 border-top">

                <p className="text-secondary mb-2">
                  Already have an account?
                </p>

                <button
                  className="btn btn-outline-success"
                  onClick={() => setPage("login")}
                >
                  Login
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

export default Register;