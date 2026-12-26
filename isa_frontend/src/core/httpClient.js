import axios from "axios";

export const Axios = axios.create({
    baseURL: 'http://localhost:8080',
    timeout: 150000000,
    headers: {
        'Content-Type': 'application/json',
    },
});

Axios.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token && !config.url.includes("auth/")) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

Axios.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem("token");
            window.location.href = "/login";
        }
        return Promise.reject(error);
    }
);

export const get = async (url, params) => {
    return await Axios.get(url, {params});
}

export const post = async (url, params) => {
    return await Axios.post(url, params);
}

export const put = async (url, params) => {
    return await Axios.put(url, params);
}
