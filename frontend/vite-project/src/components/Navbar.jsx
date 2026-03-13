import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav className="bg-gray-800 px-10 py-4 flex justify-between items-center">

            <h1 className="text-2xl font-bold text-blue-500">
                SmartGym
            </h1>

            <div className="space-x-6">

                <Link to="/" className="hover:text-blue-400">
                    Plans
                </Link>

                <Link to="/dashboard" className="hover:text-blue-400">
                    Dashboard
                </Link>

                <Link to="/admin" className="hover:text-blue-400">
                    Admin
                </Link>
                <Link to="/login" className="hover:text-blue-400">
                    Login
                </Link>

            </div>

        </nav>
    );
}

export default Navbar;