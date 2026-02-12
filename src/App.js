import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import RegisterUser from "./RegisterUser";
import ViewUsers from "./ViewUsers";
import ChangePassword from "./ChangePassword";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<RegisterUser />} />
        <Route path="/users" element={<ViewUsers />} />
        <Route path="/change-password" element={<ChangePassword />} />
      </Routes>
    </Router>
  );
}

export default App;