import axios from 'axios';
import Cookies from 'js-cookie';

const api = axios.create({
    baseURL: 'https://agecare-backend.vercel.app',
});

const refreshAccessToken = async () => {
    try {
        const refreshToken = Cookies.get('refreshToken');

        if (refreshToken) {
            const response = await axios.post(`https://agecare-backend.vercel.app/auth/refresh-access-token`, { refreshToken });

            if (response.data && response.data.accessToken) {
                localStorage.setItem('accessToken', response.data.accessToken);
                return response.data.accessToken;
            }
        }
    } catch (error) {
        console.error("Error refreshing access token", error);
    }
}

api.interceptors.request.use(async (config) => {
    const accessToken = localStorage.getItem('accessToken');

    if (accessToken) {
        config.headers["Authorization"] = `Bearer ${accessToken}`;
    } else {
        const newAccessToken = await refreshAccessToken();

        if (newAccessToken) {
            config.headers["Authorization"] = `Bearer ${newAccessToken}`;
        } else {
            localStorage.removeItem('accessToken');
            localStorage.removeItem('refreshToken');
        }
    }

    return config;
});

export default api;