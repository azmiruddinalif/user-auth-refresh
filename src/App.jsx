import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import CreateUser from "./creater-users";
import Navbar from "./components/Navbar";
import { lazy, Suspense } from "react";
const Users = lazy(() => import("./users"));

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
