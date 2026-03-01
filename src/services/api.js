import axios from 'axios';

const API_URL = 'http://127.0.0.1:8000/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    }
});

// 1. Presretac za ZAHTEVE 
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}, (error) => {
    return Promise.reject(error);
});

// 2. Presretac za ODGOVORE 
api.interceptors.response.use(
    (response) => response, // Ako je sve OK, samo prosledi odgovor
    (error) => {
        // Ako server vrati 401, token je istekao ili je nevazeci
        if (error.response && error.response.status === 401) {
            console.warn("Sesija je istekla ili je token nevažeći. Odjavljivanje...");
            localStorage.clear();
            
            if (window.location.pathname !== '/login') {
                window.location.href = '/login';
            }
        }
        return Promise.reject(error);
    }
);

export default api;