import { publicApi,privateApi } from "./api";

export const fetchActiveSpecialties = () => publicApi.get('/specialty/getActiveSpecialties');
export const fetchSpecialties = () => privateApi.get('/specialty/findAll');
export const updateSpecialty = (id,data) => privateApi.put(`/specialty/update/${id}`, data);
export const createSpecialty = (data) => privateApi.post('/specialty/save', data);