import { useState } from "react";

function ForgotPassword({ setPage, setResetEmail }) {
  const [email, setEmail] = useState("");
const handleForgotPassword = async () => {
  if (!email) {
    alert("Please enter your email address.");
    return;
  }

  try {
    const response = await fetch(
      "http://localhost:5000/api/users/forgot-password",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: email
        })
      }
    );

    const data = await response.json();

  if (!response.ok) {
  alert(data.message);
  return;
}

setResetEmail(email);
setPage("reset-password");

} catch (error) {
    console.error(error);
    alert("Something went wrong.");
  }
};
  return (    <div className="container py-5">

      <div className="row justify-content-center">
        <div className="col-md-6">

          <div className="card shadow-sm border-0">
            <div className="card-body p-4">

              <h2 className="text-center mb-3">
                Forgot Password
              </h2>

              <p className="text-muted text-center">
                Enter your email to reset your password.
              </p>

              <div className="mb-3">
                <label className="form-label">
                  Email Address
                </label>

               <input
  type="email"
  className="form-control"
  placeholder="Enter your email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>
              </div>

              <button
  className="btn btn-success w-100"
  type="button"
  onClick={handleForgotPassword}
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

export default ForgotPassword;