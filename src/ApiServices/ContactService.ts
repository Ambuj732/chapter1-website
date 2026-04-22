"use server";
import { serverApiInstance } from "./apiConfig";

export const createEnquiry = async (data: any) => {
  try {
    const result = await serverApiInstance.post("/client/enquiry", data);
    return result.data;
  } catch (error) {
    console.log("error::: ", error);
  }
};
