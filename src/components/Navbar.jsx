import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

export default function Navbar() {
  const userCreated = useSelector((state) => state.user.userCreated);

  return (
    <nav className="bg-gray-800 text-white p-4 flex justify-between items-center">
      <div className="text-xl font-bold">MyApp</div>
      <div className="flex gap-4">
        <Link to="/" className="hover:text-gray-300 transition">
          Home
        </Link>
        {userCreated && (
          <Link to="/users" className="hover:text-gray-300 transition">
            Users
          </Link>
        )}
      </div>
    </nav>
  );
}
