import { useState } from "react";

function ResetPassword({ setPage, email }) {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleResetPassword = async () => {
    if (!newPassword || !confirmPassword) {
      alert("Please fill in all fields.");
      return;
    }

    if (newPassword.length < 8) {
      alert("Password must be at least 8 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    try {
  const response = await fetch(
    "http://localhost:5000/api/users/reset-password",
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email: email,
        newPassword: newPassword
      })
    }
  );

  const data = await response.json();

  if (!response.ok) {
    alert(data.message);
    return;
  }

  alert(data.message);

  setPage("login");

} catch (error) {
  console.error(error);
  alert("Something went wrong.");
}
  };

  return (
    <div className="container py-5">

      <div className="row justify-content-center">
        <div className="col-md-6">

          <div className="card shadow-sm border-0">
            <div className="card-body p-4">

              <h2 className="text-center mb-3">
                Reset Password
              </h2>

              <p className="text-muted text-center">
                Create a new password for your account.
              </p>

              <div className="mb-3">
                <label className="form-label">
                  New Password
                </label>

                <input
                  type="password"
                  className="form-control"
                  placeholder="Enter new password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
              </div>

              <div className="mb-4">
                <label className="form-label">
                  Confirm Password
                </label>

                <input
                  type="password"
                  className="form-control"
                  placeholder="Confirm new password"
                  value={confirmPassword}
                  onChange={(e) =>
                    setConfirmPassword(e.target.value)
                  }
                />
              </div>

              <button
                className="btn btn-success w-100"
                type="button"
                onClick={handleResetPassword}
              >
                Reset Password
              </button>

              <button
                className="btn btn-outline-secondary w-100 mt-3"
                type="button"
                onClick={() => setPage("login")}
              >
                ← Back to Login
              </button>

            </div>

          </div>

        </div>
      </div>

    </div>
  );
}

export default ResetPassword;