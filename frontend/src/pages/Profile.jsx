import { useState } from "react";

function Profile({ currentUser, setPage }) {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleChangePassword = async () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      alert("Please fill in all password fields.");
      return;
    }

    if (newPassword.length < 8) {
      alert("New password must be at least 8 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      alert("New passwords do not match.");
      return;
    }

    try {
  const response = await fetch(
    "http://localhost:5000/api/users/change-password",
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        userId: currentUser.id,
        currentPassword,
        newPassword
      })
    }
  );

  const data = await response.json();

  if (!response.ok) {
    alert(data.message);
    return;
  }

  alert("Password changed successfully!");

  setCurrentPassword("");
  setNewPassword("");
  setConfirmPassword("");

} catch (error) {
  console.error(error);
  alert("Something went wrong. Please try again.");
}
  };

  return (
    <div className="container py-5">

      <div className="row justify-content-center">
        <div className="col-md-7 col-lg-6">

          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">

              <div className="text-center mb-4">
                <div className="fs-1">🔒</div>

                <h2 className="fw-bold mt-2">
                  Change Password
                </h2>

                <p className="text-muted">
                  Update your PlantCare account password.
                </p>
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">
                  Current Password
                </label>

                <input
                  type="password"
                  className="form-control"
                  value={currentPassword}
                  onChange={(e) =>
                    setCurrentPassword(e.target.value)
                  }
                  placeholder="Enter current password"
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">
                  New Password
                </label>

                <input
                  type="password"
                  className="form-control"
                  value={newPassword}
                  onChange={(e) =>
                    setNewPassword(e.target.value)
                  }
                  placeholder="Enter new password"
                />
              </div>

              <div className="mb-4">
                <label className="form-label fw-semibold">
                  Confirm New Password
                </label>

                <input
                  type="password"
                  className="form-control"
                  value={confirmPassword}
                  onChange={(e) =>
                    setConfirmPassword(e.target.value)
                  }
                  placeholder="Confirm new password"
                />
              </div>

              <button
                type="button"
                className="btn btn-warning w-100 mb-3"
                onClick={handleChangePassword}
              >
                🔒 Change Password
              </button>

              <button
                type="button"
                className="btn btn-outline-secondary w-100"
                onClick={() => setPage("dashboard")}
              >
                ← Back to Dashboard
              </button>

            </div>
          </div>

        </div>
      </div>

    </div>
  );
}

export default Profile;