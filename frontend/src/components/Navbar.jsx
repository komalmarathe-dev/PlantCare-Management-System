function Navbar({ currentUser, handleLogout, setPage }) {
 

  return (
    <nav className="navbar navbar-expand-lg bg-white border-bottom sticky-top">
      <div className="container py-2">

        <button
          className="navbar-brand border-0 bg-transparent fw-bold fs-4 text-success"
          onClick={() => setPage("home")}
        >
          🌿 PlantCare
        </button>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#plantCareNavbar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
  className="collapse navbar-collapse bg-white"
  id="plantCareNavbar"
>
          <div className="navbar-nav ms-auto align-items-lg-center gap-lg-2">

            <button
              className="nav-link btn"
              onClick={() => setPage("home")}
            >
              Home
            </button>

            <button
              className="nav-link btn"
              onClick={() => setPage("about")}
            >
              About
            </button>
{currentUser && (
  <>

    {/* ADMIN NAVBAR */}
    {currentUser.role === "admin" && (
      <>
        <button
          className="nav-link btn"
          onClick={() => setPage("admin")}
        >
          Admin Dashboard
        </button>

        <button
          className="nav-link btn"
          onClick={() => setPage("admin-users")}
        >
          Manage Users
        </button>

        <button
          className="nav-link btn"
          onClick={() => setPage("admin-plants")}
        >
          All Plants
        </button>

        <button
          type="button"
          className="btn btn-outline-danger px-3"
          onClick={handleLogout}
        >
          Logout
        </button>
      </>
    )}

    {/* NORMAL USER NAVBAR - OLD CODE */}
    {currentUser.role !== "admin" && (
      <>
        <button
          className="nav-link btn"
          onClick={() => setPage("dashboard")}
        >
          Dashboard
        </button>

        <button
          className="nav-link btn"
          onClick={() => setPage("profile")}
        >
          Profile
        </button>

        <button
          className="nav-link btn"
          onClick={() => setPage("plants")}
        >
          My Plants
        </button>

        <button
          className="btn btn-success px-3"
          onClick={() => setPage("add")}
        >
          + Add Plant
        </button>

        <button
          type="button"
          className="btn btn-outline-danger px-3"
          onClick={handleLogout}
        >
          Logout
        </button>
      </>
    )}

  </>
)}

            {!currentUser && (
              <>
                <button
                  className="btn btn-outline-success px-3"
                  onClick={() => setPage("login")}
                >
                  Login
                </button>

                <button
                  className="btn btn-success px-3"
                  onClick={() => setPage("register")}
                >
                  Register
                </button>
              </>
            )}

          </div>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;