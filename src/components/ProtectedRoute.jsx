import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
  const user = localStorage.getItem("skyflixUser");
  return user ? children : <Navigate to="/login" replace />;
}

export default ProtectedRoute;
