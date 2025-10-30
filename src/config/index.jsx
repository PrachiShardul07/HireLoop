//frontend/src.config/index.jsx
/*const { default: axios } = require("axios");

    const clientServer = axios.create({
        baseURL: "http://localhost:9090",
    })*/

        // /frontend/src/config/index.jsx
import axios from "axios";

export const BASE_URL ='http://localhost:9090'
export const clientServer = axios.create({
  baseURL:  BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});
