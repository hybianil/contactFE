import axios from "axios";

const CommonApi = async (method, url, reqBody) => {
  try {
    const configObj = {
      method: method,
      url: url,
      data: reqBody,
    };

    const response = await axios(configObj);
    return response; 
  } catch (err) {
    return err;
  }
};

export default CommonApi;

