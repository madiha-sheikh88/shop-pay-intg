import axios from "axios";

const API = axios.create({
  baseURL: "https://shop-pay-intg-k8sh.vercel.app/api",
  withCredentials: true,
});

export default API;
