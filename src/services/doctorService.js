import { privateApi, publicApi } from "./api";

export const fetchDoctorsBySpecialty = (specialtyId) => publicApi.get(`/doctor/findBySpecialty/${specialtyId}`);
export const fetchDoctors = () => privateApi.get('/doctor/findAll');
export const createDoctor = (data) => privateApi.post('/doctor/save',data);
export const updateDoctor = (id,data) => privateApi.put(`/doctor/update/${id}`,data);