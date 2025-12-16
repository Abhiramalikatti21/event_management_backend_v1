import axios from 'axios';

const API = axios.create({
    baseURL: 'http://localhost:5000/api', // Your Backend URL
});

// Automatically add the JWT Token to every request if it exists
API.interceptors.request.use((req) => {
    if (localStorage.getItem('user')) {
        const user = JSON.parse(localStorage.getItem('user'));
        req.headers.Authorization = `Bearer ${user.token}`;
    }
    return req;
});

export default API;