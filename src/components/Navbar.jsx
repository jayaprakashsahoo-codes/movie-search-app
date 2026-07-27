import { Link } from "react-router-dom";


function Navbar() {
  return (
    <nav
    className="w-full sticky top-0 z-10 p-4 flex gap-6 items-center bg-gray-800 shadow-md"
    >
        <Link to="/" className="text-white font-semibold hover:text-red-500 transition-colors">Home</Link>
        <Link to="/favorites" className="text-white font-semibold hover:text-red-500 transition-colors">Favorites</Link>
    </nav>
  );
}

export default Navbar;