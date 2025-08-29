import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import CreateUser from "./creater-users";
import Users from "./users";
import Navbar from "./components/Navbar";
import { Suspense } from "react";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<CreateUser />} />
        <Route
          path="/users"
          element={
            <Suspense fallback={<p>loading....</p>}>
              <Users />
            </Suspense>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
