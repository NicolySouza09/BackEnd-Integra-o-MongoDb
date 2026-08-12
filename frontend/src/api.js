import axios from "axios";

// Aponta para o backend Express/Mongo. Ajuste no arquivo .env se necessário.
const baseURL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const api = axios.create({ baseURL });

export default api;
