import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import { toast } from 'react-toastify';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        toast.info("Logged out successfully");
        navigate('/login');
    };

    return (
        <nav className="bg-blue-600 p-4 text-white shadow-md">
            <div className="container mx-auto flex justify-between items-center">
                <Link to="/" className="text-xl font-bold">EventPlatform</Link>
                
                <div className="flex gap-4 items-center">
                    {user ? (
                        <>
                            <span className="font-light">Hello, {user.name} ({user.role})</span>
                            <Link to="/dashboard" className="hover:text-gray-200">Dashboard</Link>
                            
                            {/* ROLE CHECK: Only Managers see 'Create Event' */}
                            {user.role === 'manager' && (
                                <Link to="/create-event" className="hover:text-gray-200 font-semibold text-yellow-300">
                                    + Create Event
                                </Link>
                            )}

                            <button 
                                onClick={handleLogout} 
                                className="bg-red-500 px-3 py-1 rounded hover:bg-red-600 transition"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="hover:text-gray-200">Login</Link>
                            <Link to="/register" className="hover:text-gray-200">Register</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;