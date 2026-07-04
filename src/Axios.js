import axios from "axios";

export const User_Api_For_Featch = axios.create({
  baseURL: "https://6a1017b4d2a985707036416b.mockapi.io",
  timeout: 5000,
  headers: {
    "Content-Type": "application/json",
  },
});
