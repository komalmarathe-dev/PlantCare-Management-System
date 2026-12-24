function AdminUsers({
  adminUsers,
  setAdminUsers,
  userSearch,
  setUserSearch,
  setPage
}) {
  return (
    <section className="inner-page">

      <div className="form-wrapper">

        <div className="form-heading">
          <span className="eyebrow">
            ADMIN PANEL
          </span>

          <h1>Manage Users</h1>

          <p>
            View and manage PlantCare users.
          </p>

          <button
            className="primary-btn"
            onClick={() => setPage("admin")}
          >
            ← Back to Admin Dashboard
          </button>
        </div>

        <div className="dashboard-bottom">

          <h2>Users</h2>

          <div
            className="users-search-box"
            style={{
              width: "100%",
              maxWidth: "650px",
              height: "52px",
              display: "flex",
              alignItems: "center",
              gap: "12px",
              background: "white",
              border: "1px solid #d5e1da",
              borderRadius: "12px",
              padding: "0 15px",
              margin: "20px 0 25px",
              boxSizing: "border-box"
            }}
          >

            <span className="users-search-icon">⌕</span>

            <input
              type="text"
              placeholder="Search users by name or email..."
              style={{
                flex: 1,
                width: "100%",
                height: "100%",
                border: "none",
                outline: "none",
                background: "transparent",
                fontSize: "14px",
                color: "#183b2d",
                boxSizing: "border-box"
              }}
              value={userSearch}
              onChange={(e) => setUserSearch(e.target.value)}
            />

            {userSearch && (
              <button
                className="users-search-clear"
                onClick={() => setUserSearch("")}
                type="button"
              >
                ×
              </button>
            )}

          </div>

          <div className="users-grid">

            {adminUsers.length === 0 ? (
              <p>No users found.</p>
            ) : (
              adminUsers
                .filter((user) =>
                  user.name
                    .toLowerCase()
                    .includes(userSearch.toLowerCase()) ||
                  user.email
                    .toLowerCase()
                    .includes(userSearch.toLowerCase())
                )
                .map((user) => (
                  <div
                    className="user-card"
                    key={user._id}
                  >

                    <strong>{user.name}</strong>

                    <p>{user.email}</p>

                    <p>Role: {user.role}</p>

                    <button
                      className="delete-user-btn"
                      onClick={async () => {

                        if (
                          !window.confirm(
                            "Are you sure you want to delete this user?"
                          )
                        ) {
                          return;
                        }

                        try {
                          const response = await fetch(
                            `http://localhost:5000/api/users/${user._id}`,
                            {
                              method: "DELETE"
                            }
                          );

                          const data = await response.json();

                          if (response.ok) {
                            setAdminUsers(
                              adminUsers.filter(
                                (item) => item._id !== user._id
                              )
                            );

                            alert(data.message);
                          } else {
                            alert(data.message);
                          }

                        } catch (error) {
                          console.error(
                            "Delete user error:",
                            error
                          );

                          alert("Failed to delete user");
                        }
                      }}
                    >
                      🗑️ Delete
                    </button>

                  </div>
                ))
            )}

          </div>

        </div>

      </div>

    </section>
  );
}

export default AdminUsers;