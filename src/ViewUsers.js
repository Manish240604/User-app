import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function ViewUsers() {

  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://user-api-env.eba-dsmvcpf4.eu-north-1.elasticbeanstalk.com/users")
      .then(res => setUsers(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="container py-5">

      <h2 className="text-center mb-5 fw-bold">All Users</h2>

      <div className="row g-4">

        {users.map(user => (
          <div className="col-md-6 col-lg-4" key={user.email}>
            
            <div
              className="card border-0 shadow-lg p-3 h-100"
              style={{
                borderRadius: "20px",
                transition: "transform 0.2s ease, box-shadow 0.2s ease"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-5px)";
                e.currentTarget.style.boxShadow = "0 15px 25px rgba(0,0,0,0.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "";
              }}
            >

              <div className="card-body d-flex flex-column">

                <h5 className="fw-bold text-dark mb-3">
                  {user.firstname} {user.lastname}
                </h5>

                <div className="mb-2">
                  <small className="text-muted">Email</small>
                  <div className="text-break">{user.email}</div>
                </div>

                <div className="mb-3">
                  <small className="text-muted">Phone</small>
                  <div>{user.phonenumber}</div>
                </div>

                <div className="mt-auto">
                  <button className="btn btn-outline-danger btn-sm w-100 rounded-pill">
                    Delete
                  </button>
                </div>

              </div>

            </div>

          </div>
        ))}

      </div>

      <div className="text-center mt-5">
        <button
          className="btn btn-secondary px-4 rounded-pill"
          onClick={() => navigate("/")}
        >
          Back
        </button>
      </div>

    </div>
  );
}

export default ViewUsers;