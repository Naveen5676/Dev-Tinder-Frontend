import axios from "axios";

class ApiService {
  constructor() {
    this.api = axios.create({
      baseURL: import.meta.env.VITE_BASE_URL,
      withCredentials: true,
    });

    // Request Interceptor
    this.api.interceptors.request.use(
      (config) => {
        // You can add auth token here if needed
        return config;
      },
      (error) => {
        return Promise.reject(error);
      },
    );

    // Response Interceptor
    this.api.interceptors.response.use(
      (response) => {
        return response;
      },
      (error) => {
        // Handle global errors here if needed
        return Promise.reject(error);
      },
    );
  }

  get(url, config = {}) {
    return this.api.get(url, config);
  }

  post(url, data, config = {}) {
    return this.api.post(url, data, config);
  }

  put(url, data, config = {}) {
    return this.api.put(url, data, config);
  }

  patch(url, data, config = {}) {
    return this.api.patch(url, data, config);
  }

  delete(url, config = {}) {
    return this.api.delete(url, config);
  }
}

const apiService = new ApiService();
export default apiService;
