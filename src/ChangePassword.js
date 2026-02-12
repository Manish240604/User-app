import axios from "axios";
import { useNavigate } from "react-router-dom";

function ChangePassword() {

  const navigate = useNavigate();

  const handleChangePassword = (e) => {
    e.preventDefault();

    const payload = {
      email: document.getElementById("email").value,
      currentPassword: document.getElementById("currentPassword").value,
      newPassword: document.getElementById("newPassword").value
    };

    axios.patch("http://user-api-env.eba-dsmvcpf4.eu-north-1.elasticbeanstalk.com/users/change-password", payload)
      .then(res => {
        alert(res.data);
      })
      .catch(err => console.log(err));
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card shadow p-4" style={{ width: "450px" }}>
        
        <h3 className="text-center mb-4">Change Password</h3>

        <form>
          <div className="mb-3">
            <input
              type="email"
              className="form-control"
              id="email"
              placeholder="Email"
              required
            />
          </div>

          <div className="mb-3">
            <input
              type="password"
              className="form-control"
              id="currentPassword"
              placeholder="Current Password"
              required
            />
          </div>

          <div className="mb-3">
            <input
              type="password"
              className="form-control"
              id="newPassword"
              placeholder="New Password"
              required
            />
          </div>

          <button
            className="btn btn-success w-100 mb-2"
            onClick={handleChangePassword}
          >
            Update Password
          </button>
        </form>

        <button
          className="btn btn-secondary w-100"
          onClick={() => navigate("/")}
        >
          Back to Registration
        </button>

      </div>
    </div>
  );
}

export default ChangePassword;