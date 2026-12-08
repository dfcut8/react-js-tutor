import axios from "axios";
import axiosRetry from "axios-retry";

const client = axios.create({
  baseURL: "http://localhost:3000/api",
  timeout: 5000,
});

axiosRetry(client, {
  retries: 3,
  shouldResetTimeout: true,

  retryDelay: (retryCount, error) => axiosRetry.exponentialDelay(retryCount, error, 500),

  retryCondition: (error) => {
    const method = error.config?.method?.toUpperCase();
    const status = error.response?.status;

    const retryableMethods = ["GET", "HEAD", "OPTIONS"];
    const retryableStatuses = [408, 429, 500, 502, 503, 504];

    return (
      !axios.isCancel(error) &&
      method !== undefined &&
      retryableMethods.includes(method) &&
      (!error.response || (status !== undefined && retryableStatuses.includes(status)))
    );
  },

  onRetry: (retryCount, error, config) => {
    console.warn(
      `Retrying request. attempt=${retryCount}, ` + `url=${config.url}, error=${error.message}`,
    );
  },
});

export default client;
