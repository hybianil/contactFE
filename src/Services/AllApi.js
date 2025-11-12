import { BASE_URL } from "./BaseUrl";
import CommonApi from "./CommonApi";

export const createData = async (reqBody) => {
  return await CommonApi("post", `${BASE_URL}/contact`, reqBody);
};

export const getData = async () => {
  return await CommonApi("get", `${BASE_URL}/contact`, "");
};

export const deleteData = async (id) => {
  return await CommonApi("delete", `${BASE_URL}/contact/${id}`, {});
};

export const editData = async (id, reqBody) => {
  return await CommonApi("patch", `${BASE_URL}/contact/${id}`, reqBody);
};
