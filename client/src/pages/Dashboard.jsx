import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import API from '../api/axios'; 
import AuthContext from '../context/AuthContext';
import { toast } from 'react-toastify';

const Dashboard = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Get current user to check Role and Ownership
  const { user } = useContext(AuthContext);

  // 1. Fetch Events
  const fetchEvents = async () => {
    try {
      const { data } = await API.get('/events');
      setEvents(data);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching events:", err);
      setError("Could not load events.");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  // 2. Handle Delete (Manager Only)
  const handleDelete = async (eventId) => {
    console.log("Attempting to delete ID:", eventId);
    if (!window.confirm("Are you sure you want to delete this event?")) return;

    try {
      await API.delete(`/events/${eventId}`);
      // Remove from UI immediately
      setEvents(events.filter(event => event._id !== eventId));
      toast.success("Event deleted successfully");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete event");
    }
  };

  // 3. Handle RSVP (User Only) - Added since you don't have a Details page
  const handleRSVP = async (eventId) => {
    try {
      const { data } = await API.post(`/events/${eventId}/rsvp`);
      
      // Update the specific event in the local state with the new data
      setEvents(events.map(event => 
        event._id === eventId ? data : event
      ));
      
      toast.success("You have joined the event!");
    } catch (err) {
      toast.error(err.response?.data?.message || "RSVP Failed");
    }
  };

  if (loading) return <div className="text-center mt-20 text-xl font-semibold text-gray-600">Loading Events...</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        
        {/* --- Header Section --- */}
        <div className="flex justify-between items-center mb-8 border-b pb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Events Dashboard</h1>
            <p className="text-gray-600 mt-1">
              Welcome, <span className="font-semibold text-blue-600">{user?.name}</span>
            </p>
            {/* Debug Badge: Shows you exactly what role the system thinks you have */}
            <span className="inline-block mt-2 bg-gray-200 text-gray-700 text-xs px-2 py-1 rounded">
                Role: {user?.role || "None"}
            </span>
          </div>
          
          {/* LOGIC: Only Managers see 'Create Event' */}
          {user && user.role === 'manager' && (
            <Link 
              to="/create-event" 
              className="bg-blue-600 text-white px-6 py-2 rounded-lg shadow hover:bg-blue-700 transition duration-200"
            >
              + Create New Event
            </Link>
          )}
        </div>

        {error && (
          <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6">
            <p>{error}</p>
          </div>
        )}

        {/* --- Events Grid --- */}
        {events.length === 0 && !error ? (
          <div className="text-center py-20 bg-white rounded-lg shadow-sm border border-gray-100">
            <p className="text-gray-500 text-xl mb-4">No upcoming events found.</p>
            {user?.role === 'manager' && (
                <Link to="/create-event" className="text-blue-600 font-medium hover:underline">
                    Create the first one!
                </Link>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event) => {
              // LOGIC: Check ownership and attendance
              const isOwner = user && event.organizer && (user._id === event.organizer._id);
              const isAttending = user && event.attendees.includes(user._id);
              const isFull = event.attendees.length >= event.capacity;
              
              return (
                <div key={event._id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col h-full">
                  
                  {/* Event Image */}
                  <div className="h-48 overflow-hidden bg-gray-200 relative">
                      <img 
                        src={event.image || "https://via.placeholder.com/400x200"} 
                        alt={event.title} 
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-2 right-2 bg-white px-2 py-1 rounded-md text-xs font-bold shadow">
                         {new Date(event.date).toLocaleDateString()}
                      </div>
                  </div>

                  <div className="p-6 flex-grow flex flex-col">
                    <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-1">{event.title}</h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2 flex-grow">{event.description}</p>
                    
                    {/* Event Stats */}
                    <div className="flex items-center justify-between text-sm text-gray-500 mb-4 bg-gray-50 p-2 rounded">
                        <span>📍 {event.location}</span>
                        <span className={`${isFull ? 'text-red-500 font-bold' : 'text-green-600'}`}>
                           👥 {event.attendees.length} / {event.capacity}
                        </span>
                    </div>

                    {/* --- DYNAMIC BUTTONS --- */}
                    <div className="flex gap-2 mt-auto">
                        
                        {/* 1. MANAGER: Delete Button */}
                        {isOwner && (
                            <button 
                                onClick={() => handleDelete(event._id)}
                                className="w-full bg-red-100 text-red-600 py-2 rounded hover:bg-red-200 transition font-semibold"
                            >
                                Delete Event
                            </button>
                        )}

                        {/* 2. USER: RSVP Button */}
                        {user && user.role === 'user' && (
                            <button 
                                onClick={() => handleRSVP(event._id)}
                                disabled={isAttending || isFull}
                                className={`w-full py-2 rounded font-bold text-white transition
                                    ${isAttending ? 'bg-green-500 cursor-default' : 
                                      isFull ? 'bg-gray-400 cursor-not-allowed' : 
                                      'bg-blue-600 hover:bg-blue-700'}`}
                            >
                                {isAttending ? 'Joined ✅' : isFull ? 'Event Full 🚫' : 'RSVP Now'}
                            </button>
                        )}
                        
                        {/* 3. NON-OWNER MANAGER (View Only) */}
                        {user && user.role === 'manager' && !isOwner && (
                             <button disabled className="w-full bg-gray-200 text-gray-500 py-2 rounded cursor-default">
                                View Only
                             </button>
                        )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;