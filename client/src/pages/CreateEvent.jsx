import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios'; // Use the custom Axios instance we built
import { toast } from 'react-toastify'; // Use Toast for better alerts

const CreateEvent = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    date: '',
    location: '',
    description: '',
    capacity: '',
    image: null
  });

  const [loading, setLoading] = useState(false);

  // Handle Input Changes
  const handleChange = (e) => {
    if (e.target.name === 'image') {
      setFormData({ ...formData, image: e.target.files[0] });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  // Handle Form Submission
  const handleSubmit = async (e) => {
    e.preventDefault(); 
    setLoading(true);

    // Create FormData object
    const data = new FormData();
    data.append('title', formData.title);
    data.append('date', formData.date);
    data.append('location', formData.location);
    data.append('description', formData.description);
    data.append('capacity', formData.capacity);
    
    // Only append image if it exists
    if (formData.image) {
      data.append('image', formData.image);
    } else {
        toast.error("Please upload an image!");
        setLoading(false);
        return;
    }

    try {
      // API.post automatically adds the "Authorization: Bearer <token>" header
      // because of the interceptor we wrote in api/axios.js
      await API.post('/events', data);
      
      toast.success("Event Created Successfully!");
      navigate('/dashboard'); 
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || 'Failed to create event.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-lg">
        <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">Create New Event</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Title Input */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Event Title</label>
            <input 
              type="text" 
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              placeholder="e.g. Annual Tech Conference"
            />
          </div>

          {/* Date Input */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Date</label>
            <input 
              type="datetime-local" 
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          {/* Location Input */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Location</label>
            <input 
              type="text" 
              name="location"
              value={formData.location}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              placeholder="e.g. New York City / Zoom"
            />
          </div>

          {/* Capacity Input */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Max Capacity</label>
            <input 
              type="number" 
              name="capacity"
              value={formData.capacity}
              onChange={handleChange}
              required
              min="1"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              placeholder="e.g. 100"
            />
          </div>

          {/* Image Upload Input */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Event Image</label>
            <input 
              type="file" 
              name="image"
              accept="image/*"
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 focus:outline-none"
            />
          </div>

          {/* Description Input */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Description</label>
            <textarea 
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              placeholder="Tell people what this event is about..."
            ></textarea>
          </div>

          {/* Submit Button */}
          <button 
            type="submit" 
            disabled={loading}
            className={`w-full bg-blue-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-700 transition duration-200 ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {loading ? 'Creating Event...' : 'Create Event'}
          </button>
        </form>

        <div className="mt-4 text-center">
            <button onClick={() => navigate('/dashboard')} className="text-gray-500 hover:text-gray-700 text-sm">
                Cancel and go back
            </button>
        </div>
      </div>
    </div>
  );
};

export default CreateEvent;