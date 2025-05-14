import axios from 'axios';

const apiClient = axios.create({
    baseURL: "http://localhost:5000/api/",
    headers: { 'Content-Type': 'application/json' },
    withCredentials: true,
});


apiClient.interceptors.request.use(cfg => {
    return cfg;
}, err => Promise.reject(err));


apiClient.interceptors.response.use(res => res, error => {
    return Promise.reject(error);
});

export default apiClient;
