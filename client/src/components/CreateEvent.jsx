import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const CreateEvent = () => {
  const navigate = useNavigate();

  // State to hold form data, including the file
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    location: '',
    capacity: '',
    image: null
  });

  // State for handling UI feedback
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Handle Input Changes (Text & File)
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
    setError('');

    // Create FormData object to handle file upload
    const data = new FormData();
    data.append('title', formData.title);
    data.append('description', formData.description);
    data.append('date', formData.date);
    data.append('location', formData.location);
    data.append('capacity', formData.capacity);
    
    if (formData.image) {
      data.append('image', formData.image);
    }

    try {
      // Retrieve token from localStorage (if your app uses auth)
      const token = localStorage.getItem('token'); 

      const res = await axios.post('http://localhost:5000/api/events', data, {
        headers: {
          'Content-Type': 'multipart/form-data', // Axios sets this automatically, but good for clarity
          Authorization: token ? `Bearer ${token}` : ''
        }
      });

      console.log("Event Created:", res.data);
      navigate('/'); // Redirect to dashboard/home on success
    } catch (err) {
      console.error("Error creating event:", err.response?.data || err.message);
      setError(err.response?.data?.message || "Failed to create event. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-event-container">
      <h2>Create New Event</h2>
      
      {error && <p className="error-message" style={{ color: 'red' }}>{error}</p>}

      <form onSubmit={handleSubmit} encType="multipart/form-data">
        
        {/* Title */}
        <div className="form-group">
          <input 
            type="text" 
            name="title" 
            placeholder="Event Title" 
            value={formData.title}
            onChange={handleChange} 
            required 
          />
        </div>
        
        {/* Description */}
        <div className="form-group">
          <textarea 
            name="description" 
            placeholder="Description" 
            value={formData.description}
            onChange={handleChange} 
            required 
          />
        </div>
        
        {/* Date */}
        <div className="form-group">
          <label>Date & Time:</label>
          <input 
            type="datetime-local" 
            name="date" 
            value={formData.date}
            onChange={handleChange} 
            required 
          />
        </div>
        
        {/* Location */}
        <div className="form-group">
          <input 
            type="text" 
            name="location" 
            placeholder="Location" 
            value={formData.location}
            onChange={handleChange} 
            required 
          />
        </div>
        
        {/* Capacity */}
        <div className="form-group">
          <input 
            type="number" 
            name="capacity" 
            placeholder="Max Attendees (Capacity)" 
            value={formData.capacity}
            onChange={handleChange} 
            required 
            min="1"
          />
        </div>

        {/* Image Upload */}
        <div className="form-group file-input">
          <label>Event Image:</label>
          <input 
            type="file" 
            name="image" 
            accept="image/*" 
            onChange={handleChange} 
            required 
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? 'Creating Event...' : 'Create Event'}
        </button>
      </form>
    </div>
  );
};

export default CreateEvent;