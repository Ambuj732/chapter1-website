"use server";
import axios, { AxiosInstance } from "axios";

const baseUrl = process.env.BASE_URL;

export const serverApiInstance: AxiosInstance = axios.create({
  baseURL: baseUrl,
  headers: {
    "Content-Type": "multipart/form-data",
  },
});
