import axios from 'axios';
export const api=axios.create({baseURL:'/api',timeout:15000});
export const messageOf=error=>error.response?.data?.message || (error.code==='ECONNABORTED'?'Request timed out. Please retry.':'Could not reach the server. Please retry.');
export const authHeader=token=>({headers:{Authorization:`Bearer ${token}`}});
