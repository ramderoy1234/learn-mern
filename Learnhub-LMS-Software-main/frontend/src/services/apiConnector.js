import axios from 'axios';

export const apiConnector = async (method, url, body = null, headers = {}, params = {}) => {
  const res = await axios({
    method,
    url,
    data: body,
    headers: { 'Content-Type': 'application/json', ...headers },
    params,
    withCredentials: true,     // if you use cookies
    validateStatus: () => true // let caller check status
  });
  return res;
};
