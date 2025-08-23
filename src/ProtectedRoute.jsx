import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

export const ProtectedRoute = ({ children }) => {
  const userCreated = useSelector((state) => state.user.userCreated);
  return userCreated ? children : <Navigate to="/" />;
};
