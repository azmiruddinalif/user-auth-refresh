import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import CreateUser from "./creater-users";
import Users from "./users";
import Navbar from "./components/Navbar";
import { ProtectedRoute } from "./ProtectedRoute";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<CreateUser />} />
        <Route path="/users" element={<Users />} />
      </Routes>
    </Router>
  );
}

export default App;
