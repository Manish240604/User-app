import axios from "axios";
import { useNavigate } from "react-router-dom";

function RegisterUser() {

  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();

    const payload = {
      email: document.getElementById("email").value,
      firstname: document.getElementById("firstname").value,
      lastname: document.getElementById("lastname").value,
      age: document.getElementById("age").value,
      phonenumber: document.getElementById("phone").value,
      password: document.getElementById("password").value
    };

    axios.post("http://user-api-env.eba-dsmvcpf4.eu-north-1.elasticbeanstalk.com/users", payload)
      .then(() => alert("User Registered Successfully!"))
      .catch(err => console.log(err));
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
  <div className="card shadow p-4" style={{ width: "450px" }}>
    
    <h3 className="text-center mb-4">User Registration</h3>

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
          type="text"
          className="form-control" 
          id="firstname" 
          placeholder="First Name" 
          required
        />
      </div>

      <div className="mb-3">
        <input 
          type="text"
          className="form-control" 
          id="lastname" 
          placeholder="Last Name" 
          required
        />
      </div>

      <div className="mb-3">
        <input 
          type="number"
          className="form-control" 
          id="age" 
          placeholder="Age" 
          required
        />
      </div>

      <div className="mb-3">
        <input 
          type="tel"
          className="form-control" 
          id="phone" 
          placeholder="Phone Number" 
          required
        />
      </div>

      <div className="mb-3">
        <input 
          type="password"
          className="form-control" 
          id="password" 
          placeholder="Password" 
          required
        />
      </div>

      <button className="btn btn-primary w-100 mb-2" onClick={handleRegister}>
        Register
      </button>
    </form>

    <button
      className="btn btn-warning w-100 mb-2"
      onClick={() => navigate("/change-password")}
    >
      Change Password
    </button>

    <button
      className="btn btn-secondary w-100"
      onClick={() => navigate("/users")}
    >
      View Users
    </button>

  </div>
</div>
  );
}

export default RegisterUser;