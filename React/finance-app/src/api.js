import axios from "axios"; //this is used to make HTTP requests and also to handle responses and errors when making HTTP requests 

const api = axios.create({
  baseURL: "http://localhost:8000",
   //this is the base URL of the backend server, and it means that all the requests will be made to this URL
});
export default api;