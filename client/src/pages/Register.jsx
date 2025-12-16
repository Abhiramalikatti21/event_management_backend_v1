import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import API from '../api/axios';
import { toast } from 'react-toastify';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    // 1. Add state for Role (default is 'user')
    const [role, setRole] = useState('user'); 
    
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // 2. Include 'role' in the backend request
            const { data } = await API.post('/auth/register', { 
                name, 
                email, 
                password, 
                role 
            });
            
            login(data);
            toast.success("Registration Successful!");
            navigate('/dashboard');
        } catch (error) {
            toast.error(error.response?.data?.message || "Registration failed");
        }
    };

    return (
        <div className="flex justify-center items-center h-screen bg-gray-100">
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded shadow-md w-96">
                <h2 className="text-2xl font-bold mb-6 text-center">Register</h2>
                
                <input
                    type="text"
                    placeholder="Name"
                    className="w-full p-2 mb-4 border rounded"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />
                
                <input
                    type="email"
                    placeholder="Email"
                    className="w-full p-2 mb-4 border rounded"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                
                <input
                    type="password"
                    placeholder="Password"
                    className="w-full p-2 mb-4 border rounded"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                {/* 3. Role Selection (Radio Buttons) */}
                <div className="mb-6">
                    <label className="block text-gray-700 font-medium mb-2">Register as:</label>
                    
                    {/* Option 1: User */}
                    <div className="flex items-center mb-2">
                        <input
                            type="radio"
                            id="user"
                            name="role"
                            value="user"
                            checked={role === 'user'}
                            onChange={(e) => setRole(e.target.value)}
                            className="mr-2 h-4 w-4"
                        />
                        <label htmlFor="user" className="text-gray-700">User (View & RSVP)</label>
                    </div>

                    {/* Option 2: Manager */}
                    <div className="flex items-center">
                        <input
                            type="radio"
                            id="manager"
                            name="role"
                            value="manager"
                            checked={role === 'manager'}
                            onChange={(e) => setRole(e.target.value)}
                            className="mr-2 h-4 w-4"
                        />
                        <label htmlFor="manager" className="text-gray-700">Event Manager (Create Events)</label>
                    </div>
                </div>

                <button type="submit" className="w-full bg-green-500 text-white p-2 rounded hover:bg-green-600 transition duration-200">
                    Register
                </button>
                
                <p className="mt-4 text-center">
                    Already have an account? <Link to="/login" className="text-blue-500">Login</Link>
                </p>
            </form>
        </div>
    );
};

export default Register;